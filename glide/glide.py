#!/usr/bin/env python3
"""
Glide - use your phone as a wireless trackpad for your computer.

Run this on your laptop, then scan the QR code with your phone (same Wi-Fi).
`--launch` runs it hidden in the background instead; the page at /pair shows its
status and has the start-at-sign-in switch and the Stop button.
The phone opens a touch trackpad in its browser; every gesture is streamed
over a WebSocket and turned into real mouse / keyboard input here.

Only the standard library is needed for networking. Input injection uses
`pynput` (pip install pynput). `qrcode` is optional but recommended.
"""

from __future__ import annotations

import argparse
import asyncio
import base64
import hashlib
import hmac
import ipaddress
import json
import mimetypes
import os
import platform
import secrets
import shutil
import socket
import struct
import subprocess
import sys
import threading
import time
import webbrowser
import zipfile
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from urllib.request import ProxyHandler, Request, build_opener, urlopen

VERSION = "1.5.0"
DISCOVER_MSG = b"GLIDE_DISCOVER"
HERE = Path(__file__).resolve().parent
STATIC = HERE / "static"
CONFIG_DIR = Path.home() / ".glide"
WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
SYSTEM = platform.system()  # 'Windows', 'Darwin', 'Linux'
LOG_FILE = CONFIG_DIR / "glide.log"

# Redirected output (background mode) may not be UTF-8: never crash on a symbol.
for _stream in (sys.stdout, sys.stderr):
    if _stream is not None and hasattr(_stream, "reconfigure"):
        _stream.reconfigure(errors="replace")

# --------------------------------------------------------------------------- #
#  Terminal styling
# --------------------------------------------------------------------------- #

if SYSTEM == "Windows":
    os.system("")  # enables ANSI escape codes in the Windows console

USE_COLOR = sys.stdout is not None and sys.stdout.isatty() and os.environ.get("NO_COLOR") is None


def c(text: str, code: str) -> str:
    return f"\033[{code}m{text}\033[0m" if USE_COLOR else text


def log(msg: str, kind: str = "info") -> None:
    stamp = time.strftime("%H:%M:%S")
    icon = {"info": c("●", "38;5;111"), "ok": c("●", "38;5;114"),
            "warn": c("●", "38;5;214"), "err": c("●", "38;5;203")}[kind]
    if sys.stdout is not None:      # pythonw.exe has no output at all
        print(f"  {c(stamp, '2')}  {icon}  {msg}", flush=True)


# --------------------------------------------------------------------------- #
#  Input backend (pynput, with per-OS tuning)
# --------------------------------------------------------------------------- #

def tune_windows() -> float:
    """Work in real screen pixels and return the display scale (1.5 = 150 %).

    Without this, Windows gives a Python program "virtual" pixels: on a laptop at
    150 % scaling the pointer could only land on every 1.5th pixel, which looks
    steppy. The scale is multiplied back in, so the pointer speed stays the same.
    """
    import ctypes
    user32 = ctypes.windll.user32
    try:
        user32.SetProcessDpiAwarenessContext.argtypes = [ctypes.c_void_p]
        aware = user32.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4))   # per monitor v2
    except AttributeError:
        aware = 0
    if not aware:
        try:
            ctypes.windll.shcore.SetProcessDpiAwareness(2)                  # Windows 8.1
        except (AttributeError, OSError):
            user32.SetProcessDPIAware()
    try:
        ctypes.windll.winmm.timeBeginPeriod(1)      # 1 ms sleeps instead of ~15 ms
        k32 = ctypes.windll.kernel32
        k32.GetCurrentProcess.restype = ctypes.c_void_p
        k32.SetPriorityClass.argtypes = [ctypes.c_void_p, ctypes.c_ulong]
        k32.SetPriorityClass(k32.GetCurrentProcess(), 0x8000)   # above normal: stay smooth when busy
    except (AttributeError, OSError):
        pass
    try:
        return max(1.0, user32.GetDpiForSystem() / 96)
    except AttributeError:
        return 1.0


