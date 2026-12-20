#!/bin/sh
# Tăng số phiên bản ở cả 3 nơi để ứng dụng trên điện thoại tự cập nhật.
set -e
cd "$(dirname "$0")"
v=$(sed -n 's/.*"v":"\([0-9]*\)".*/\1/p' version.json); n=$((v+1))
printf '{"v":"%s"}\n' "$n" > version.json
sed -i "s/const APP_VER='[0-9]*'/const APP_VER='$n'/" index.html
sed -i "s/const C='sotay-v[0-9]*'/const C='sotay-v$n'/" sw.js
echo "Phiên bản mới: $n"
