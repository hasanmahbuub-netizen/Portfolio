#!/bin/zsh
# sheets.sh <work dir>   Photographs the front page and supplement pages from the dev server on port 5199.
W=$1; cd ${0:a:h}/..; mkdir -p $W/tex $W/pages; U="http://localhost:5199/?sheet="
DSF=2 node tools/shot.mjs "${U}front" $W/tex/front.png 1440 2160 0 -- "${U}front-m" $W/tex/front-m.png 390 1230 0
A=(); for i in {0..8}; do A+=("${U}p$i" $W/pages/p$i.png 900 1200 0 --); done; node tools/shot.mjs ${A[1,-2]}
uvx --quiet --with fonttools --with brotli python -c "from fontTools.ttLib import TTFont; f=TTFont('node_modules/@fontsource/league-gothic/files/league-gothic-latin-400-normal.woff2'); f.flavor=None; f.save('$W/gothic.ttf')"
