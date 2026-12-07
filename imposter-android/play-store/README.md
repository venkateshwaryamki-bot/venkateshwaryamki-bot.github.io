# Publishing "Who's the Imposter?" on Google Play

Everything technical is ready in this folder. The steps below are the ones only the
account owner can do, because Google ties them to your identity and payment.

| What | File |
|---|---|
| App Bundle to upload | `WhosTheImposter.aab` (version 4.3.0, versionCode 7) |
| Test APK for your own phone | `../../imposter/WhosTheImposter.apk` (same build) |
| Store text and policy answers | `listing.md` |
| Icon, feature graphic, 8 screenshots | `graphics/` |
| Privacy policy page | `../../imposter/privacy.html` |

The app targets Android 16 (API 36), uses no internet, no ads and no tracking, and is signed
with your upload key (certificate SHA-256 `68:A7:0A:B0:88:C1:FA:49:15:0B:B6:82:DE:88:FF:D3:BB:08:A0:9E:19:8F:66:BA:A3:41:0E:17:DB:13:29:90`).

---

## Step 0 — Before you start

1. **Test the APK on your phone** (`WhosTheImposter.apk`). It installs over your current
   version. Check: the top and bottom of the screen are not hidden behind the status bar or
   navigation bar, typing a name with the keyboard open works, and the Back gesture/button
   closes sheets and leaves screens as before.
2. **Put the privacy policy online.** It goes live at
   `https://venkateshwaryamki-bot.github.io/imposter/privacy.html` once this branch is merged
   into `main` (GitHub Pages serves `main`). Open the link in a browser to confirm before
   you paste it into Play Console.
3. **Back up the upload key** (`imposter-release.keystore` and its password, sent to you
   separately). Keep two copies somewhere safe, such as a password manager and an offline
   drive. Never commit it to GitHub. If it is ever lost, Google can reset the upload key
   because Play App Signing holds the real app-signing key, but that takes a support request.

## Step 1 — Create a Google Play developer account

1. Go to **play.google.com/console** and sign up with the Google account you want to own the app.
2. Choose **Personal** (just you) or **Organisation** (needs a D-U-N-S number).
3. Pay the one-time **US$25** registration fee.
4. Complete **identity verification** (government ID; organisations also verify the business),
   and verify your contact email and phone number.
5. Google may also ask you to confirm you have an Android device by installing the
   Play Console app and signing in on your phone.

## Step 2 — Create the app

1. Play Console → **Create app**.
2. App name: `Who's the Imposter? Party Game` · Default language: English · **Game** · **Free**.
3. Accept the declarations and create.

> Free vs paid cannot be changed from free to paid later.

## Step 3 — Fill in the store listing and app content

Use `listing.md` for every field:

- **Main store listing:** name, short and full description, icon, feature graphic, screenshots.
- **Store settings:** category *Word* (or *Casual*), contact email, privacy policy URL.
- **App content:** privacy policy, ads (No), app access (no login), content rating
  questionnaire, target audience, data safety (no data collected).

## Step 4 — Closed testing (required for new personal accounts)

Personal developer accounts created after November 2023 must run a **closed test with at
least 12 testers who stay opted in for 14 days in a row** before Google allows a production
release. Organisation accounts skip this.

1. **Testing → Closed testing → Create track.**
2. **Create new release** → upload `WhosTheImposter.aab`. Accept **Play App Signing** when asked.
   Release name: `4.3.0`. Release notes: "First release."
3. **Testers:** add an email list of at least 12 people (family and friends with Android phones
   and Google accounts), or a Google Group.
4. Choose the countries (for example India, or all countries).
5. Review and roll out. After Google reviews it (usually a few days), copy the
   **opt-in link** and send it to your testers. Each tester must open it, accept, and
   install the app from Play. Ask them to keep it installed and play it a few times.
6. After 14 days with 12+ opted-in testers, go to **Dashboard → Apply for production**
   and answer the short questions about your test.

## Step 5 — Production release

1. **Production → Create new release** → promote the tested release (or upload the same `.aab`).
2. Choose countries, then **Review release → Start rollout to Production**.
3. Google reviews the app again, often within a few days, sometimes up to a week or more.
   When approved, it appears on the Play Store.

## Publishing updates later

Every update needs a higher **versionCode** in `../AndroidManifest.xml` (8, 9, …) and a new
`versionName`. Rebuild with `../build.sh` (instructions at the top of that file), then upload
the new `.aab` as a new release. Always sign with the same upload key.

## Rules worth knowing

- **Target API:** Google raises the required `targetSdkVersion` roughly once a year (around
  August). This build targets Android 16 (API 36), which is the current requirement.
- **Package name** `io.github.venkateshwaryamkibot.imposter` is permanent once uploaded.
- **Names in the word lists:** movie titles, characters and celebrity names appear only as
  words in the game, as is common for charades-style games. Don't use any of them in the
  app's title, icon or screenshots' headlines.
