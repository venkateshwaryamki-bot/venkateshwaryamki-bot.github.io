#!/usr/bin/env bash
# Builds "Who's the Imposter?" from ../imposter (the web game) without Gradle.
#
# Outputs:
#   ../imposter/WhosTheImposter.apk         universal APK (install directly on a phone)
#   play-store/WhosTheImposter.aab          Android App Bundle to upload to Google Play
#
# Tools (no Android Studio needed):
#   - JDK 17+ and javac
#   - dalvik-exchange (apt-get install dalvik-exchange)
#   - aapt2:      com.android.tools.build:aapt2 (linux jar) from Google Maven, unzipped   -> AAPT2
#   - bundletool: com.android.tools.build:bundletool + its dependencies on a classpath    -> BUNDLETOOL_CP
#   - android.jar from the Android 16 platform (platform-36_r02.zip)                    -> ANDROID_JAR
#
# Usage:
#   AAPT2=/path/aapt2 BUNDLETOOL_CP='/path/bt-lib/*' ANDROID_JAR=/path/android.jar \
#   KEYSTORE=/path/imposter-release.keystore KS_PASS=... ./build.sh
set -euo pipefail
cd "$(dirname "$0")"

AAPT2=${AAPT2:?set AAPT2 to the aapt2 binary}
BUNDLETOOL_CP=${BUNDLETOOL_CP:?set BUNDLETOOL_CP to the bundletool classpath}
ANDROID_JAR=${ANDROID_JAR:?set ANDROID_JAR to the API 36 android.jar}
KEYSTORE=${KEYSTORE:-imposter-release.keystore}
KS_PASS=${KS_PASS:?set KS_PASS to the keystore password}
KS_ALIAS=${KS_ALIAS:-imposter}
APK_OUT=${APK_OUT:-../imposter/WhosTheImposter.apk}
AAB_OUT=${AAB_OUT:-play-store/WhosTheImposter.aab}
B=build
bt() { java -cp "$BUNDLETOOL_CP" com.android.tools.build.bundletool.BundleToolMain "$@"; }

rm -rf "$B" && mkdir -p "$B/classes" "$B/assets/www" "$B/module" "$(dirname "$AAB_OUT")"

# 1. Web game -> assets
cp -r ../imposter/index.html ../imposter/app.css ../imposter/app.js ../imposter/words.js ../imposter/icon-192.png ../imposter/fonts "$B/assets/www/"

# 2. Resources -> proto-format APK (the layout an App Bundle needs)
"$AAPT2" compile --dir res -o "$B/res.zip"
"$AAPT2" link --proto-format -o "$B/proto.apk" -I "$ANDROID_JAR" --manifest AndroidManifest.xml \
  -A "$B/assets" --auto-add-overlay "$B/res.zip"

# 3. Java -> dex
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath "$ANDROID_JAR" \
  -d "$B/classes" $(find src -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$B/classes.dex" "$B/classes"

# 4. Base module: manifest/, dex/, res/, assets/, resources.pb
(cd "$B/module" && unzip -q ../proto.apk && mkdir -p manifest dex && mv AndroidManifest.xml manifest/ && cp ../classes.dex dex/)
(cd "$B/module" && zip -q -r -X ../base.zip .)

# 5. Bundle + sign it with the upload key
rm -f "$AAB_OUT"
bt build-bundle --modules="$B/base.zip" --output="$AAB_OUT"
jarsigner -keystore "$KEYSTORE" -storepass "$KS_PASS" -keypass "$KS_PASS" \
  -sigalg SHA256withRSA -digestalg SHA-256 "$AAB_OUT" "$KS_ALIAS" >/dev/null
bt validate --bundle="$AAB_OUT" >/dev/null

# 6. Universal APK from the same bundle, for installing directly on a phone
bt build-apks --bundle="$AAB_OUT" --output="$B/app.apks" --mode=universal --aapt2="$AAPT2" \
  --ks="$KEYSTORE" --ks-key-alias="$KS_ALIAS" --ks-pass="pass:$KS_PASS" --key-pass="pass:$KS_PASS"
(cd "$B" && unzip -q -o app.apks universal.apk)
cp "$B/universal.apk" "$APK_OUT"

echo "Built $AAB_OUT ($(du -h "$AAB_OUT" | cut -f1)) and $APK_OUT ($(du -h "$APK_OUT" | cut -f1))"