class MotionPlayer(threading.Thread):
    """Plays pointer motion and scrolling back evenly.

    The phone reports movement in bursts: once per screen frame, and Wi-Fi often
    delivers several reports together. Applying each one at once makes the pointer
    hop. Instead, every report is spread over the time until the next one is due
    (measured, 3-30 ms), in small steps every few milliseconds. A steady link gets
    almost no smoothing; a stuttering one gets just enough.
    """

    TICK = 0.004
    SCROLL_TICK = 0.008

    def __init__(self, backend: "InputBackend"):
        super().__init__(daemon=True, name="glide-motion")
        self.backend = backend
        self.wake = threading.Event()
        self.lock = threading.RLock()     # also serialises every input call
        self.dx = self.dy = self.sx = self.sy = 0.0
        self.gap = 0.012                  # smoothed time between reports
        self.last_push = 0.0
        self.move_until = self.scroll_until = 0.0

    def push(self, dx: float = 0.0, dy: float = 0.0, sx: float = 0.0, sy: float = 0.0) -> None:
        now = time.perf_counter()
        with self.lock:
            gap = now - self.last_push
            if gap > 0.0015:              # quicker than that is one clump, delivered together
                self.last_push = now
            if gap < 0.08:                # same gesture; longer gaps are pauses
                if gap > 0.0015:
                    self.gap += (gap - self.gap) * 0.2
                until = now + min(0.030, max(0.003, self.gap))
            else:
                until = now + 0.003       # first report of a gesture: nothing to blend with, go now
            if dx or dy:
                self.dx += dx
                self.dy += dy
                self.move_until = until
            if sx or sy:
                self.sx += sx
                self.sy += sy
                self.scroll_until = max(until, now + self.SCROLL_TICK)
        self.wake.set()

    def flush(self) -> None:
        """Finish pending motion now, so a click lands exactly where the finger stopped."""
        with self.lock:
            dx, dy, sx, sy = self.dx, self.dy, self.sx, self.sy
            self.dx = self.dy = self.sx = self.sy = 0.0
            if dx or dy:
                self.backend.move(dx, dy)
            if sx or sy:
                self.backend.scroll(sx, sy)

    @staticmethod
    def share(left: float, tick: float) -> float:
        """Fraction of what's pending to play in this tick, `left` seconds before it is due."""
        return 1.0 if left <= tick * 0.5 else min(1.0, tick / (left + tick * 0.5))

    def run(self) -> None:
        last = last_scroll = time.perf_counter()
        while True:
            if not (self.dx or self.dy or self.sx or self.sy):
                self.wake.wait()
                last = time.perf_counter() - self.TICK
            self.wake.clear()
            now = time.perf_counter()
            try:
                with self.lock:
                    if self.dx or self.dy:
                        k = self.share(self.move_until - now, max(now - last, 0.001))
                        dx, dy = self.dx * k, self.dy * k
                        self.dx, self.dy = (0.0, 0.0) if k == 1.0 else (self.dx - dx, self.dy - dy)
                        self.backend.move(dx, dy)
                    if (self.sx or self.sy) and now - last_scroll >= self.SCROLL_TICK * 0.8:
                        k = self.share(self.scroll_until - now, min(now - last_scroll, 0.012))
                        last_scroll = now
                        sx, sy = self.sx * k, self.sy * k
                        self.sx, self.sy = (0.0, 0.0) if k == 1.0 else (self.sx - sx, self.sy - sy)
                        self.backend.scroll(sx, sy)
            except Exception as exc:      # the OS refused (e.g. missing permission)
                self.dx = self.dy = self.sx = self.sy = 0.0
                self.backend.report(exc)
            last = now
            time.sleep(self.TICK)


class InputBackend:
    """Translates trackpad messages into OS input events.

    Sub-pixel motion and scroll are accumulated so slow, precise finger
    movement is never lost to integer rounding.
    """

    def __init__(self) -> None:
        self.scale = tune_windows() if SYSTEM == "Windows" else 1.0
        self._last_error = 0.0
        try:
            from pynput import keyboard, mouse
        except Exception as exc:  # pragma: no cover - depends on host OS
            print()
            log("Could not load pynput, which Glide needs to control the mouse.", "err")
            log(f"Reason: {exc}", "err")
            log("Install it with:  python -m pip install pynput", "err")
            if SYSTEM == "Linux":
                log("On Linux, Glide needs an X11 session (Wayland blocks synthetic input).", "err")
            sys.exit(1)

        self.mouse = mouse.Controller()
        self.kb = keyboard.Controller()
        self.Button = mouse.Button
        self.Key = keyboard.Key
        self._mx = 0.0
        self._my = 0.0
        self._sx = 0.0
        self._sy = 0.0
        self._held: set[str] = set()

        if SYSTEM == "Darwin":
            # Post pixel-precise scroll events instead of 10px steps.
            self.mouse._SCROLL_SPEED = 1
            self._scroll_unit = 1.0          # 1 unit == 1 px
        elif SYSTEM == "Windows":
            self._scroll_unit = 100.0 / 120  # 1 unit == 1/120 notch (smooth)
        else:
            self._scroll_unit = 48.0         # X11: one wheel click per ~48 px

        K = self.Key
        primary = K.cmd if SYSTEM == "Darwin" else K.ctrl
        self.primary = primary
        self.keys = {
            "enter": K.enter, "backspace": K.backspace, "tab": K.tab, "esc": K.esc,
            "space": K.space, "delete": K.delete, "up": K.up, "down": K.down,
            "left": K.left, "right": K.right, "home": K.home, "end": K.end,
            "pageup": K.page_up, "pagedown": K.page_down,
            "volup": K.media_volume_up, "voldown": K.media_volume_down,
            "mute": K.media_volume_mute, "play": K.media_play_pause,
            "next": K.media_next, "prev": K.media_previous,
        }
        # Shortcuts expressed per platform.
        alt = K.alt
        self.combos = {
            "back": [primary, "["] if SYSTEM == "Darwin" else [alt, K.left],
            "forward": [primary, "]"] if SYSTEM == "Darwin" else [alt, K.right],
            "copy": [primary, "c"], "paste": [primary, "v"], "cut": [primary, "x"],
            "undo": [primary, "z"], "selectall": [primary, "a"],
            "switch": [K.cmd, K.tab] if SYSTEM == "Darwin" else [alt, K.tab],
            "desktop": [K.cmd, "d"] if SYSTEM == "Windows" else (
                [K.f11] if SYSTEM == "Darwin" else [K.cmd, "d"]),
            "overview": [K.ctrl, K.up] if SYSTEM == "Darwin" else (
                [K.cmd, K.tab] if SYSTEM == "Windows" else [K.cmd]),
        }

        self.motion = MotionPlayer(self)
        self.motion.start()

    def report(self, exc: Exception) -> None:
        if time.monotonic() - self._last_error > 5:     # don't flood the log
            self._last_error = time.monotonic()
            log(f"Input error: {exc}", "err")

    # -- mouse ---------------------------------------------------------------
    def move(self, dx: float, dy: float) -> None:
        self._mx += dx * self.scale
        self._my += dy * self.scale
        ix, iy = int(self._mx), int(self._my)
        if ix or iy:
            self._mx -= ix
            self._my -= iy
            self.mouse.move(ix, iy)

    def scroll(self, dx: float, dy: float) -> None:
        # dx/dy follow the web "wheel" convention: +dy scrolls content down.
        self._sx += dx / self._scroll_unit
        self._sy += dy / self._scroll_unit
        ix, iy = int(self._sx), int(self._sy)
        if not (ix or iy):
            return
        self._sx -= ix
        self._sy -= iy
        if SYSTEM == "Windows":
            self.mouse.scroll(ix / 120, -iy / 120)
        else:
            self.mouse.scroll(ix, -iy)

    def zoom(self, amount: float) -> None:
        steps = max(-6, min(6, round(amount)))
        if not steps:
            return
        with self.kb.pressed(self.primary):
            for _ in range(abs(steps)):
                self.mouse.scroll(0, 1 if steps > 0 else -1)

    def _btn(self, name: str):
        return {"l": self.Button.left, "r": self.Button.right,
                "m": self.Button.middle}.get(name, self.Button.left)

    def click(self, name: str, count: int = 1) -> None:
        self.mouse.click(self._btn(name), max(1, min(3, count)))

    def down(self, name: str) -> None:
        if name not in self._held:
            self._held.add(name)
            self.mouse.press(self._btn(name))

    def up(self, name: str) -> None:
        if name in self._held:
            self._held.discard(name)
            self.mouse.release(self._btn(name))

    def release_all(self) -> None:
        with self.motion.lock:
            self.motion.flush()
            for name in list(self._held):
                self.up(name)

    # -- keyboard ------------------------------------------------------------
    def text(self, s: str) -> None:
        if s:
            self.kb.type(s[:2000])

    def key(self, name: str) -> None:
        k = self.keys.get(name)
        if k is not None:
            self.kb.tap(k)

    def combo(self, name: str) -> None:
        keys = self.combos.get(name)
        if not keys:
            return
        for k in keys:
            self.kb.press(k)
        for k in reversed(keys):
            self.kb.release(k)


