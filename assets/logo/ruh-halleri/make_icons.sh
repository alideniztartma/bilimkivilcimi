#!/bin/bash
# Ruh hâli simgelerini Android kaynaklarına çevirir. $1 = png klasörü, $2 = repo/android/res
set -e
O=$1; R=$2
declare -A NAME=([mutlu]=mutlu [merakli]=merakli [uykulu]=uykulu [uzgun]=uzgun [agliyor]=agliyor [bayildi]=dead)
mkdir -p "$R/mipmap-anydpi-v26" "$R/drawable-nodpi"
for m in mutlu merakli uykulu uzgun agliyor bayildi; do
  n=${NAME[$m]}
  convert "$O/anka-$m-1024.png" -resize 432x432 -strip "$R/drawable-nodpi/ic_${n}_fg.png"
  for d in "mdpi 48" "hdpi 72" "xhdpi 96" "xxhdpi 144" "xxxhdpi 192"; do
    set -- $d; mkdir -p "$R/mipmap-$1"; r=$(($2/6)); h=$(($2/2)); e=$(($2-1))
    convert "$O/anka-$m-1024.png" -resize ${2}x${2} \( -size ${2}x${2} xc:none -fill white -draw "roundrectangle 0,0,$e,$e,$r,$r" \) -compose DstIn -composite -strip "$R/mipmap-$1/ic_launcher_${n}.png"
    convert "$O/anka-$m-1024.png" -resize ${2}x${2} \( -size ${2}x${2} xc:none -fill white -draw "circle $h,$h $h,0" \) -compose DstIn -composite -strip "$R/mipmap-$1/ic_launcher_${n}_round.png"
  done
  for suf in "" "_round"; do
    printf '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/ic_%s_bg" />\n    <foreground android:drawable="@drawable/ic_%s_fg" />\n</adaptive-icon>\n' $n $n > "$R/mipmap-anydpi-v26/ic_launcher_${n}${suf}.xml"
  done
done
# Ana simge: capacitor-assets ön katmanı fazladan küçültüyor; kendi uyarlanabilir simgemizle üzerine yazılır
for suf in "" "_round"; do cp "$R/mipmap-anydpi-v26/ic_launcher_mutlu${suf}.xml" "$R/mipmap-anydpi-v26/ic_launcher${suf}.xml"; done
for d in mdpi hdpi xhdpi xxhdpi xxxhdpi; do cp "$R/mipmap-$d/ic_launcher_mutlu.png" "$R/mipmap-$d/ic_launcher.png"; cp "$R/mipmap-$d/ic_launcher_mutlu_round.png" "$R/mipmap-$d/ic_launcher_round.png"; done
