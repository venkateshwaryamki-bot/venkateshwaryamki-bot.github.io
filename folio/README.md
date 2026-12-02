# Folio — Notes

A calm, private, offline notes app for Android (installable web app + APK).

**Open:** https://venkateshwaryamki-bot.github.io/folio/ · **APK:** [Folio.apk](Folio.apk)

- Folders with subfolders and colours, plus smart views: Pinned, Checklists, Links, Images, Locked, Archive, Trash
- Paste anything: links become cards, images are embedded, rich text is cleaned up
- Rich formatting: headings, bold/italic/underline/strike, highlight, lists, checklists, quotes, code, dividers
- Markdown-style shortcuts (`[] `, `- `, `1. `, `# `, `> `), automatic #tags
- Instant search across titles, text, tags, links and folder names
- Passcode-locked notes encrypted with AES-256 (PBKDF2), optional app lock
- Version history, undo on delete/archive, 30-day Trash
- Share into Folio from any app; "Save to Folio" in the text-selection menu (APK)
- JSON backup/restore, Markdown export, light/dark/auto theme, 5 accents, 3 note fonts
- No account, no tracking, works fully offline

Build the APK: `KEYSTORE=... KS_PASS=... android/build.sh` (see the script header).
