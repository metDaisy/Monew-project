#!/bin/bash

REPORT_FILE="load_test_summary.txt"

for script in ./load-test/scripts/main/api/*.ts; do

  filename=$(basename -- "$script")

  echo "🔄 백엔드 서버 재시작 중... (격리)"
  docker-compose down
  docker-compose up -d
  sleep 15

  echo "🎯 테스트 시작: $filename"

  docker run --rm -v "$(pwd)/load-test:/app" -w /app monew-k6 "scripts/main/api/$filename" --no-color | tee -a $REPORT_FILE

done
