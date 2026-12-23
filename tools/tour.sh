#!/bin/zsh
# tour.sh <url> <out.jpg> <width> <height> <columns> <tile width> [reduce|-] stop stop ...   Photographs many scroll stops, three browsers at once.
url=$1 out=$2 w=$3 h=$4 col=$5 tw=$6 red=$7; shift 7; cd ${0:a:h}/..; d=$(mktemp -d); typeset -A J; i=0
for s in "$@"; do k=$((i % 3)); r=""; [[ $red == reduce ]] && r=reduce; J[$k]+="${J[$k]:+ -- }$url $d/$(printf %02d $i).png $w $h $s $r"; i=$((i+1)); done
for k in 0 1 2; do [[ -n ${J[$k]} ]] && node tools/shot.mjs ${=J[$k]} & done | grep -E "OVER|EXC|CONS" ; wait
ffmpeg -v error -y -pattern_type glob -i "$d/*.png" -vf "scale=$tw:-1,tile=${col}x$(( (i + col - 1) / col )):padding=8" -frames:v 1 $out; rm -r $d