# --------------------------------------------------------------------------- #
#  Minimal RFC 6455 WebSocket (server side) on top of asyncio streams
# --------------------------------------------------------------------------- #

class WebSocket:
    def __init__(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter):
        self.reader = reader
        self.writer = writer
        self.closed = False

    async def recv(self) -> str | None:
        """Return the next text message, or None when the socket closes."""
        fragments: list[bytes] = []
        while True:
            head = await self.reader.readexactly(2)
            fin = head[0] & 0x80
            opcode = head[0] & 0x0F
            masked = head[1] & 0x80
            length = head[1] & 0x7F
            if length == 126:
                length = struct.unpack("!H", await self.reader.readexactly(2))[0]
            elif length == 127:
                length = struct.unpack("!Q", await self.reader.readexactly(8))[0]
            if length > 1 << 20:
                raise ConnectionError("frame too large")
            mask = await self.reader.readexactly(4) if masked else b""
            data = await self.reader.readexactly(length)
            if masked:
                data = bytes(b ^ mask[i & 3] for i, b in enumerate(data))

            if opcode == 0x8:                       # close
                await self._send(0x8, data[:2])
                self.closed = True
                return None
            if opcode == 0x9:                       # ping -> pong
                await self._send(0xA, data)
                continue
            if opcode == 0xA:                       # pong
                continue
            fragments.append(data)
            if fin:
                return b"".join(fragments).decode("utf-8", "replace")

    async def _send(self, opcode: int, payload: bytes) -> None:
        n = len(payload)
        if n < 126:
            header = struct.pack("!BB", 0x80 | opcode, n)
        elif n < 1 << 16:
            header = struct.pack("!BBH", 0x80 | opcode, 126, n)
        else:
            header = struct.pack("!BBQ", 0x80 | opcode, 127, n)
        self.writer.write(header + payload)
        await self.writer.drain()

    async def send(self, text: str) -> None:
        if not self.closed:
            await self._send(0x1, text.encode())


# --------------------------------------------------------------------------- #
#  Server
# --------------------------------------------------------------------------- #

