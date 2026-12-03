#!/usr/bin/env bash
# Builds the personal static web app (no backend, Vietnamese by default) into frontend/dist,
# ready for `firebase deploy --only hosting`. See docs/FIREBASE_PERSONAL_VI.md.
set -euo pipefail
cd "$(dirname "$0")/.."
(cd frontend && npm ci --ignore-scripts --no-audit --no-fund && VITE_PERSONAL=1 npm run build)
node scripts/catalogue/stage-media.mjs frontend/dist
echo "Xong. Chạy: firebase deploy --only hosting"
