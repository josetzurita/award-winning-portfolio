#!/bin/sh
# Usage: extract-frames.sh film.mp4 public/frames
# Writes a desktop set (d/, 1920 wide) and a phone set (m/, 960 wide) as numbered WebP files.
set -eu
[ $# -eq 2 ] || { echo "usage: $0 <video> <out-dir>" >&2; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg is required" >&2; exit 1; }
mkdir -p "$2/d" "$2/m"
# Some ffmpeg builds have no WebP encoder; then go through PNG and use cwebp.
encode() { # <input> <width> <quality> <folder>
  if ffmpeg -v error -encoders | grep -q libwebp; then
    ffmpeg -v error -y -i "$1" -vf "scale=$2:-2" -c:v libwebp -quality "$3" "$4/%04d.webp"
  else
    command -v cwebp >/dev/null || { echo "Install cwebp (brew install webp / apt install webp)" >&2; exit 1; }
    ffmpeg -v error -y -i "$1" -vf "scale=$2:-2" "$4/%04d.png"
    for f in "$4"/*.png; do cwebp -quiet -q "$3" "$f" -o "${f%.png}.webp"; rm "$f"; done
  fi
}
encode "$1" 1920 72 "$2/d"
encode "$1" 960 66 "$2/m"
echo "$(ls "$2/d" | wc -l | tr -d ' ') frames. Set COUNT in ScrollFilm.tsx to this number."
du -sh "$2/d" "$2/m"
