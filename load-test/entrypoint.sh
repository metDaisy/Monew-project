#!/bin/bash
set -e

INPUT_FILE=$1
OUTPUT_FILE="/tmp/bundle.js"

if [[ "$INPUT_FILE" == *.ts ]]; then
    echo "📦 [esbuild] TypeScript 파일을 JavaScript로 변환 중... ($INPUT_FILE)"

    esbuild "$INPUT_FILE" \
      --bundle \
      --outfile="$OUTPUT_FILE" \
      --target=es2015 \
      --format=esm \
      --external:k6 \
      --external:k6/* \
      --external:https://*

    echo "🚀 [k6] 변환된 파일로 테스트를 시작합니다!"
    exec k6 run "$OUTPUT_FILE" "${@:2}"
else
    echo "🚀 [k6] 일반 테스트를 시작합니다 ($INPUT_FILE)"
    exec k6 run "$@"
fi
