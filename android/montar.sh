#!/bin/sh
# Monta e assina o APK. Uso: CHAVE=caminho/chave.jks SENHA_ARQUIVO=caminho/senha.txt sh montar.sh
# Precisa de: aapt, dalvik-exchange (dx), zipalign, apksigner e o android.jar.
set -eu
cd "$(dirname "$0")"
RAIZ=..
ANDROID_JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
FORA=$(mktemp -d)
mkdir -p "$FORA/assets" "$FORA/classes"
cp -r "$RAIZ/index.html" "$RAIZ/manifest.webmanifest" "$RAIZ/css" "$RAIZ/js" "$RAIZ/fontes" "$RAIZ/icones" "$FORA/assets/"
javac -nowarn -source 8 -target 8 -bootclasspath "$ANDROID_JAR" -d "$FORA/classes" src/br/meuestojo/*.java
dalvik-exchange --dex --output="$FORA/classes.dex" "$FORA/classes"
aapt package -f -M AndroidManifest.xml -S res -A "$FORA/assets" -I "$ANDROID_JAR" -F "$FORA/base.apk"
(cd "$FORA" && aapt add base.apk classes.dex >/dev/null)
zipalign -f 4 "$FORA/base.apk" "$FORA/alinhado.apk"
apksigner sign --ks "$CHAVE" --ks-pass "file:$SENHA_ARQUIVO" --out "$RAIZ/MeuEstojo.apk" "$FORA/alinhado.apk"
rm -rf "$FORA" "$RAIZ/MeuEstojo.apk.idsig"
