#!/bin/zsh
# render-front.sh <work dir with tex/front.png and tex/front-m.png>   resumable: finished frames are skipped
W=$1; cd ${0:a:h}/..; B() { /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/paper.py -- "$@" 2>&1 | grep -iE "error|traceback"; }
B open d $W/tex/front.png $W/rest 2560 96 60 0
B open m $W/tex/front-m.png $W/rest-m 1080 96 40 0
B spin d $W/tex/front.png $W/spin 1280 28 28
B open d $W/tex/front.png $W/open 1600 40 60
B spin m $W/tex/front-m.png $W/spin-m 600 28 26
B open m $W/tex/front-m.png $W/open-m 760 40 40
echo done
