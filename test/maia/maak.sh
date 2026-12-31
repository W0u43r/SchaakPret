#!/bin/bash
# Maakt js/maia.js en js/straf.js opnieuw. Gebruik: maak.sh <werkmap> <pad naar stockfish> <cache.json van test/stockfish.py>
# In de werkmap horen, uit github.com/CSSLab/maia-platform-frontend: maia3.onnx (public/maia3/maia3_simplified.onnx)
# en all_moves.json (src/lib/engine/data/all_moves_maia3.json). maia.cpp is een klein rekenprogramma, dus onnxruntime is niet nodig.
set -e
T="$(cd "$(dirname "$0")" && pwd)"; P="$(cd "$T/../.." && pwd)"; SF="$2"; CACHE="$(cd "$(dirname "$3")" && pwd)/$(basename "$3")"; R=600,800,1000,1200,1400,1600,1800,2000,2200,2400,2600
J=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
cd "$1"; cp "$T"/*.py "$T"/*.js "$T"/maia.cpp .
python3 omzet.py; clang++ -std=c++17 -O3 -ffast-math -DACCELERATE_NEW_LAPACK maia.cpp -o maia -framework Accelerate
$J -e "var P='$P'" stel.js > alle.tsv; python3 kans.py alle.tsv kans.json $R
$J -e "var P='$P'" kandidaat.js > kand.tsv; python3 beste.py "$SF"
$J -e "var P='$P'" fout1.js > fout1.tsv; python3 fout2.py "$SF" "$CACHE"
$J -e "var P='$P',RAT='$R'" schrijf.js > maia.js; cp maia.js "$P/js/maia.js"
python3 fout3.py "$SF"
$J -e "var P='$P'" schrijf2.js > straf.js; cp straf.js "$P/js/straf.js"
