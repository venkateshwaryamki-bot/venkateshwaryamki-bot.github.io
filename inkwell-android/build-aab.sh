#!/usr/bin/env bash
# Builds Inkwell.aab (Android App Bundle) for Google Play, without Android Studio or Gradle.
#
# Needs: Java 17+, curl, unzip, zip, and the same packages as build.sh
#        (Ubuntu/Debian: apt-get install aapt android-sdk-platform-23 dalvik-exchange apksigner zipalign default-jdk zip)
# Downloads (once) Google's official aapt2 and bundletool into ./tools.
#
# Usage:  KEYSTORE=/path/inkwell-release.keystore KS_PASS=... ./build-aab.sh
# Output: ../Inkwell.aab   (upload this file in Play Console; set AAB_OUT to change)
#
# The keystore you sign with becomes your Play "upload key". Keep it safe.
set -euo pipefail
cd "$(dirname "$0")"

ANDROID_JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
KEYSTORE=${KEYSTORE:-inkwell-release.keystore}
KS_PASS=${KS_PASS:?set KS_PASS to the keystore password}
KS_ALIAS=${KS_ALIAS:-inkwell}
AAB_OUT=${AAB_OUT:-../Inkwell.aab}
BT_V=${BT_V:-1.18.3}
AAPT2_V=${AAPT2_V:-9.5.3-16666295}
M=https://dl.google.com/dl/android/maven2/com/android/tools/build
T=tools; B=build-aab

# 0. Google's tools (official Maven repository)
mkdir -p "$T"
case "$(uname -s)" in Darwin) OS=osx ;; MINGW*|MSYS*|CYGWIN*) OS=windows ;; *) OS=linux ;; esac
[ -f "$T/bundletool.jar" ] || curl -fL -o "$T/bundletool.jar" "$M/bundletool/$BT_V/bundletool-$BT_V.jar"
# bundletool's runtime libraries (Google Maven + Maven Central)
C=https://repo1.maven.org/maven2
mkdir -p "$T/lib"
for dep in \
  "$M/aapt2-proto/7.3.0-alpha07-8248216/aapt2-proto-7.3.0-alpha07-8248216.jar" \
  "$C/com/google/guava/guava/32.0.1-jre/guava-32.0.1-jre.jar" \
  "$C/com/google/guava/failureaccess/1.0.1/failureaccess-1.0.1.jar" \
  "$C/com/google/protobuf/protobuf-java/3.22.3/protobuf-java-3.22.3.jar" \
  "$C/com/google/protobuf/protobuf-java-util/3.22.3/protobuf-java-util-3.22.3.jar" \
  "$C/com/google/code/gson/gson/2.8.9/gson-2.8.9.jar" \
  "$C/com/google/dagger/dagger/2.28.3/dagger-2.28.3.jar" \
  "$C/javax/inject/javax.inject/1/javax.inject-1.jar" \
  "$C/com/google/auto/value/auto-value-annotations/1.6.2/auto-value-annotations-1.6.2.jar" \
  "$C/com/google/errorprone/error_prone_annotations/2.3.1/error_prone_annotations-2.3.1.jar" \
  "$C/org/bitbucket/b_c/jose4j/0.9.5/jose4j-0.9.5.jar" \
  "$C/org/slf4j/slf4j-api/1.7.30/slf4j-api-1.7.30.jar"; do
  f="$T/lib/$(basename "$dep")"; [ -f "$f" ] || curl -fsL -o "$f" "$dep"
done
SEP=":"; [ "$OS" = windows ] && SEP=";"
BT() { java -cp "$T/bundletool.jar$SEP$T/lib/*" com.android.tools.build.bundletool.BundleToolMain "$@"; }
if [ ! -f "$T/aapt2" ] && [ ! -f "$T/aapt2.exe" ]; then
  curl -fL -o "$T/aapt2.jar" "$M/aapt2/$AAPT2_V/aapt2-$AAPT2_V-$OS.jar"
  (cd "$T" && unzip -o -q aapt2.jar 'aapt2*' && chmod +x aapt2* )
fi
AAPT2="$T/aapt2"; [ -f "$T/aapt2.exe" ] && AAPT2="$T/aapt2.exe"

# 1. Web assets + compiled code (reuses the APK build; also refreshes ../inkwell/Inkwell.apk)
env -u OUT KEYSTORE="$KEYSTORE" KS_PASS="$KS_PASS" KS_ALIAS="$KS_ALIAS" ./build.sh

# 2. Resources and manifest in the protobuf format that app bundles use
rm -rf "$B" && mkdir -p "$B/base/manifest" "$B/base/dex"
"$AAPT2" compile --dir res -o "$B/res.zip"
"$AAPT2" link --proto-format -o "$B/base.apk" -I "$ANDROID_JAR" --manifest AndroidManifest.xml \
  -A build/assets --auto-add-overlay "$B/res.zip"

# 3. Lay out the "base" module and build the bundle
(cd "$B" && unzip -q base.apk -d unz)
mv "$B/unz/AndroidManifest.xml" "$B/base/manifest/"
mv "$B/unz/resources.pb" "$B/base/"
[ -d "$B/unz/res" ] && mv "$B/unz/res" "$B/base/"
[ -d "$B/unz/assets" ] && mv "$B/unz/assets" "$B/base/"
cp build/classes.dex "$B/base/dex/classes.dex"
(cd "$B/base" && zip -q -r ../base.zip .)
rm -f "$AAB_OUT"
BT build-bundle --modules="$B/base.zip" --output="$AAB_OUT"

# 4. Sign with your upload key and check it
jarsigner -keystore "$KEYSTORE" -storepass "$KS_PASS" -keypass "$KS_PASS" \
  -sigalg SHA256withRSA -digestalg SHA-256 "$AAB_OUT" "$KS_ALIAS" >/dev/null
BT validate --bundle="$AAB_OUT" >/dev/null
echo "Built $AAB_OUT ($(du -h "$AAB_OUT" | cut -f1)) — upload it in Play Console → Test and release."
# Optional: test the bundle on a connected device
#   (bundletool via the BT helper above) build-apks --bundle="$AAB_OUT" --output=inkwell.apks --ks="$KEYSTORE" --ks-pass=pass:$KS_PASS --ks-key-alias=$KS_ALIAS --aapt2=tools/aapt2
#   (bundletool) install-apks --apks=inkwell.apks
