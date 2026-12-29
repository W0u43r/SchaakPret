#!/bin/bash
# Bouwt SchaakPret.app. Nodig: de Xcode Command Line Tools (swiftc).
# Na een wijziging in de web-app opnieuw draaien: de bestanden zitten in de app.
# Met een map als argument komt daar een proefversie (eigen opslag, voert PROEF_JS uit).
set -e
cd "$(dirname "$0")/.."
UIT="${1:-.}"; ID=nl.schaakpret.app; VLAG=""
[ -n "$1" ] && ID=nl.schaakpret.proef && VLAG="-D PROEF"
TMP=$(mktemp -d)
# Buiten Documenten bouwen en ondertekenen: iCloud hangt kenmerken aan bestanden waar codesign niet tegen kan.
APP="$TMP/SchaakPret.app"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/web" "$TMP/i.iconset"
for a in arm64 x86_64; do swiftc -O $VLAG -target $a-apple-macos12 mac-app/main.swift -o "$TMP/$a" -framework Cocoa -framework WebKit & done
wait
lipo -create "$TMP/arm64" "$TMP/x86_64" -output "$APP/Contents/MacOS/SchaakPret"
cp -R index.html css js icons motor manifest.json "$APP/Contents/Resources/web/"
for n in 16 32 128 256 512; do
  sips -s format png -z $n $n mac-app/icoon.svg --out "$TMP/i.iconset/icon_${n}x$n.png" >/dev/null
  sips -s format png -z $((n*2)) $((n*2)) mac-app/icoon.svg --out "$TMP/i.iconset/icon_${n}x$n@2x.png" >/dev/null
done
iconutil -c icns "$TMP/i.iconset" -o "$APP/Contents/Resources/SchaakPret.icns"
cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>SchaakPret</string>
  <key>CFBundleDisplayName</key><string>SchaakPret</string>
  <key>CFBundleIdentifier</key><string>$ID</string>
  <key>CFBundleExecutable</key><string>SchaakPret</string>
  <key>CFBundleIconFile</key><string>SchaakPret</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleDevelopmentRegion</key><string>nl</string>
  <key>CFBundleShortVersionString</key><string>1.0</string>
  <key>CFBundleVersion</key><string>1</string>
  <key>LSMinimumSystemVersion</key><string>12.0</string>
  <key>LSApplicationCategoryType</key><string>public.app-category.games</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>NSPrincipalClass</key><string>NSApplication</string>
</dict>
</plist>
PLIST
xattr -cr "$APP"
codesign --force --deep -s - "$APP"
codesign --verify "$APP"
rm -rf "$UIT/SchaakPret.app"
ditto --norsrc --noextattr "$APP" "$UIT/SchaakPret.app"
rm -rf "$TMP"
echo "Klaar: $UIT/SchaakPret.app"
