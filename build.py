#!/usr/bin/env python3
"""Builds every page of quorralyne.com from data/*.json. Needs only Python 3.

    python3 build.py                  write the site in place
    python3 build.py --preview DIR    write one self-contained page to DIR, for a phone preview
"""
import html, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = "https://www.quorralyne.com"
MONTHS = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
esc = html.escape


def load(name):
    with open(f"{ROOT}/data/{name}.json", encoding="utf-8") as f:
        return json.load(f)


me, projects, media, articles, abstracts = map(load, ["profile", "projects", "media", "articles", "presentations"])
events = [dict(e, year=int(g["year"])) for g in load("appearances") for e in g["events"]]
newest = max(e["year"] for e in events)
recent_from = newest - 1


def places(title, limit=4):
    given = [e for e in events if title in e["talks"]]
    out = [f'<span class="next">Next: {esc(e["name"])} {e["year"]}</span>' if e.get("upcoming")
           else f'{esc(e["name"])} {e["year"]}' for e in given[:limit]]
    if len(given) > limit:
        out.append(f"and {len(given) - limit} more")
    return ", ".join(out)


def link(url, text):
    return f'<a class="u" href="{esc(url)}">{esc(text)}</a>'


ABSTRACT = {p["title"]: p["abstract_html"] for p in abstracts}


def talk(title):
    if title not in ABSTRACT:
        return f"<li><h3>{esc(title)}</h3><p>{places(title)}</p></li>\n"
    return (f'<li><details><summary><h3><span class="u">{esc(title)}</span></h3><p>{places(title)}</p></summary>'
            f'<div class="abs">{ABSTRACT[title]}</div></details></li>\n')


