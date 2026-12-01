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
| **Windows / Mac / Linux** (`desktop/`) | Hold **Right Ctrl** (Mac: **Right Option**) anywhere, talk, release, and the text is typed at your cursor | **Whisper, locally on your computer**, works offline |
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

Polish is optional. It sends **text only** (never audio) to Anthropic's Claude API with **your own key**:

1. Create a key at https://console.anthropic.com/settings/keys
2. Web / Android: paste it in **Settings › AI polish**. Desktop: set `ANTHROPIC_API_KEY`, or `ai.api_key` in `~/.dictum/config.json`.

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

## Desktop

- **Windows:** paste into PowerShell
  `irm https://raw.githubusercontent.com/venkateshwaryamki-bot/venkateshwaryamki-bot.github.io/main/dictum/desktop/install.ps1 | iex`
  (or download `desktop/` and double-click `start.bat`).
- **macOS:** double-click `desktop/start.command`. Allow the terminal under System Settings ›
  Privacy & Security › **Accessibility**, **Input Monitoring** and **Microphone**.
- **Linux (X11):** `sudo apt install libportaudio2 xclip`, then `desktop/start.sh`.

| Do this | Result |
|---|---|
| Hold Right Ctrl, talk, release | Cleaned text typed where your cursor is |
| Hold Right Ctrl **+ Shift** | Also polished by Claude in your chosen style |
| Ctrl+Alt+Space | Hands-free on/off |

Options: `--model small` (more accurate; `tiny`/`base`/`small`/`medium`/`large-v3`), `--language hi`,
`--key f9`, `--mode email`, `--always-polish`. Everything is also in `~/.dictum/config.json`.
The first run downloads the Whisper model (about 150 MB for `base`). History is kept in `~/.dictum/history.jsonl`.

## How it fits together

- `core.js` holds the cleanup rules and the Claude style prompts. The same rules are ported to
  `android/src/.../Cleanup.java` and `desktop/dictum.py` and produce identical output.
- `ai.js` calls Claude from the browser with the official Anthropic SDK. The Android app does the call natively
  (`Polish.java`) and the keyboard reuses the prompts that `core.js` generates.
