# quorralyne.com

Static port of the original Wix site (captured 2026-11-30). Plain HTML and CSS, no build step.

- Pages: `index.html`, `bio/`, `presentations/`, `appearances/`, `experience/`, `articles/`, `media/`
- Styles: `assets/style.css` · Photos: `assets/img/` · Fonts: `assets/fonts/` (Jost, Open Sans, both SIL OFL)
- `data/*.json`: the same content as structured data, for the rebuild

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

## Differences from the Wix version
- Brandon Grotesque (licensed through Wix) is replaced by Jost.
- Wix stock photos (8 on Presentations, 2 on Articles) are replaced by free lookalikes in `assets/img/talk-*.jpg` and `article-*.jpg`:
  - Unsplash License: talk-1 Aleksandr Zaitsev, talk-3 Štefan Štefančík, talk-4 Aristo Rinjuang, talk-5 Christina @ wocintechchat.com,
    talk-7 Vitaly Gariev, talk-8 Thai Nguyen, article-1 Marc Mintel.
  - Burst (Shopify) licence, terms not yet confirmed: talk-2 Angelique Downing, talk-9 Matthew Henry, article-2 rawpixel.
- The contact form opens the visitor's mail app instead of posting to Wix.
