#!/bin/zsh
# render-stacks.sh <work dir with tex/front.png and gothic.ttf>
W=$1; cd ${0:a:h}/..; B() { /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/stacks.py -- "$@" 2>&1 | grep -iE "error|traceback"; }
B d $W/tex/front.png $W/gothic.ttf $W/stacks 1280 24 44
B m $W/tex/front.png $W/gothic.ttf $W/stacks-m 760 24 30
echo done
