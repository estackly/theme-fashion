#!/usr/bin/env bash
# Builds theme/assets/theme.css and fashion.zip (what you upload in
# Settings → Developers → Themes). Partners: `npm install && npm run build`.
# On the Estackly server this reuses admin-ui's Tailwind install.
set -euo pipefail
cd "$(dirname "$0")"
TW=../../admin-ui/node_modules
NODE_PATH=$TW "$TW/.bin/tailwindcss" -c tailwind.config.js -i src/theme.css -o theme/assets/theme.css --minify
rm -f fashion.zip
(cd theme && zip -qr ../fashion.zip .)
ls -l theme/assets/theme.css fashion.zip