def lan_ip() -> str:
    """Best guess at the address phones on the same network can reach."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1))  # no packet is actually sent
        return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        s.close()


def load_token(regenerate: bool) -> str:
    """A persistent pairing key so a saved home-screen app keeps working."""
    path = CONFIG_DIR / "token"
    if not regenerate and path.exists():
        tok = path.read_text().strip()
        if len(tok) >= 16:
            return tok
    tok = secrets.token_urlsafe(18)
    try:
        CONFIG_DIR.mkdir(parents=True, exist_ok=True)
        path.write_text(tok)
        if SYSTEM != "Windows":
            path.chmod(0o600)
    except OSError:
        pass
    return tok


def finite(v) -> float:
    """A sane movement value: rejects NaN/Infinity and absurd jumps."""
    v = float(v)
    if not -20000 < v < 20000:
        raise ValueError(v)
    return v


class GlideServer:
    def __init__(self, port: int, token: str, host_ip: str):
        self.port = port
        self.token = token
        self.host_ip = host_ip
        self.input = InputBackend()
        self.clients: dict[WebSocket, dict] = {}
        self.stop = asyncio.Event()
        self.pair_url = f"http://{host_ip}:{port}/?k={token}"
        # Public id derived from the key: lets paired phones recognise this computer
        # on the network (e.g. after its IP changes) without revealing the key.
        self.server_id = hashlib.sha256(token.encode()).hexdigest()[:16]

    def beacon(self) -> bytes:
        return json.dumps({"glide": 1, "id": self.server_id, "name": socket.gethostname(),
                           "port": self.port, "os": SYSTEM, "v": VERSION}).encode()

    # -- HTTP -----------------------------------------------------------------
    async def handle(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter):
        sock = writer.get_extra_info("socket")
        if sock is not None:
            try:
                sock.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
            except OSError:
                pass
        peer = writer.get_extra_info("peername") or ("?", 0)
        try:
            raw = await asyncio.wait_for(reader.readuntil(b"\r\n\r\n"), 10)
        except (asyncio.TimeoutError, asyncio.IncompleteReadError,
                asyncio.LimitOverrunError, ConnectionError):
            writer.close()
            return

        lines = raw.decode("latin-1").split("\r\n")
        try:
            method, target, _ = lines[0].split(" ", 2)
        except ValueError:
            writer.close()
            return
        headers = {}
        for line in lines[1:]:
            if ":" in line:
                k, v = line.split(":", 1)
                headers[k.strip().lower()] = v.strip()

        url = urlsplit(target)
        query = parse_qs(url.query)

        if url.path == "/ws" and headers.get("upgrade", "").lower() == "websocket":
            await self.websocket(reader, writer, headers, query, peer)
            return

        if url.path in ("/status", "/control"):
            await self.control(reader, writer, method, url.path, headers, peer)
            return

        if method not in ("GET", "HEAD"):
            await self.respond(writer, 405, b"Method not allowed", "text/plain")
            return

        if url.path in ("/pair", "/usb-key"):
            # Only this computer itself - or a phone on a USB cable via `adb reverse`,
            # which also arrives from loopback - may read the pairing key.
            if not self.is_local(peer, headers):
                await self.respond(writer, 403, b"Forbidden", "text/plain")
                return
            if url.path == "/pair":
                await self.respond(writer, 200, self.pair_page().encode(), "text/html; charset=utf-8")
            else:
                body = json.dumps({"k": self.token, "id": self.server_id, "name": socket.gethostname(),
                                   "os": SYSTEM, "port": self.port}).encode()
                await self.respond(writer, 200, body, "application/json")
            return

        path = "index.html" if url.path in ("/", "") else url.path.lstrip("/")
        file = (STATIC / path).resolve()
        if STATIC.resolve() not in file.parents or not file.is_file():
            await self.respond(writer, 404, b"Not found", "text/plain")
            return
        ctype = mimetypes.guess_type(file.name)[0] or "application/octet-stream"
        if file.suffix == ".webmanifest":
            ctype = "application/manifest+json"
        if ctype.startswith("text/") or ctype.endswith(("javascript", "json", "svg+xml")):
            ctype += "; charset=utf-8"
        await self.respond(writer, 200, file.read_bytes(), ctype, head=(method == "HEAD"))

    async def control(self, reader, writer, method, path, headers, peer) -> None:
        """Status and switches for the Glide page on this computer (never the network)."""
        # A custom header can't be sent cross-origin without a CORS preflight, which is
        # never granted here, so other websites can't flip switches or stop Glide.
        if not self.is_local(peer, headers) or (method == "POST" and headers.get("x-glide") != "1"):
            await self.respond(writer, 403, b"Forbidden", "text/plain")
            return
        quitting = False
        if path == "/control":
            if method != "POST":
                await self.respond(writer, 405, b"Method not allowed", "text/plain")
                return
            try:
                size = min(4096, max(0, int(headers.get("content-length", "0"))))
                req = json.loads(await asyncio.wait_for(reader.readexactly(size), 5))
                action = req.get("action")
            except (ValueError, AttributeError, asyncio.TimeoutError, asyncio.IncompleteReadError):
                action, req = None, {}
            if action == "autostart":
                try:
                    Autostart.set(bool(req.get("on")), self.port)
                except OSError as exc:
                    log(f"Couldn't change the start-up setting: {exc}", "warn")
            elif action == "quit":
                quitting = True
        body = json.dumps({"glide": 1, "v": VERSION, "id": self.server_id, "host": socket.gethostname(),
                           "os": SYSTEM, "phones": list(self.clients.values()),
                           "autostart": Autostart.get(), "quitting": quitting}).encode()
        await self.respond(writer, 200, body, "application/json")
        if quitting:
            self.stop.set()

    def is_local(self, peer, headers) -> bool:
        """Loopback peer *and* a loopback Host header.

        The Host check defeats DNS-rebinding: a malicious website that points its own
        domain at 127.0.0.1 still sends `Host: evil.example`. No CORS headers are ever
        sent, so other websites can't read these responses cross-origin either.
        """
        try:
            if not ipaddress.ip_address(peer[0]).is_loopback:
                return False
        except ValueError:
            return False
        host = headers.get("host", "").lower()
        allowed = {f"127.0.0.1:{self.port}", f"localhost:{self.port}", f"[::1]:{self.port}"}
        if host not in allowed:
            return False
        return headers.get("sec-fetch-site", "same-origin") in ("same-origin", "none")

    async def respond(self, writer, status, body: bytes, ctype: str, head=False):
        reason = {200: "OK", 403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed"}[status]
        hdr = (f"HTTP/1.1 {status} {reason}\r\nContent-Type: {ctype}\r\n"
               f"Content-Length: {len(body)}\r\nCache-Control: no-cache\r\n"
               f"X-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n")
        try:
            writer.write(hdr.encode() + (b"" if head else body))
            await writer.drain()
        except ConnectionError:
            pass
        finally:
            writer.close()

    # -- WebSocket session ------------------------------------------------------
    async def websocket(self, reader, writer, headers, query, peer):
        key = headers.get("sec-websocket-key")
        given = (query.get("k") or [""])[0]
        if not key:
            await self.respond(writer, 403, b"Bad handshake", "text/plain")
            return
        if not hmac.compare_digest(given.encode(), self.token.encode()):
            log(f"Rejected {peer[0]} — wrong pairing key", "warn")
            await self.respond(writer, 403, b"Wrong pairing key", "text/plain")
            return

        accept = base64.b64encode(hashlib.sha1((key + WS_GUID).encode()).digest()).decode()
        writer.write((
            "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\n"
            f"Connection: Upgrade\r\nSec-WebSocket-Accept: {accept}\r\n\r\n").encode())
        await writer.drain()

        ws = WebSocket(reader, writer)
        device = headers.get("user-agent", "")
        via = "USB cable" if ipaddress.ip_address(peer[0]).is_loopback else peer[0]
        self.clients[ws] = {"device": short_device(device), "via": "USB cable" if via == "USB cable" else "Wi-Fi"}
        log(f"{c('Connected', '38;5;114')}  {via}  {c(short_device(device), '2')}", "ok")
        await ws.send(json.dumps({"t": "hello", "host": socket.gethostname(), "id": self.server_id,
                                  "os": SYSTEM, "v": VERSION}))
        seen = [time.monotonic()]
        watchdog = asyncio.ensure_future(self.watch(ws, seen))
        try:
            while True:
                msg = await ws.recv()
                if msg is None:
                    break
                seen[0] = time.monotonic()
                await self.dispatch(ws, msg)
        except (asyncio.IncompleteReadError, ConnectionError, OSError):
            pass
        finally:
            watchdog.cancel()
            self.clients.pop(ws, None)
            self.input.release_all()   # never leave a button stuck down
            log(f"Disconnected  {via}", "info")
            try:
                writer.close()
            except Exception:
                pass

    async def watch(self, ws: WebSocket, seen: list) -> None:
        """Phones ping every 2 s. If one vanishes mid-drag, let go of the button; drop it later."""
        while True:
            await asyncio.sleep(2)
            quiet = time.monotonic() - seen[0]
            if quiet > 7:
                self.input.release_all()
            if quiet > 180:
                ws.writer.close()
                return

    async def dispatch(self, ws: WebSocket, msg: str) -> None:
        try:
            m = json.loads(msg)
        except ValueError:
            return
        if not isinstance(m, list) or not m:
            return
        op, a = m[0], m[1:]
        try:
            if op == "p":
                await ws.send(json.dumps({"t": "pong", "id": a[0] if a else 0}))
            elif op == "m":
                self.input.motion.push(dx=finite(a[0]), dy=finite(a[1]))
            elif op == "s":
                self.input.motion.push(sx=finite(a[0]), sy=finite(a[1]))
            else:
                with self.input.motion.lock:
                    self.input.motion.flush()
                    self.act(op, a)
        except (IndexError, TypeError, ValueError):
            pass
        except ConnectionError:
            raise
        except Exception as exc:  # OS refused the event (e.g. missing permission)
            self.input.report(exc)

    def act(self, op: str, a: list) -> None:
        I = self.input
        if op == "c":
            I.click(str(a[0]), int(a[1]) if len(a) > 1 else 1)
        elif op == "d":
            I.down(str(a[0]))
        elif op == "u":
            I.up(str(a[0]))
        elif op == "z":
            I.zoom(float(a[0]))
        elif op == "t":
            I.text(str(a[0]))
        elif op == "k":
            I.key(str(a[0]))
        elif op == "x":
            I.combo(str(a[0]))

    # -- pairing page shown on the laptop ---------------------------------------
    def pair_page(self) -> str:
        svg = qr_svg(self.pair_url) or ""
        tpl = (STATIC / "pair.html").read_text(encoding="utf-8")
        return (tpl.replace("{{QR}}", svg)
                   .replace("{{URL}}", self.pair_url)
                   .replace("{{HOST}}", socket.gethostname()))


class Autostart:
    """Start Glide in the background when this user signs in (Windows and Linux)."""

    RUN_KEY = r"Software\Microsoft\Windows\CurrentVersion\Run"
    DESKTOP = Path(os.environ.get("XDG_CONFIG_HOME") or Path.home() / ".config") / "autostart" / "glide.desktop"

    @classmethod
    def get(cls) -> bool | None:
        """True / False, or None where Glide can't offer it."""
        if SYSTEM == "Windows":
            import winreg
            try:
                with winreg.OpenKey(winreg.HKEY_CURRENT_USER, cls.RUN_KEY) as k:
                    return bool(winreg.QueryValueEx(k, "Glide")[0])
            except OSError:
                return False
        if SYSTEM == "Linux":
            return cls.DESKTOP.exists()
        return None   # macOS ties the mouse permission to Terminal, so Glide must start from there

    @classmethod
    def set(cls, on: bool, port: int) -> None:
        exe = Path(sys.executable)
        if SYSTEM == "Windows" and exe.with_name("pythonw.exe").is_file():
            exe = exe.with_name("pythonw.exe")      # no console flash at sign-in
        extra = "" if port == 8765 else f" --port {port}"
        cmd = f'"{exe}" "{HERE / "glide.py"}" --launch --quiet{extra}'
        if SYSTEM == "Windows":
            import winreg
            with winreg.CreateKey(winreg.HKEY_CURRENT_USER, cls.RUN_KEY) as k:
                if on:
                    winreg.SetValueEx(k, "Glide", 0, winreg.REG_SZ, cmd)
                else:
                    try:
                        winreg.DeleteValue(k, "Glide")
                    except FileNotFoundError:
                        pass
        elif SYSTEM == "Linux":
            if on:
                cls.DESKTOP.parent.mkdir(parents=True, exist_ok=True)
                cls.DESKTOP.write_text(f"[Desktop Entry]\nType=Application\nName=Glide\nExec={cmd}\nTerminal=false\n")
            else:
                cls.DESKTOP.unlink(missing_ok=True)


