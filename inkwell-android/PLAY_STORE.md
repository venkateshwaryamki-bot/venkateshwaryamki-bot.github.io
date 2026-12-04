# Inkwell on Google Play — launch guide & revenue plan

_Prepared 4 December 2026. Google changes Play rules often; re-check anything marked ⚠ in Play Console before you submit._

---

## 1. Where things stand

| Requirement | Status |
|---|---|
| Android App Bundle (`.aab`) | ✅ `Inkwell.aab` built, signed with your upload key, validated by Google's bundletool |
| Target Android 16 (API 36) — required for new apps | ✅ targetSdk 36, edge‑to‑edge layout and Android 13+ back gesture handled |
| App icon 512×512 | ✅ `store/icon-512.png` |
| Feature graphic 1024×500 | ✅ `store/feature-graphic-1024x500.png` |
| Phone screenshots (min 2) | ✅ `store/phone-1.png`, `phone-2.png` (1080×1920) |
| Tablet screenshots (7" and 10") | ✅ 8 × `store/tablet-*.png` (2560×1600) |
| Privacy policy URL | ✅ written — goes live at `https://venkateshwaryamki-bot.github.io/inkwell/privacy.html` once the branch is merged. **Replace `CONTACT_EMAIL` in `inkwell/privacy.html` with your support email first.** |
| Store listing text | ✅ section 4 below |
| Google Play developer account | ⏳ you — section 2 |
| Closed test: 12 testers × 14 days | ⏳ you — section 3 |

**Rebuilding later:** `cd inkwell-android && KS_PASS=… ./build-aab.sh` → `Inkwell.aab`. Raise `versionCode` in `AndroidManifest.xml` for every upload.

---

## 2. Create your developer account (one time)

1. Go to **play.google.com/console** and sign in with the Google account you want to own the app.
2. Choose **Personal** account (you can switch to an Organisation later if you register a business).
3. Pay the **US$25 one‑time fee**.
4. Verify your **identity** (government ID, legal name and address must match), **email** and **phone**.
5. Fill in the **developer profile**: developer name shown on Play (e.g. your name or a brand), support email, website (`https://venkateshwaryamki-bot.github.io/inkwell/`).

> Personal accounts created after 13 Nov 2023 must run a **closed test with at least 12 testers for 14 consecutive days** before they can publish to everyone. Organisation accounts (with a D‑U‑N‑S number) are exempt.

---

## 3. Create the app and release it

### 3a. Create app
Play Console → **Create app**
- App name: see section 4 (⚠ name check below)
- Default language: English (United Kingdom or United States)
- App or game: **App** · Free or paid: **Free** (you can add in‑app purchases later, but Google never lets a free app become a paid download — so Free + in‑app Pro is the flexible choice)
- Accept the declarations.

### 3b. App content (left menu → Policy → App content)
| Section | What to answer |
|---|---|
| Privacy policy | `https://venkateshwaryamki-bot.github.io/inkwell/privacy.html` |
| Ads | **No, my app does not contain ads** |
| App access | **All functionality is available without special access** (no login) |
| Content rating | Category **Utility / Productivity**. Answer **No** to violence, sexuality, gambling, user‑generated content sharing, location sharing. Expected rating: **Everyone / 3+** |
| Target audience | **13 and over** (students and adults). Don't select under‑13 — that triggers Families policy requirements |
| Data safety | **Does your app collect or share user data? → No.** Audio recordings, notes and files are processed and stored only on the device and never transmitted, which Google does not count as "collection". Encryption in transit: not applicable. Data deletion: users delete notes in‑app or uninstall |
| Government app / Financial features / Health | No |
| Permissions | Microphone: used only when the user taps Record; recordings stay on device |

### 3c. Store listing (Grow → Store presence → Main store listing)
Paste the text from section 4, upload the icon, feature graphic, phone and tablet screenshots from the `store/` folder. Category: **Productivity**. Tags: Note taking, PDF, Productivity.

