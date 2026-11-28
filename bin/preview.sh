#!/usr/bin/env bash
# Fast local preview: development build (no minify, no image resizing) served at http://localhost:4000
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf .preview_site
docker run --rm -v "$PWD":/srv/jekyll -w /srv/jekyll -e JEKYLL_ENV=development amirpourmand/al-folio:v0.14.4 \
  bash -lc 'bundle exec jekyll build --config _config.yml,_config.preview.yml -d .preview_site 2>&1 | grep -vi deprecat | tail -2'
[ "${1:-}" = "--build-only" ] && exit 0
cd .preview_site && exec python3 -m http.server "${PORT:-4000}"
