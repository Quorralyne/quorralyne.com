# quorralyne.com

Heather Downing's site. Plain HTML, CSS and a little JavaScript, built from data files by one Python script with no packages to install.

## Change something
1. Edit a file in `data/`: `profile.json` (intro, currently, previously, links), `appearances.json` (events), `presentations.json` (talk descriptions), `projects.json`, `media.json` or `articles.json`.
2. Run `python3 build.py`. It rewrites every page. Do not edit the HTML by hand.
3. Commit the data and the pages together.

An event needs `name`, `details` (place, then date), `talks`, `month` (0 if not known) and `source` (`sessionize` or `manual`). Leave the place empty if it is not known: the page shows TBD for a missing place or month. Add `"upcoming": true` until it has happened, then remove it.

- Pages: home, `about/`, `talks/`, `made/`, `media/`, `contact/`, `agents/`, `appearances/` and `404.html`. `bio/`, `experience/`, `presentations/` and `articles/` forward to their replacements.
- For AI agents: `agents/` and `llms.txt`, both written by `build.py` from the same words.
- The name on the home page is a button: hold it and grass grows behind it, and a gust crosses the timeline. The blades are drawn by `sprout()` in `build.py`.
- `llms.txt` is the same site for AI agents. Never edit it by hand: `build.py` writes it from the same data, and the build stops if a fact on the site is missing from it. When you add a new kind of content, add it to `llms_txt()` too.
- The questions and answers on About are in `data/about.json`. `{past}`, `{countries}` and `{first}` are filled in from the events.
- Voice: write in Heather's first person. Use whole sentences, contractions and plain words, and say why. Avoid clipped fragments and slogans. Heather's own talk descriptions are the best sample to match.
- `data/start.json` is the short list on Home. `data/videos.json` is the recorded talks on Media.
- To add to Made, edit `data/projects.json` or `data/experiments.json`. A project can leave out `url`.
- Look: `assets/style.css`. The compass menu is drawn by `build.py`. The grass timeline is `assets/timeline.js`, with its data in `assets/events.js` (written by `build.py`). The stone, brass and chalk are made with code and are not photos.
- Fonts: Hedvig Letters Serif and Sans, self-hosted, SIL Open Font License.
- There is no automatic Sessionize refresh. Sessionize offers its API to event organizers, not to speakers.

## Publish on GitHub Pages
1. Push this folder to the repo's `main` branch.
2. Repo → Settings → Pages → Source: "Deploy from a branch", `main`, `/ (root)`.
3. Custom domain is set by the `CNAME` file (`www.quorralyne.com`). Tick "Enforce HTTPS" once the certificate is issued.

## DNS (Porkbun)
| Type  | Host | Answer |
|-------|------|--------|
| CNAME | www  | quorralyne.github.io |
| A     | (root) | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |

Remove the old Wix records for the same hosts.

## Old images

`assets/img/` is from the 2017 site. The new pages do not use it. Credits for the stock photos in it:

  - Unsplash License: talk-1 Aleksandr Zaitsev, talk-3 Štefan Štefančík, talk-4 Aristo Rinjuang, talk-5 Christina @ wocintechchat.com,
    talk-7 Vitaly Gariev, talk-8 Thai Nguyen, article-1 Marc Mintel.
  - Burst (Shopify) licence, terms not yet confirmed: talk-2 Angelique Downing, talk-9 Matthew Henry, article-2 rawpixel.
- The contact form opens the visitor's mail app instead of posting to Wix.
