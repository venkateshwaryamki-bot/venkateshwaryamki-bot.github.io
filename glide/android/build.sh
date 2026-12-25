#!/usr/bin/env bash
# Builds the Glide Android APK from ../static (the same web app the computer serves), without Gradle.
# Needs (Ubuntu/Debian): apt-get install aapt android-sdk-platform-23 dalvik-exchange apksigner zipalign default-jdk
# Usage: KEYSTORE=/path/glide.keystore KS_PASS=... ./build.sh
set -euo pipefail
cd "$(dirname "$0")"

ANDROID_JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
KEYSTORE=${KEYSTORE:-glide-release.keystore}
KS_PASS=${KS_PASS:?set KS_PASS to the keystore password}
KS_ALIAS=${KS_ALIAS:-glide}
OUT=${OUT:-../Glide.apk}
B=build

rm -rf "$B" && mkdir -p "$B/gen" "$B/classes" "$B/assets/www"

# 1. Web app + QR decoder -> assets (the browser-only manifest/pairing page aren't needed)
cp ../static/index.html ../static/app.css ../static/app.js ../static/icon.svg vendor/jsQR.js "$B/assets/www/"

# Every GlideNative method the page calls must exist in the app (setLandscape is only a fallback).
for m in $(grep -oE 'GlideNative\.[a-zA-Z]+' ../static/app.js | cut -d. -f2 | sort -u); do
  grep -A1 -r '@JavascriptInterface' src | grep -q "public void $m(" || { echo "MainActivity is missing $m()"; exit 1; }
done

# 2. Resources -> R.java
aapt package -f -m -J "$B/gen" -M AndroidManifest.xml -S res -I "$ANDROID_JAR"

# 3. Java -> classes -> dex
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath "$ANDROID_JAR" \
  -d "$B/classes" $(find src "$B/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$B/classes.dex" "$B/classes"

# 4. Package, align, sign
aapt package -f -M AndroidManifest.xml -S res -A "$B/assets" -I "$ANDROID_JAR" -F "$B/unsigned.apk"
(cd "$B" && aapt add unsigned.apk classes.dex >/dev/null)
zipalign -f -p 4 "$B/unsigned.apk" "$B/aligned.apk"
apksigner sign --v4-signing-enabled false --ks "$KEYSTORE" --ks-key-alias "$KS_ALIAS" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" \
  --out "$OUT" "$B/aligned.apk"
apksigner verify --print-certs "$OUT" | head -3
echo "Built $OUT ($(du -h "$OUT" | cut -f1))"
