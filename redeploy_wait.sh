#!/bin/bash
cd "C:\Users\Ахмад\Documents\kimi\tasks\2026-12-10\17-40-39-ed3a7392"
for i in $(seq 1 20); do
  code=$(curl -s -o /dev/null -w "%{http_code}" --connect-timeout 8 --max-time 15 https://api.vercel.com)
  echo "$(date +%H:%M:%S) api.vercel.com -> $code"
  if [ "$code" != "000" ]; then
    echo "Связь восстановилась, деплою..."
    npx vercel --prod --yes 2>&1 | tail -5
    exit 0
  fi
  sleep 45
done
echo "Связь не восстановилась за 15 минут"
exit 1
