# armspace-creator — Decisions

Agreed on 2026-12-25. Build steps are in [tasks.md](tasks.md).

## 1. What it is

- A personal page at `creator.armspace.am`: who builds armspace, why, and what.
- Not a CV. It is for visitors of `armspace.am` and for people coming from LinkedIn, where
  it may be added as a personal website next to one of the products.
- LinkedIn visitors can be recruiters, so projects are presented as solo-built personal
  products.
- The voice is a creator's, not a developer's: "Creator of armspace". No technology lists, no
  years of experience, no skills. Projects say in simple words what they are and who they
  are for.

## 2. Relation to `sirak-cv`

A separate repo that starts as a copy of the `sirak-cv` style. `sirak-cv` stays unchanged:
it has its own rules for HR screening and stays off the armspace domains.

| Keep | Remove | Add |
|---|---|---|
| terminal look, themes, boot intro | PDF files and the `[pdf]` link | own story, why armspace exists |
| interactive shell | phone number | all public projects |
| 3 languages | work history | what is coming next |
| static page per language | `sudo hire sirak` | `sudo` commands open the projects |

- Spendgrid and Serverpanel are not listed (owner only).
- Contacts: email, Telegram and LinkedIn, the same as in `sirak-cv`. No GitHub link.

### Page sections

| Command | Section | Content |
|---|---|---|
| `whoami` | About me | name, "Creator of armspace", contacts, short intro |
| `cat story.md` | Story | why armspace exists |
| `ls -l projects/` | Projects | Armspace, Armlytic, TarBar, Armstock |
| `cat next.md` | Coming next | free online tools, new games, new apps (not named yet) |
| `neofetch` | armspace in short | creator, city, apps, games, languages |

The word "armspace" in the intro links to `https://armspace.am`. Armspace is also the first
project, with its own logo. Both sites launch together, so the links work from the first day.

`sudo` commands in the shell, suggested as highlighted buttons. Each opens a new tab, or the
same tab if the browser blocks it:

| Command | Opens |
|---|---|
| `sudo play tarbar` | `tarbar.armspace.am` |
| `sudo use armlytic` | `app.armlytic.am/signup` |
| `sudo review armlytic` | `armlytic.am` |
| `sudo visit armspace` | `armspace.am` |

The interactive shell comes last. Education, languages and skills from `sirak-cv` are removed.

## 3. Technology and languages

- Plain HTML/CSS/JS with the build script from `sirak-cv`. No frameworks, no npm packages.
- Armenian, Russian and English for every text; shell commands stay in English.
- Armenian is the default at `/`; the others are at `/ru/` and `/en/`. Only the
  address decides, as in `armlytic-public`: `/` always opens in Armenian, with no switch by
  browser language or by an earlier choice. On LinkedIn, share the `/en/` link.
- Armenian texts follow [ARMENIAN_RULES.md](../ARMENIAN_RULES.md).
- Repo: `github.com/Sirak93/armspace-creator`, branch `main`.

## 4. Hosting

- Cloudflare Pages project `armspace-creator`, domain `creator.armspace.am`, deployed by
  hand from the Mac with `deploy-frontend.sh`.
- The `*.pages.dev` address redirects to the real site.

## 5. Analytics

- No Google Analytics here, so no cookies and no cookie notice.
- Links to Armlytic carry UTM tags (`UTM` in `js/config.js`), so its own analytics shows the
  visits from this page.