# One entry per idea, newest first
recent = list(dict.fromkeys(t for e in events if e["year"] >= recent_from for t in e["talks"]))
earlier = [t for t in ABSTRACT if t not in recent]
coming = [e for e in events if e.get("upcoming")]
blades = [{"n": e["name"], "y": e["year"], "m": e["month"], "p": e["details"][0], "t": (e["talks"] or [""])[0]} for e in events]
blades_json = json.dumps(blades, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")

next_up = "" if not coming else '<section><h2>Next</h2><ul class="l">\n' + "".join(
    f'<li><h3>{esc(e["name"])} {e["year"]}</h3><p>{esc(", ".join(e["talks"]))}</p></li>\n' for e in coming) + "</ul></section>"

home = f'''<p class="say">{esc(me["intro"])}</p>
<dl><dt>Currently</dt><dd>{esc(me["currently"])}</dd><dt>Previously</dt><dd>{esc(", ".join(me["previously"]))}</dd></dl></header>
<div class="band" aria-hidden="true"><svg id="grass"></svg><div id="now"><p class="s"></p><p></p></div></div>
<main id="main">{next_up}</main>'''
home_script = f'<script>const EVENTS={blades_json}</script><script src="/assets/timeline.js"></script>'


def year_section(y):
    rows = "".join(
        f'<li><span>{esc(e["name"])}{"".join(f"<small>{esc(t)}</small>" for t in e["talks"])}</span>'
        f'<span>{esc(e["details"][0])}<small>{"Next" if e.get("upcoming") else MONTHS[e["month"]]}</small></span></li>\n'
        for e in events if e["year"] == y)
    return f'<section><h2>{y}</h2><ol class="ix">\n{rows}</ol></section>\n'


countries = {e["details"][0].split(", ")[-1] for e in events} - {"", "Online", "Antarctica"}
past = sum(not e.get("upcoming") for e in events)
appearances = (f'<p class="say">{past} events in {len(countries)} countries.</p></header>\n<main id="main">\n'
               + "".join(year_section(y) for y in sorted({e["year"] for e in events}, reverse=True)) + "</main>")

talks_page = f'''<p class="say">What I have been talking about. Open an underlined one to read what it covers.</p></header>
<main id="main"><section><h2>Recent</h2><ul class="l">
{"".join(map(talk, recent))}</ul></section>
<section id="earlier"><h2>Earlier</h2><div><ul class="l">
{"".join(map(talk, earlier))}</ul><p class="more"><a class="u" href="/appearances/">Every event since {min(e["year"] for e in events)}</a></p></div></section></main>'''

made_page = f'''<p class="say">Things I built to learn something, or because they were fun.</p></header>
<main id="main"><section><h2>Projects</h2><ul class="l">
{"".join(f'<li><h3>{link(p["url"], p["title"])}</h3><p>{esc(p["about"])} {p["year"]}</p></li>' for p in projects)}</ul></section></main>'''


def episode(m):  # every interview is with her, so her name need not repeat
    text = re.sub(r" with Heather Downing$|Heather Downing, ", "", m["description"]).rstrip(".")
    return f'{esc(text)}, {re.search("[0-9]{4}", m["kind"])[0]}'


heard = "".join(f'<li><h3>{link(m["url"], m["outlet"])}</h3><p>{episode(m)}</p></li>\n' for m in media)
wrote = "".join(f'<li><h3>{link(a["href"], a["title"])}</h3></li>\n' for a in articles)
media_page = f'''<p class="say">Conversations about voice, mobile, leadership and confidence.</p></header>
<main id="main"><section><h2>Interviews</h2><ul class="l">
{heard}</ul></section>
<section id="writing"><h2>Writing</h2><ul class="l">
{wrote}</ul></section></main>'''

# Clockwise from the top of the compass
NAV = [("Talks", "/talks/"), ("Made", "/made/"), ("Contact", "#hello"), ("Media", "/media/")]


def compass():
    """Brass star inlaid in slate. The needle is turned by style.css."""
    def points(n, turn, long, short, light, dark):
        out = ""
        for i in range(n):
            a = 360 / n * i + turn
            out += (f'<g transform="rotate({a:g} 112 112)"><path fill="{light}" d="M112 {112 - long}L{112 - short} {112 - short}L112 112Z"/>'
                    f'<path fill="{dark}" d="M112 {112 - long}L{112 + short} {112 - short}L112 112Z"/></g>')
        return out
    ticks = "".join(f'<path d="M112 9v{6 if i % 3 else 10}" transform="rotate({i * 15} 112 112)"/>' for i in range(24) if i % 6)
    return ('<svg viewBox="0 0 224 224" aria-hidden="true"><defs><pattern id="brass" width="96" height="96" patternUnits="userSpaceOnUse">'
            '<rect width="96" height="96" fill="#c9b06a"/><image href="/assets/brush.webp" width="96" height="96" style="mix-blend-mode:soft-light"/></pattern></defs>'
            f'<g stroke="#b8a263" stroke-width="1.2">{ticks}</g><circle cx="112" cy="112" r="36" fill="none" stroke="#b8a263" stroke-width="1.5"/>'
            f'<g stroke="#26262b" stroke-width=".6">{points(4, 45, 38, 9, "#e4e0d7", "#98a8b6")}{points(4, 0, 48, 10, "url(#brass)", "#86713a")}'
            '<g class="needle"><path fill="#a8503d" d="M112 54L118 112H106Z"/><path fill="#f4f0e6" d="M112 150L118 112H106Z"/><circle cx="112" cy="112" r="4.5" fill="#c9b06a"/></g></g></svg>')
PAGES = {  # path: (title, description, body, script)
    "": (me["name"], me["tagline"] + ".", home, home_script),
    "appearances/": ("Every event", f"Every conference and meetup {me['name']} has spoken at.", appearances, ""),
    "talks/": ("Talks", f"Conference talks by {me['name']} on AI agents, memory, MCP, voice and people.", talks_page, ""),
    "made/": ("Made", f"Small projects by {me['name']}.", made_page, ""),
    "media/": ("Media", f"Interviews with {me['name']}, and articles.", media_page, ""),
    "404.html": ("Page not found", "", f'<p class="say">That page is not here. {link("/", "Go to the home page")}</p></header>\n<main id="main"></main>', ""),
}
# Old addresses keep working
MOVED = {"bio/": "/", "experience/": "/", "articles/": "/media/#writing", "presentations/": "/talks/"}


def header(path):
    top = "h1" if path == "" else "p"
    nav = "".join(f'<a href="{h}"{" aria-current=page" if h == "/" + path else ""}>{t}</a>' for t, h in NAV)
    name = esc(me["name"]) if path == "" else f'<a href="/">{esc(me["name"])}</a>'
    sub = f'<p>{esc(me["tagline"])}</p>' if path == "" else f'<h1>{esc(PAGES[path][0])}</h1>'
    return f'<header class="hero"><div class="top"><div><{top} class="name">{name}</{top}>{sub}</div></div><nav aria-label="Main">{compass()}{nav}</nav>\n'


FOOTER = (f'<footer id="hello"><p>Staying curious. <a class="u" href="mailto:{me["email"]}">Say hello</a></p><ul>'
          + "".join(f"<li>{link(u, t)}</li>" for t, u in me["links"]) + "</ul></footer>")


def page(path):
    title, desc, body, script = PAGES[path]
    full = title if path == "" else f"{title} | {me['name']}"
    meta = '<meta name="robots" content="noindex">' if path == "404.html" else (
        f'<meta name="description" content="{esc(desc)}">\n<link rel="canonical" href="{SITE}/{path}">\n'
        f'<meta property="og:title" content="{esc(full)}"><meta property="og:description" content="{esc(desc)}">'
        f'<meta property="og:url" content="{SITE}/{path}"><meta property="og:type" content="website">'
        f'<meta property="og:image" content="{SITE}/assets/share.jpg"><meta name="twitter:card" content="summary_large_image">')
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(full)}</title>
{meta}
<link rel="icon" href="/assets/star.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/hedvig-sans.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/hedvig-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css"></head><body>
<a class="skip" href="#main">Skip to content</a>
{header(path)}{body}
{FOOTER}
{script}</body></html>
'''


def moved(to):
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Moved | {esc(me["name"])}</title>
<meta http-equiv="refresh" content="0;url={to}"><link rel="canonical" href="{SITE}{to}"></head><body><p>This page has moved. <a href="{to}">Go there</a></p></body></html>
'''


