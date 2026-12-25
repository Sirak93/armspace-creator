# armspace-creator

The page about the person behind armspace, at https://creator.armspace.am. Terminal style,
plain HTML/CSS/JS, hosted on Cloudflare Pages. Languages: Armenian, Russian, English.

Status: built, not deployed yet.

## Build and preview

    node scripts/build.mjs                         # checks the data, writes dist/
    python3 -m http.server 8000 --directory dist   # then open http://localhost:8000
    node scripts/og.mjs                            # redraws the 3 link preview images (needs local Chrome)

One full page per language: `/` = hy, `/ru/`, `/en/`.

## Content

- `js/data/{hy,ru,en}.js`: all texts, the same structure in each. `story` and `next` show an
  empty state while their lists are empty.
- `js/config.js`: settings that don't depend on the language (address, sections, contacts, themes).

## Deploy

1. Once: copy `.env.example` to `.env` and fill in the Cloudflare API token (permission:
   Cloudflare Pages, Edit) and the account ID.
2. Commit everything on `main`, then run `./deploy-frontend.sh`.

## Fonts

`Creator Mono` in `css/styles.css` joins two subset fonts: JetBrains Mono (Latin, Cyrillic) and
DejaVu Sans Mono (Armenian). The commands to rebuild them are in the README of `sirak-cv`.

## Documents

- [Decisions](documents/planning/decisions.md)
- [Tasks](documents/planning/tasks.md)
- [Armenian writing rules](documents/ARMENIAN_RULES.md)
