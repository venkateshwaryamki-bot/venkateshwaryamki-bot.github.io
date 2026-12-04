#!/usr/bin/env bash
# Builds GRAMEEN.apk from ../web (Three.js port) without Gradle.
# Needs (Ubuntu/Debian): apt-get install aapt android-sdk-platform-23 dalvik-exchange apksigner zipalign default-jdk nodejs npm
# Usage: KS_PASS=... ./build.sh   (creates grameen-release.keystore on first run if missing)
set -euo pipefail
cd "$(dirname "$0")"

ANDROID_JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
KEYSTORE=${KEYSTORE:-grameen-release.keystore}
KS_PASS=${KS_PASS:?set KS_PASS to the keystore password}
KS_ALIAS=${KS_ALIAS:-grameen}
OUT=${OUT:-../Grameen.apk}
B=build

if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -keystore "$KEYSTORE" -alias "$KS_ALIAS" -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$KS_PASS" -keypass "$KS_PASS" -dname "CN=Grameen Studio, O=Grameen, C=IN"
fi

# 1. Web game -> assets
../web/build.sh
mkdir -p "$B/gen" "$B/classes" "$B/assets/www"
cp ../web/dist/index.html ../web/dist/style.css ../web/dist/game.js "$B/assets/www/"
if [ -d ../web/music ]; then mkdir -p "$B/assets/www/music"; cp ../web/music/*.mp3 "$B/assets/www/music/" 2>/dev/null || true; fi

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