class AdbBridge:
    """USB-cable mode: forwards the phone's localhost:PORT to this computer.

    Whenever an Android phone with USB debugging is plugged in, runs
    `adb reverse tcp:PORT tcp:PORT`, so the Glide app reaches the server over
    the cable at 127.0.0.1 - no Wi-Fi needed and ~1 ms latency.
    """

    TOOLS_URL = "https://dl.google.com/android/repository/platform-tools-latest-{}.zip"

    def __init__(self, port: int, auto_install: bool, adb_path: str | None):
        self.port = port
        self.auto_install = auto_install
        self.adb = adb_path or self.find()
        self.ready: dict[str, str] = {}   # serial -> model
        self.warned: set[str] = set()

    @staticmethod
    def find() -> str | None:
        exe = "adb.exe" if SYSTEM == "Windows" else "adb"
        found = shutil.which("adb")
        if found:
            return found
        home = Path.home()
        candidates = [HERE / "platform-tools" / exe]
        if SYSTEM == "Windows":
            local = Path(os.environ.get("LOCALAPPDATA", home / "AppData/Local"))
            candidates.append(local / "Android/Sdk/platform-tools" / exe)
        elif SYSTEM == "Darwin":
            candidates += [home / "Library/Android/sdk/platform-tools/adb",
                           Path("/opt/homebrew/bin/adb"), Path("/usr/local/bin/adb")]
        else:
            candidates.append(home / "Android/Sdk/platform-tools/adb")
        for cnd in candidates:
            if cnd.is_file():
                return str(cnd)
        return None

    def install(self) -> str | None:
        """Download Google's official platform-tools (adb) next to glide.py."""
        plat = {"Windows": "windows", "Darwin": "darwin"}.get(SYSTEM, "linux")
        dest = HERE / "platform-tools"
        tmp = HERE / "platform-tools.zip"
        with urlopen(self.TOOLS_URL.format(plat), timeout=60) as r, open(tmp, "wb") as f:
            shutil.copyfileobj(r, f)
        with zipfile.ZipFile(tmp) as z:
            z.extractall(HERE)
        tmp.unlink(missing_ok=True)
        exe = dest / ("adb.exe" if SYSTEM == "Windows" else "adb")
        if SYSTEM != "Windows":
            exe.chmod(0o755)
        return str(exe) if exe.is_file() else None

    async def _run(self, *args: str, timeout: float = 8.0) -> tuple[int, str]:
        kwargs = {}
        if SYSTEM == "Windows":
            kwargs["creationflags"] = 0x08000000  # CREATE_NO_WINDOW
        proc = await asyncio.create_subprocess_exec(
            self.adb, *args, stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.STDOUT, **kwargs)
        try:
            out, _ = await asyncio.wait_for(proc.communicate(), timeout)
        except asyncio.TimeoutError:
            proc.kill()
            return 1, ""
        return proc.returncode or 0, out.decode(errors="replace")

    async def run(self) -> None:
        if not self.adb and self.auto_install:
            log("USB mode: downloading Android platform-tools (adb, ~7 MB) from Google…")
            try:
                self.adb = await asyncio.to_thread(self.install)
            except Exception as exc:
                log(f"Couldn't download adb ({exc}). USB tethering and Wi-Fi still work.", "warn")
        if not self.adb:
            log("USB cable mode needs adb — see README › Wired connection", "warn")
            return
        log(f"USB cable mode ready — plug in your phone {c('(USB debugging on)', '2')}")
        while True:
            try:
                await self.poll()
            except (OSError, ValueError) as exc:
                log(f"adb error: {exc}", "warn")
                await asyncio.sleep(10)
            await asyncio.sleep(2)

    async def poll(self) -> None:
        code, out = await self._run("devices")
        if code != 0:
            return
        present = {}
        for line in out.splitlines()[1:]:
            parts = line.split()
            if len(parts) >= 2 and not line.startswith("*"):
                present[parts[0]] = parts[1]
        for serial, state in present.items():
            if state == "device" and serial not in self.ready:
                rc, msg = await self._run("-s", serial, "reverse", f"tcp:{self.port}", f"tcp:{self.port}")
                if rc != 0:
                    log(f"adb reverse failed: {msg.strip()}", "warn")
                    continue
                _, model = await self._run("-s", serial, "shell", "getprop", "ro.product.model")
                self.ready[serial] = model.strip() or serial
                log(f"{c('USB cable', '38;5;117')}  {self.ready[serial]} linked — open the Glide app", "ok")
            elif state == "unauthorized" and serial not in self.warned:
                self.warned.add(serial)
                log("Phone found on USB — tap “Allow USB debugging” on its screen", "warn")
        for serial in list(self.ready):
            if present.get(serial) != "device":
                log(f"USB cable  {self.ready.pop(serial)} unplugged", "info")
                self.warned.discard(serial)