### 3d. Closed test (Test and release → Testing → Closed testing)
1. Create a track → **Create new release** → upload `Inkwell.aab`.
2. Play App Signing: accept **"Use Google-generated key"**. Your `inkwell-release.keystore` becomes the **upload key** (keep it and its password safe — if lost, Google can reset the upload key, but only after a support request).
3. Testers: create an email list with **at least 12 people** (aim for 15–20; some drop out). Friends, classmates, study groups, family.
4. Share the opt‑in link. Each tester must **accept the invite and install from Play**, and stay opted‑in for **14 days in a row**. Ask them to open the app a few times and send feedback — Google looks for real engagement.
5. After 14 days: Dashboard → **Apply for production access** and answer the questionnaire honestly (who tested, what you changed from feedback).

### 3e. Production
Once approved: **Production → Create release** → upload the latest `.aab` → roll out (start at 20% if you want to be cautious). Review usually takes a few days for new apps.

---

## 4. Store listing text

**⚠ Name:** "Inkwell" is already used by several App Store apps (e.g. "Inkwell Notes", "Inkwell Journal", "Inkwell: Audio Sync Notes"). It's not blocked on Google Play, but it hurts search and carries trademark risk. Options:
- keep the brand with a distinctive title: **Inkwell — Stylus Notes & PDF**
- or rename before launch (cheapest moment to do it). Run a trademark search in your country (India: **ipindia.gov.in** public search; US: USPTO) for the name you pick.

**App name (≤30 chars):** `Inkwell: Stylus Notes & PDF`

**Short description (≤80 chars):**
`Handwritten notes, PDF annotation & study tools for S Pen and stylus tablets.`

**Full description:**
```
Inkwell is a calm, fast notebook built for your stylus. Write, sketch and annotate PDFs with ink that lands exactly under your pen — offline, private and with no ads.

WRITE NATURALLY
• Pressure‑sensitive ink with palm rejection — rest your hand on the screen
• 9 pens: fountain, ballpoint, fineliner, textured pencil, brush, calligraphy, dashed, rainbow and neon
• Favourite pens in your toolbar, highlighter that sits behind your ink
• Hold at the end of a stroke to snap perfect lines, circles and rectangles
• S Pen side button erases; eraser by line or by area, or highlighter only
• Two‑finger tap to undo, three‑finger tap to redo

A REAL PDF READER
• Import PDFs (slides, textbooks, papers) and write on them
• Search the text, jump with the table of contents and links
• Read mode, page‑by‑page view, fit page, night mode, bookmarks
• Export your annotated notebook as PDF

STUDY SMARTER
• Record audio while you write — tap any ink to hear that moment
• Study tape: hide answers and tap to reveal for active recall
• Cornell, ruled, grid, dotted and music paper, or use a photo as paper
• Focus timer and writing streaks

ORGANISED AND PERSONAL
• Subjects, favourites and search across titles and typed text
• Design covers: colours, gradients, patterns, textures or your own photo
• Stickers, labels and washi tape — save your own drawings as stickers
• Lock notebooks with a PIN, light and dark themes, accent colours
• True full screen with a mini floating toolbar

PRIVATE BY DESIGN
No account, no ads, no tracking. Your notes stay on your device. Back up to a file whenever you like.
```

---

## 5. Revenue model

### What the market tells us
- Note‑app users strongly dislike being pushed into **subscriptions** for basic writing (the Notability backlash). One‑time "lifetime" unlocks are popular and are offered by competitors.
- **Samsung Notes is free** but only on Samsung devices; GoodNotes on Android is a web‑based app with reported lag. That leaves a real gap: **a fast, native‑feeling stylus notebook for every Android tablet** (Lenovo, Xiaomi, OnePlus, Realme, Honor, Samsung).
- Your strongest differentiators: offline & private, audio‑synced notes, study tools, a proper PDF reader, no ads.

### Recommended model: Free + one‑time "Inkwell Pro" (+ optional cloud subscription later)

| | **Free** (forever) | **Inkwell Pro** — one‑time |
|---|---|---|
| Notebooks & pages | Unlimited | Unlimited |
| Pens | Fountain, ballpoint, fineliner, pencil, highlighter, eraser | + brush, calligraphy, dashed, rainbow, neon |
| PDFs | Import & annotate | + search, contents, links, night mode, page‑by‑page |
| Study | Templates, shapes, focus timer | + audio‑synced recording, study tape |
| Personalise | Colour covers, emoji stickers | + cover designer (patterns, textures, photo), My stickers, labels & washi |
| Privacy | Backups | + PIN lock |

