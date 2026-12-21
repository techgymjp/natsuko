#!/bin/sh
# 翻訳がまだない(または検査に通らない)ファイルを並べる。使い方: sh tools/l10n-missing.sh <lang>
cd "$(dirname "$0")/.."
for f in ui daily daily-a daily-b chile hudson shackleton cuba apollo midway okehazama kurofune edo armada delaware london britain berlin gemini8 tmi tylenol amundsen qf32 thaicave; do
  if [ ! -f "js/l10n/$1/$f.js" ] || ! node tools/check-l10n.js "$1" "$f.js" >/dev/null 2>&1; then echo "$f.js"; fi
done
