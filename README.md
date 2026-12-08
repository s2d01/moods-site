# MOODS website (Astro source)

This checkout builds the English and Italian MOODS site, including the rendered MkDocs guide in `public/manual`. The legacy site archive is not used by the build.

## Local preview and build

1. Run `npm ci`.
2. Run `npm run dev` for preview. Early Access submissions are disabled in development.
3. For a production build with Early Access enabled, copy `.env.example` to `.env.production.local` and set `PUBLIC_EARLY_ACCESS_FORM_URL` to the approved Formspree endpoint. You can also supply it as a build environment variable. Do not commit the local environment file.
4. Run `npm run build`. The static output is in `dist/`. Without a valid Formspree endpoint the build keeps submissions disabled.

## Bilingual user guide

The editable MkDocs source is in `manual-source/` (`docs/` for Italian, `docs-en/` for English). Install the Python packages in `manual-source/requirements.txt`, then run `npm run build:manual` on macOS to regenerate both editions in `public/manual/`. Check the guide locally at `/manual/index.html` and `/manual/en/index.html` before publishing. The normal Astro build uses the generated copy already in Git and does not require Python.

Publishing is a separate step. The GitHub Pages `main` branch contains the static output; do not push this source checkout to that branch.
