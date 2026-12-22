# Dictum: talk, don't type

**Web app:** https://venkateshwaryamki-bot.github.io/dictum/ ·
**Downloads & setup:** https://venkateshwaryamki-bot.github.io/dictum/get.html

Dictum is a voice-dictation tool for professionals, in the spirit of Wispr Flow and Handy.
Speak naturally and it writes clean text: filler words removed, spoken punctuation,
your own vocabulary spelled right. One tap rewrites rambling speech into an email,
a chat message, meeting notes, formal prose or an AI prompt (with Claude).

| Platform | What you get | Speech recognition |
|---|---|---|
| **Android** (`Dictum.apk`) | App + **voice keyboard** that types into any app (Gmail, WhatsApp, Slack, Teams…) | Phone's built-in speech service (Google), offline languages supported |
| **Windows / Mac / Linux** (installers, `desktop-app/`) | Tray app: hold **Right Ctrl** (Mac: **Right Option**) anywhere, talk, release, and the text is typed at your cursor | **Whisper, locally on your computer**, works offline |
| **Any browser** (`index.html`) | Dictation studio, installable as an app (PWA) | Browser's speech engine (Chrome, Edge, Safari) |

## Features

- **Spoken commands:** "comma", "full stop", "question mark", "new line", "new paragraph",
  "bullet point", "open/close bracket", "open/close quote", and **"scratch that"** to remove the last sentence.
- **Filler removal:** um, uh, er, hmm.
- **Personal dictionary & snippets:** `what you say => what gets written`, e.g.
  `acme => ACME Corp` or `my sign off => Best regards,\nPriya`. The terms are also given to Whisper and Claude so they're spelled right.
- **AI polish styles (Claude):** Clean, Email, Message, Notes (with action items), Formal, AI prompt.
  Handles self-corrections: "Tuesday, no wait, Wednesday" becomes "Wednesday". Add your own house style ("British spelling, keep emails under 120 words").
- **Documents & history** saved on the device, searchable, exportable as Markdown.
- **22 languages** including Hindi, Telugu, Tamil, Kannada, Marathi, Bengali, Malayalam, Gujarati.

## AI polish setup

The desktop app needs no setup: its AI runs on your computer. On the **web and Android**, polish is optional. It sends **text only** (never audio) to Anthropic's Claude API with **your own key**:

1. Create a key at https://console.anthropic.com/settings/keys
2. Paste it in **Settings › AI polish** (web and Android).

The default model is Claude Opus 5.5 (best quality); Sonnet 5.5 and Haiku 5.5 (fastest, cheapest) can be picked in Settings.

## Android

1. Download `Dictum.apk` on the phone, open it, allow "Install unknown apps".
2. Open Dictum › **Use it in every app** (or ⚙ Settings) and follow the two steps:
   allow the microphone, then turn on **Dictum floating mic** under Settings › Accessibility.
   On Android 13+, if that switch is greyed out ("Restricted setting"), open App info › ⋮ › **Allow restricted settings** first.
3. Now, whenever you tap a text box in any app (WhatsApp, Gmail, Chrome, Slack…), a small Dictum mic floats at the
   screen edge, above your normal keyboard. **Tap** it and talk, tap again to stop, or **hold** it to talk while held.
   Drag it to move it. After you stop, a **✦ Polish** button appears next to it for a few seconds (then **↺ Undo**).
4. The start/stop beeps of Android's speech service are silenced while you dictate (Settings › *Silence the start/stop beeps*).

Alternative: the **Dictum voice keyboard** (Settings › *Prefer a keyboard instead?*). Tap or hold its mic to talk,
✦ Polish rewrites the selection / last dictation / whole field, tap the status line to undo, 🌐 to switch back.

Rebuild with `android/build.sh` (no Gradle; see the comments at the top of the file).

## Desktop (Windows, Mac, Linux)

Download the installer from [get.html](https://venkateshwaryamki-bot.github.io/dictum/get.html) or the
[Releases page](https://github.com/venkateshwaryamki-bot/venkateshwaryamki-bot.github.io/releases), open it, and Dictum
lives in your system tray (Mac: menu bar) and starts at login. No Python or terminal needed; the speech model is built in.

| Do this, in any app | Result |
|---|---|
| Hold **Right Ctrl** (Mac: **Right Option**), talk, let go | Cleaned text typed where your cursor is |
| **Double-tap** the key | Hands-free: keep talking, tap once more to insert (also **Ctrl+Alt+Space**) |
| Hold the key **+ Shift** | Rewritten in your chosen style by a free AI model that runs on your computer |
| **Esc** while listening | Cancel |
| Say "scratch that" | Undo the last insertion |

The Dictum window has a try-it box, your history (searchable, one-click copy), usage stats and Settings:
dictation key, language, speech model (Fast built-in, or Accurate, downloaded once), spoken punctuation,
filler removal, automatic grammar fixes, dictionary, AI polish (free on-device Qwen2.5 1.5B, downloaded once, about 1.1 GB), open at login.

First launch: Windows SmartScreen › **More info › Run anyway**. Mac › right-click › **Open**, then allow
**Accessibility** and **Microphone**. Linux needs an X11 session; install `xdotool` for the most reliable typing.

Build it yourself: `cd desktop-app && npm install && npm run fetch-model && npm start` (or `npm run dist` for an installer).
The workflow `.github/workflows/dictum-desktop.yml` builds all three installers, checks that each one transcribes a spoken
test sentence, and publishes them as a GitHub Release.

The older script version is still in `desktop/` (`dictum.py`, run with `start.sh` / `start.bat`) for people who prefer Python.

## How it fits together

- `core.js` holds the cleanup rules and the Claude style prompts. The same rules are ported to
  `android/src/.../Cleanup.java` and `desktop/dictum.py` and produce identical output. The desktop app uses `core.js` directly.
- `ai.js` calls Claude from the browser with the official Anthropic SDK. The Android app does the call natively
  (`Polish.java`) and the keyboard reuses the prompts that `core.js` generates.
