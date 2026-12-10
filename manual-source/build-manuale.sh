#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p docs-en/stili docs-en/immagini
cp docs/stili/moods.css docs-en/stili/moods.css
cp docs/stili/iframe-worker.js docs/stili/iframe-worker-LICENSE.txt docs-en/stili/
cp docs/immagini/engine.jpg docs-en/immagini/engine.jpg
mkdocs build --strict -f mkdocs.yml
mkdocs build --strict -f mkdocs.en.yml
# Keep the same favicon URL in both generated guides, with MOODS artwork.
cp docs/immagini/moods-favicon.png site/assets/images/favicon.png
cp docs/immagini/moods-favicon.png site-en/assets/images/favicon.png
ditto site-en site/en
