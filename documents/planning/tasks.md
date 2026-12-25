# armspace-creator — Tasks

Build steps for [decisions.md](decisions.md). Only the link from
`armspace.am` in Step 3 waits for the main page of `armspace`.
The open points in `decisions.md` are asked before the step that needs them.

## Where we are

Step 1 is done. Step 2 waits for the "coming next" list from the user; that section
shows an empty state until then. Not deployed yet.

## Step 1 — Copy and trim

- [x] Copy the page, styles, scripts, fonts and build from `../sirak-cv`.
- [x] Remove the PDF parts, phone, work history and `sudo hire sirak`.
- [x] Change names, addresses and storage keys from `cv` to this project.
- [x] Commands in `CLAUDE.md` and `README.md`.

## Step 2 — Content

- [x] Intro, projects and contact, in hy, ru and en.
- [x] Story, in hy, ru and en.
- [ ] What is coming next (`next` in `js/data/`). Armenian first: the user reviews it, then ru
  and en are written to match.
- [x] `sudo play tarbar` opens TarBar.
- [x] Titles, descriptions, structured data and link preview images.

## Step 3 — Launch

- [x] `deploy-frontend.sh`, `.env.example`.
- [ ] Pages project, domain, `pages.dev` redirect.
- [ ] Link from the About section of `armspace.am`.
- [ ] Update `infrastructure.md` and `deploy.md` in `../homeserver`.
- [ ] User: add the page to LinkedIn.