def write(path, text):
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)


def preview(out):
    """All pages in one file. A small script shows one at a time, because a preview has no folders."""
    names = {"": "home", "talks/": "talks", "made/": "made", "media/": "media", "appearances/": "events"}
    shutil.copytree(f"{ROOT}/assets", f"{out}/assets", ignore=shutil.ignore_patterns("img", "jost*", "open-sans*", "share.jpg"), dirs_exist_ok=True)
    parts = []
    for path, name in names.items():
        part = header(path) + PAGES[path][2]
        part = part.replace('id="main"', "").replace('id="brass"', f'id="brass-{name}"').replace('#brass)', f'#brass-{name})').replace('href="/assets/', 'href="assets/').replace('href="/#', 'href="#').replace('href="/"', 'href="#home"')
        for p, n in names.items():
            part = part.replace(f'href="/{p}"', f'href="#{n}"') if p else part
        parts.append(f'<div class="page" data-page="{name}"{"" if name == "home" else " hidden"}>{part}</div>')
    script = '''<script>
{const show=()=>{const h=location.hash.slice(1)||'home',t=document.getElementById(h),n=document.querySelector(`[data-page="${h}"]`)?h:h==='hello'?null:t?.closest('.page')?.dataset.page||'home';
if(n){document.querySelectorAll('.page').forEach(p=>p.hidden=p.dataset.page!==n);if(n==='home')dispatchEvent(new Event('resize'))}
t?t.scrollIntoView():scrollTo({top:0,behavior:'instant'})};addEventListener('hashchange',show);if(location.hash)show()}
</script>'''
    write(f"{out}/index.html", f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Heather Downing site preview</title>
<meta name="claude:search" content="A preview of a personal website for a developer advocate and speaker. Pale marble page with a slate band where ten years of talks stand as blades of brass and stone. Includes talks, projects, every event and media pages.">
<link rel="stylesheet" href="assets/style.css"></head><body>
{"".join(parts)}
{FOOTER}
{home_script.replace("/assets/", "assets/")}{script}</body></html>
''')


if __name__ == "__main__":
    if sys.argv[1:2] == ["--preview"]:
        preview(sys.argv[2])
    else:
        for path in PAGES:
            write(f"{ROOT}/{path if path.endswith('.html') else path + 'index.html'}", page(path))
        for path, to in MOVED.items():
            write(f"{ROOT}/{path}index.html", moved(to))
    print("built", len(PAGES), "pages from", len(events), "events")
