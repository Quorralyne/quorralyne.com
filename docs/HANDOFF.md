# Handoff: quorralyne.com

Written on 31 December 2026 for the session that continues this work. It records where the site stands, what was decided, and what comes next.

## Update, 1 January 2027

The redesign is built on the branch `claude/eloquent-feynman-umpfgq` and is waiting for Heather's approval. Until it is merged, `main` still serves the old site described below. See `README.md` for how the new site is built. Heather chose inlaid stone, small type, separate pages and no photos.

## Where things stand

- The site is live at https://www.quorralyne.com. GitHub Pages serves it from the `main` branch of this repo, at the root folder. HTTPS is enforced, and the apex domain redirects to `www`.
- The Wix plan is cancelled and ends on 20 January 2027. Nothing on the site depends on Wix any more.
- DNS is at Porkbun. The `A` records and the `www` CNAME point at GitHub Pages. The `MX` and SPF records belong to Porkbun's email forwarding. Do not change DNS as part of the redesign.
- The `CNAME` and `.nojekyll` files are needed by GitHub Pages. Keep them on `main`.
- This repository is public.

## What the current site is

It is a close port of a Wix site that Heather built in 2017. It is plain HTML and CSS with no build step.

- Pages: Home, Bio, Presentations (9 talks), Appearances (53 events from 2017 to 2019), Experience (8 roles), Articles (2) and Media (7).
- `data/*.json` holds the same content as structured data: `appearances.json`, `presentations.json`, `experience.json`, `media.json` and `articles.json`. The pages were generated once from the Wix capture. Nothing rebuilds them from the data files yet.
- Every word and outbound link on the Wix pages was checked against the port by script when it was made.
- The content stops in January 2020, and the Experience page still shows an old role as current. The redesign needs Heather's input on what she does now.

### Design values of the port

- Colors: ink `#393f44`, mist `#e5f0f1`, paper `#f6f6f6` and white. Media text is grey `#6d7377`.
- Type: Jost at weight 300 for text and Open Sans for the navigation, both self-hosted under the SIL Open Font License. The scale is 72, 48, 40, 32, 24 and 20px.
- The contact form opens the visitor's mail app, because a static site has no backend.

These values describe the old design. The redesign does not have to keep any of them.

## What comes next

The brief is in `docs/REDESIGN-BRIEF.md`. In short: research, then at least three ambitious design directions shown to Heather as screenshots, then she chooses. After that come the appearances update, pages built from data, and an automatic refresh.

`docs/additional-events.md` lists her confirmed speaking events from late 2025 onward.

## Decisions and preferences to keep

- Never push to `main` without Heather's say-so. Work on the `redesign` branch.
- Do not show her city anywhere. "USA" is the most specific location allowed.
- She wants fewer words: more show than tell, with some tell.
- Use no em dashes and no emoji in site copy.
- Ask before adding any paid service.
- Her public Sessionize profile was updated on 31 December 2026 with a new bio, tagline and topics, so it is a good source for current bio text. Its events list is incomplete for 2026.
- She also owns heatherdown.ing, which is not pointed anywhere yet. Which domain becomes primary is undecided.
