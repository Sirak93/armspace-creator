# armspace-creator — Decisions

Agreed on 2026-12-25. Build steps are in [tasks.md](tasks.md).

## 1. What it is

- A personal page at `creator.armspace.am`: who builds armspace, why, and what.
- Not a CV. It is for visitors of `armspace.am` and for people coming from LinkedIn, where
  it may be added as a personal website next to one of the products.
- LinkedIn visitors can be recruiters, so projects are presented as solo-built personal
  products.

## 2. Relation to `sirak-cv`

A separate repo that starts as a copy of the `sirak-cv` style. `sirak-cv` stays unchanged:
it has its own rules for HR screening and stays off the armspace domains.

| Keep | Remove | Add |
|---|---|---|
| terminal look, themes, boot intro | PDF files and the `[pdf]` link | own story, why armspace exists |
| interactive shell | phone number | all public projects |
| 3 languages | work history | what is coming next |
| static page per language | `sudo hire sirak` | `sudo play tarbar` opens the game |

- Spendgrid and Serverpanel are not listed (owner only).

## 3. Technology and languages

- Plain HTML/CSS/JS with the build script from `sirak-cv`. No frameworks, no npm packages.
- Armenian, Russian and English for every text; shell commands stay in English.
- Armenian texts follow [ARMENIAN_RULES.md](../ARMENIAN_RULES.md).
- Repo: `github.com/Sirak93/armspace-creator`, branch `main`.

## 4. Hosting

- Cloudflare Pages project `armspace-creator`, domain `creator.armspace.am`, deployed by
  hand from the Mac with `deploy-frontend.sh`.
- The `*.pages.dev` address redirects to the real site.

## Open

- Default language at `/` (`sirak-cv` uses English).
- The story text and the "coming next" list: from the user.
- Contact: which email or Telegram to show.
- Google Analytics: wanted here too or not.