class Discovery(asyncio.DatagramProtocol):
    """Answers LAN broadcast probes from the Glide Android app."""

    def __init__(self, server: GlideServer):
        self.server = server
        self.transport = None

    def connection_made(self, transport):
        self.transport = transport

    def datagram_received(self, data, addr):
        if data.strip() == DISCOVER_MSG:
            self.transport.sendto(self.server.beacon(), addr)


def short_device(ua: str) -> str:
    for name in ("iPhone", "iPad", "Android", "Windows", "Macintosh", "Linux"):
        if name in ua:
            return name
    return "browser"


def qr_svg(data: str) -> str | None:
    try:
        import qrcode
    except ImportError:
        return None
    qr = qrcode.QRCode(border=0, error_correction=qrcode.constants.ERROR_CORRECT_M)
    qr.add_data(data)
    qr.make(fit=True)
    m = qr.get_matrix()
    n = len(m)
    rects = "".join(f'<rect x="{x}" y="{y}" width="1.02" height="1.02"/>'
                    for y, row in enumerate(m) for x, v in enumerate(row) if v)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" '
            f'shape-rendering="crispEdges">{rects}</svg>')


def qr_terminal(data: str) -> str | None:
    try:
        import qrcode
    except ImportError:
        return None
    qr = qrcode.QRCode(border=2)
    qr.add_data(data)
    qr.make(fit=True)
    m = qr.get_matrix()
    if len(m) % 2:
        m.append([False] * len(m[0]))
    out = []
    for y in range(0, len(m), 2):  # two QR rows per text line using half blocks
        line = ""
        for top, bot in zip(m[y], m[y + 1]):
            line += {(True, True): " ", (True, False): "▄",
                     (False, True): "▀", (False, False): "█"}[(top, bot)]
        out.append("    " + line)
    return "\n".join(out)


