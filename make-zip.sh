#!/usr/bin/env bash
# 重新打包网页源文件为 webpage-template.zip
# 用法：./make-zip.sh
set -euo pipefail

cd "$(dirname "$0")"

files=(index.html styles.css app.js)
rm -f webpage-template.zip
zip -q webpage-template.zip "${files[@]}"

echo "已生成 webpage-template.zip（$(wc -c < webpage-template.zip) 字节）"
unzip -l webpage-template.zip | tail -n +4 | head -n 4
