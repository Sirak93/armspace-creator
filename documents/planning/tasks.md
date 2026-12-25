# armspace-creator — Tasks

Build steps for [decisions.md](decisions.md). This page and
`armspace.am` launch together.

## Where we are

Steps 1 and 2 are done and reviewed by the user. Next: Step 3. Not deployed yet.

## Step 1 — Copy and trim

- [x] Copy the page, styles, scripts, fonts and build from `../sirak-cv`.
- [x] Remove the PDF parts, phone, work history and `sudo hire sirak`.
- [x] Change names, addresses and storage keys from `cv` to this project.
- [x] Commands in `CLAUDE.md` and `README.md`.

## Step 2 — Content

- [x] Intro, projects and contact, in hy, ru and en.
- [x] Story, in hy, ru and en.
- [x] What is coming next, in hy, ru and en.
- [x] `sudo play tarbar` opens TarBar.
- [x] Titles, descriptions, structured data and link preview images.

## Step 3 — Launch

In this order:

- [x] `deploy-frontend.sh`, `.env.example`.
- [ ] Link to `https://creator.armspace.am` in the About section of `armspace.am` (in the
  `armspace` project, before its deploy).
- [ ] User: `.env` from `.env.example`, with the token and ID of the Cloudflare account that has
  `armspace.am`.
- [ ] User: deploy `armspace.am` first, because this page links to it. Then run
  `./deploy-frontend.sh` here; the first run creates the Pages project.
- [ ] User: custom domain `creator.armspace.am` on the Pages project, and the project added to
  the `pages_dev_redirects` list in Cloudflare.
- [ ] Check the live page: three languages, links, `sudo` commands (also in Safari), 404 page,
  link preview in Telegram.
- [ ] Update `infrastructure.md` and `deploy.md` in `../homeserver`.
- [ ] User: add `https://creator.armspace.am/en/` to LinkedIn.