def banner(server: GlideServer) -> None:
    print()
    print("  " + c("◢◤ Glide", "1;38;5;147") + c(f"  v{VERSION} · phone → trackpad", "2"))
    print()
    q = qr_terminal(server.pair_url)
    if q:
        print(q)
        print()
    print(f"  {c('1', '38;5;147')}  Connect your phone to the same Wi-Fi as this computer")
    print(f"  {c('2', '38;5;147')}  Scan the QR code, or open:")
    print(f"       {c(server.pair_url, '4;38;5;117')}")
    print(f"  {c('3', '38;5;147')}  Tip: “Add to Home Screen” for a full-screen app")
    print()
    print(f"  {c('⌁ Cable', '38;5;117')}  USB-C to USB-C works too: turn on USB debugging (fastest)")
    print(f"            or USB tethering on the phone, then open the Glide app")
    print()
    if SYSTEM == "Darwin":
        log("macOS: allow your terminal in System Settings › Privacy & Security › Accessibility", "warn")
    if SYSTEM == "Linux" and os.environ.get("XDG_SESSION_TYPE") == "wayland":
        log("Wayland session detected — mouse control needs an X11 session", "warn")
    log(f"Listening on port {server.port}  ·  Ctrl+C to quit")


async def main_async(args) -> None:
    host_ip = args.host or lan_ip()
    token = load_token(args.new_key)
    server = GlideServer(args.port, token, host_ip)
    try:
        srv = await asyncio.start_server(server.handle, "0.0.0.0", args.port)
    except OSError as exc:
        log(f"Port {args.port} is busy ({exc.strerror}). Try:  python glide.py --port 8766", "err")
        sys.exit(1)
    try:
        loop = asyncio.get_running_loop()
        await loop.create_datagram_endpoint(lambda: Discovery(server), local_addr=("0.0.0.0", args.port))
    except OSError:
        log("Auto-discovery unavailable (UDP port busy) — pairing by QR still works", "warn")
    if sys.stdout is not None and sys.stdout.isatty():
        banner(server)
    else:
        log(f"Glide v{VERSION} listening on port {args.port}")
    if not args.no_usb:
        usb = asyncio.get_running_loop().create_task(   # keep a reference, or it may be collected
            AdbBridge(args.port, not args.no_adb_download, args.adb).run())
    if not args.no_browser:
        try:
            webbrowser.open(f"http://127.0.0.1:{args.port}/pair")
        except Exception:
            pass
    async with srv:
        await server.stop.wait()
        log("Stopped from the Glide page")
        server.input.release_all()
        for ws in list(server.clients):
            ws.writer.close()