Why this split: the free app must be genuinely great so it earns 4.5★ reviews and word of mouth; Pro unlocks the "wow" and power features that serious students and professionals happily pay for once.

**Suggested launch prices** (use Play's regional pricing):
| Market | Pro (lifetime) | Launch offer (first 2 weeks) |
|---|---|---|
| India | ₹299 | ₹149 |
| US / UK / EU | US$6.99 / £5.99 / €6.99 | US$3.99 |

**Later — "Inkwell Cloud" subscription** (only when you add features with real running costs): sync across devices via Google Drive, automatic backup, handwriting search (OCR). Around ₹79/month or ₹599/year (US$2.49 / $19.99). Pro buyers keep everything they bought.

**Extra revenue streams**
1. **Template & sticker packs** (₹49–₹99 each): planners, exam‑prep trackers (UPSC, JEE, NEET, CA), lab report and lecture packs.
2. **Institutions**: bulk Pro codes for coaching institutes and schools (e.g. ₹99/student, minimum 50 seats).
3. **Education discount** via student email or campus ambassadors.
4. **No ads** — ads in a writing app hurt reviews and focus; keep "no ads" as a selling point.

### Fees and taxes
- ⚠ Google's service fee is **15%** on in‑app purchases for most developers on the first US$1M of yearly earnings (enrol in the 15% programme in Play Console), 30% above that; subscriptions are 15%.
- Set up a **payments profile** (PAN and bank account in India). Google collects and remits GST on Play sales to Indian users; your own income tax and any GST registration depend on your situation — check with a chartered accountant once revenue starts.

### Illustrative first‑year numbers (assumptions, not a forecast)
Assumes 3% of active installs buy Pro at an average net price of ₹250 after Google's fee and regional mix.

| Installs in year 1 | Pro buyers (3%) | Pro revenue | + packs (~0.5% × ₹80) | Total |
|---|---|---|---|---|
| 10,000 | 300 | ₹75,000 | ₹4,000 | **≈ ₹79,000** |
| 50,000 | 1,500 | ₹3,75,000 | ₹20,000 | **≈ ₹3.9 lakh** |
| 2,00,000 | 6,000 | ₹15,00,000 | ₹80,000 | **≈ ₹15.8 lakh** |

The biggest levers: install volume (store search and communities), conversion (a clear Pro upgrade screen at the moment someone taps a Pro pen or feature), and ratings.

### Building Pro (technical next step)
Google requires **Google Play Billing** for digital purchases in Play apps. The Billing Library is distributed for Gradle builds, so the next technical step is to move the Android wrapper to a standard Gradle/Android Studio project (the web app inside stays the same) and add:
- a Pro upgrade screen and purchase flow (`BillingClient`),
- purchase verification and restore on reinstall,
- feature gates in the app (`isPro()` checks on the features above).

Recommended order: **launch free first** (collect ratings and feedback for 4–6 weeks), then ship Pro as an update with a launch discount.

---

## 6. Launch plan

| When | What |
|---|---|
| Week 0 | Merge the branch (privacy page goes live), fill `CONTACT_EMAIL`, create developer account, upload to closed testing |
| Weeks 0–2 | 15–20 testers using it daily; fix what they report; ask for honest feedback |
| Week 2 | Apply for production access |
| Week 3 | Public launch (free). Post in r/androidtablets, r/GalaxyTab, r/notetaking, student groups and Telegram channels; short screen recordings for Reels/Shorts ("GoodNotes alternative for Android", "S Pen notes app") |
| Weeks 4–8 | Reply to every review, ship weekly polish updates, build the Gradle wrapper + Billing |
| Week 8 | Launch Inkwell Pro with a 2‑week discount |
| Month 4+ | Template packs, institute licences; consider Cloud sync |

**App Store Optimisation keywords** to use naturally in the description: stylus notes, S Pen notes, handwriting notes, PDF annotation, PDF markup, note taking tablet, GoodNotes alternative, Notability alternative, study notes, digital planner.