# --------------------------------------------------------------------------- #
#  Background launch (what the desktop icon does)
# --------------------------------------------------------------------------- #

def local_call(port: int, action: str | None = None, **more) -> dict | None:
    """Talk to a Glide already running on this computer. None if there isn't one."""
    base = f"http://127.0.0.1:{port}"
    try:
        if action:
            req = Request(f"{base}/control", data=json.dumps({"action": action, **more}).encode(),
                          headers={"X-Glide": "1", "Content-Type": "application/json"})
        else:
            req = Request(f"{base}/status")
        with build_opener(ProxyHandler({})).open(req, timeout=2) as r:   # never via a proxy
            info = json.loads(r.read())
        return info if info.get("glide") == 1 else None
    except (OSError, ValueError, AttributeError):
        return None


def port_in_use(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(1)
        return s.connect_ex(("127.0.0.1", port)) == 0


def launch(args) -> int:
    """Start Glide hidden in the background, or just show its page if it's already running."""
    page = f"http://127.0.0.1:{args.port}/pair"
    running = local_call(args.port)
    if running and (args.new_key or running.get("v") != VERSION):
        local_call(args.port, "quit")           # restart to apply the new key / new version
        for _ in range(40):
            if not port_in_use(args.port):
                break
            time.sleep(0.1)
        running = None
    if not running:
        if port_in_use(args.port):
            log(f"Port {args.port} is already in use, probably by an older Glide window.", "err")
            log("Close that window, then start Glide again.", "err")
            return 3
        cmd = [sys.executable, str(HERE / "glide.py"), "--no-browser", "--port", str(args.port)]
        if Path(sys.executable).name.lower() == "pythonw.exe":
            # The same python.exe always does the listening, so one firewall permission covers it.
            cmd[0] = str(Path(sys.executable).with_name("python.exe"))
        cmd += ["--host", args.host] if args.host else []
        cmd += ["--new-key"] if args.new_key else []
        cmd += ["--no-usb"] if args.no_usb else []
        cmd += ["--no-adb-download"] if args.no_adb_download else []
        cmd += ["--adb", args.adb] if args.adb else []
        CONFIG_DIR.mkdir(parents=True, exist_ok=True)
        kwargs = ({"creationflags": 0x08000000 | 0x00000200} if SYSTEM == "Windows"   # no window, own group
                  else {"start_new_session": True})
        with open(LOG_FILE, "wb") as out:
            proc = subprocess.Popen(cmd, cwd=HERE, stdin=subprocess.DEVNULL, stdout=out, stderr=out,
                                    env={**os.environ, "PYTHONIOENCODING": "utf-8"}, **kwargs)
        for _ in range(100):
            if local_call(args.port):
                break
            if proc.poll() is not None:
                log("Glide couldn't start:", "err")
                if sys.stdout is not None:
                    print(LOG_FILE.read_text(encoding="utf-8", errors="replace"))
                return 1
            time.sleep(0.2)
        else:
            log(f"Glide is taking too long to start. Details: {LOG_FILE}", "err")
            return 1
    log("Glide is running in the background. Closing this window won't stop it.", "ok")
    if not args.quiet:
        try:
            webbrowser.open(page)
        except Exception:
            pass
        log(f"Its page: {page}")
    return 0


def main() -> None:
    ap = argparse.ArgumentParser(description="Use your phone as a trackpad for this computer.")
    ap.add_argument("--port", type=int, default=8765, help="port to listen on (default 8765)")
    ap.add_argument("--host", help="IP address to advertise in the QR code")
    ap.add_argument("--new-key", action="store_true", help="generate a new pairing key")
    ap.add_argument("--no-browser", action="store_true", help="don't open the pairing page")
    ap.add_argument("--no-usb", action="store_true", help="disable USB-cable mode (adb reverse)")
    ap.add_argument("--no-adb-download", action="store_true", help="don't download adb automatically")
    ap.add_argument("--adb", help="path to an existing adb executable")
    ap.add_argument("--launch", action="store_true", help="run in the background and open the Glide page")
    ap.add_argument("--quiet", action="store_true", help="with --launch: don't open the page")
    ap.add_argument("--stop", action="store_true", help="stop a Glide running in the background")
    args = ap.parse_args()
    if args.stop:
        log("Glide stopped." if local_call(args.port, "quit") else "Glide isn't running.")
        return
    if args.launch:
        sys.exit(launch(args))
    try:
        asyncio.run(main_async(args))
    except KeyboardInterrupt:
        print()
        log("Bye 👋")


if __name__ == "__main__":
    main()
