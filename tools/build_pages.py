#!/usr/bin/env python3
"""Write one static page per route so every URL has its own link preview.

The site is a single React app (index.html + App.jsx + content.js). GitHub Pages
serves folder/index.html for /folder/, so each route gets a copy of index.html
with its own <title>, description, Open Graph tags and a <noscript> summary.
Link previewers (LinkedIn, Slack) and non-JS tools read those; browsers boot
the same app on every page.

It also writes sitemap.xml and robots.txt, adds a schema.org Person/WebSite
block to every page, and pre-renders each page's text into the HTML (using
headless Chrome on a local server) so crawlers that don't run JavaScript still
read the full page. The pre-rendered copy is hidden; the app replaces it on load.

Re-run after changing a project's title, sub or cover in content.js, adding a
project, or changing case study text:   python3 tools/build_pages.py
"""
import concurrent.futures
import html
import http.server
import json
import re
import subprocess
import tempfile
import threading
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ORIGIN = "https://elijahbrowne.github.io"
NAME = "Elijah Browne"
EMAIL = "elijahbrowne48@gmail.com"
LINKEDIN = "https://www.linkedin.com/in/elijahb0509/"

content = (ROOT / "content.js").read_text()
# index.html is both the template and an output, so clear the last run's pre-rendered text first
template = re.sub(r"<!--prerender:start-->.*?<!--prerender:end-->", "<!--prerender:start--><!--prerender:end-->",
                  (ROOT / "index.html").read_text(), flags=re.S)


def const_string(name):
    return re.search(rf'export const {name} = "((?:[^"\\]|\\.)*)";', content).group(1)


IMG = dict(re.findall(r'^  (\w+): "([^"]+)",$', re.search(r"export const IMG = \{(.*?)\n\};", content, re.S).group(1), re.M))
ABOUT_FIRST = re.search(r'export const ABOUT = \[\s*"((?:[^"\\]|\\.)*)"', content).group(1)

# Card order and cover image come from PROJECTS; title and sub from DETAILS.
projects = []
for slug, img, skills in re.findall(r'\{ title: "[^"]+", slug: "([^"]+)", img: IMG\.(\w+), skills: \[([^\]]*)\]', content):
    start = re.search(rf'(^  "{re.escape(slug)}": \{{$|^DETAILS\["{re.escape(slug)}"\] = \{{$)', content, re.M).end()
    block = content[start:start + 1500]
    title = re.search(r'^\s+title: "((?:[^"\\]|\\.)*)"', block, re.M).group(1)
    desc = re.search(r'^\s+desc: "((?:[^"\\]|\\.)*)"', block, re.M)  # optional hand-written description; else built from sub
    sub = None if desc else re.search(r'^\s+sub: "((?:[^"\\]|\\.)*)"', block, re.M).group(1)
    projects.append({"slug": slug, "title": title, "sub": sub, "desc": desc and desc.group(1), "img": IMG[img],
                     "skills": re.findall(r'"([^"]+)"', skills)})

e = lambda s: html.escape(s.replace('\\"', '"'), quote=True)

# Who the site is about, for search engines (schema.org). Same block on every page.
LD = json.dumps({"@context": "https://schema.org", "@graph": [
    {"@type": "WebSite", "@id": ORIGIN + "/#site", "url": ORIGIN + "/", "name": NAME, "publisher": {"@id": ORIGIN + "/#me"}},
    {"@type": "Person", "@id": ORIGIN + "/#me", "name": NAME, "url": ORIGIN + "/",
     "jobTitle": "Instructional Designer", "image": f"{ORIGIN}/{IMG['home']}", "sameAs": [LINKEDIN],
     "description": "Educator and instructional designer: scenario-based eLearning in Storyline and Rise, AI-assisted learning, and classroom-tested curriculum.",
     "knowsAbout": ["Instructional Design", "eLearning Development", "Scenario-Based Learning", "Articulate Storyline 360", "Articulate Rise 360", "AI-Assisted Learning", "Curriculum Design"]},
]}).replace("</", "<\\/")
project_links = "".join(f'<li><a href="/project-page/{p["slug"]}/">{e(p["title"])}</a></li>' for p in projects)


def page(path, title, desc, img, heading, extra="", index=True):
    url = ORIGIN + path
    meta = "\n".join([
        "",
        f"  <title>{e(title)}</title>",
        f'  <meta name="description" content="{e(desc)}" />',
        f'  <link rel="canonical" href="{url}" />' if index else '  <meta name="robots" content="noindex" />',
        '  <meta property="og:type" content="website" />',
        f'  <meta property="og:site_name" content="{NAME}" />',
        f'  <meta property="og:url" content="{url}" />',
        f'  <meta property="og:title" content="{e(title)}" />',
        f'  <meta property="og:description" content="{e(desc)}" />',
        f'  <meta property="og:image" content="{ORIGIN}/{img}" />',
        # the 400x400 headshot reads as a small square card; project covers as a large one
        f'  <meta name="twitter:card" content="{"summary" if img == IMG["home"] else "summary_large_image"}" />',
        f'  <script type="application/ld+json">{LD}</script>',
        "  ",
    ])
    noscript = (f"<noscript><h1>{e(heading)}</h1><p>{e(desc)}</p>{extra}"
                f'<p>Email <a href="mailto:{EMAIL}">{EMAIL}</a> or see <a href="{LINKEDIN}">LinkedIn</a>.</p></noscript>')
    out = re.sub(r"<!--meta:start-->.*?<!--meta:end-->", lambda m: f"<!--meta:start-->{meta}<!--meta:end-->", template, flags=re.S)
    out = re.sub(r"<!--noscript:start-->.*?<!--noscript:end-->", lambda m: f"<!--noscript:start-->{noscript}<!--noscript:end-->", out, flags=re.S)
    return out


# Titles are "Page Name · Elijah Browne", the same strings App.jsx sets, so GA4 sees one title per page.
# Each description names "instructional designer" and the skill the page shows.
home_desc = f"Portfolio of {NAME}, instructional designer: scenario-based eLearning in Storyline and Rise, AI-assisted learning, and classroom-tested curriculum."
pages = {
    "index.html": page("/", f"Instructional Designer · {NAME}", home_desc, IMG["home"], NAME,
                       f"<h2>Projects</h2><ul>{project_links}</ul>"),
    "about/index.html": page("/about/", f"About Me · {NAME}",
                             f"About {NAME}, an instructional designer and educator who designs learner-centered experiences with two-plus years of secondary teaching and a background in educational media.",
                             IMG["home"], f"About {NAME}"),
    "project-page/index.html": page("/project-page/", f"Projects · {NAME}",
                                    f"Projects by {NAME}, instructional designer: scenario-based learning, AI-assisted learning, microlearning, and gamification.",
                                    IMG["home"], "Projects", f"<ul>{project_links}</ul>"),
    "404.html": page("/", f"Not found · {NAME}", home_desc, IMG["home"], "Page not found",
                     '<p><a href="/">Go to the home page</a></p>', index=False),
}
for p in projects:
    low = lambda s: re.sub(r"[A-Za-z]+", lambda w: w.group() if w.group().isupper() else w.group().lower(), s)  # keeps AI, ADDIE
    skill = " and ".join(low(s) for s in p["skills"][:2])
    if p["desc"]:
        desc = p["desc"]
    else:
        sub = p["sub"] if p["sub"][-1] in ".?!" else p["sub"] + "."
        desc = f'{p["title"]}: {skill} by {NAME}, instructional designer. {sub}'
    pages[f'project-page/{p["slug"]}/index.html'] = page(
        f'/project-page/{p["slug"]}/', f'{p["title"]} · {NAME}', desc, p["img"], p["title"])

# Merged case studies: GitHub Pages can't redirect, so each old address gets a tiny page that forwards
# to the new page's section (and tells search engines the new page is the real one).
moved = dict(re.findall(r'^  "([a-z0-9-]+)": "([a-z0-9-]+#[a-z0-9-]+)",$',
                        re.search(r"export const MOVED = \{(.*?)\n\};", content, re.S).group(1), re.M))
by_slug = {p["slug"]: p for p in projects}
for old, target in moved.items():
    new_slug, section = target.split("#")
    p = by_slug[new_slug]
    to = f"/project-page/{new_slug}/#{section}"
    pages[f"project-page/{old}/index.html"] = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{e(p["title"])} · {NAME}</title>
  <link rel="canonical" href="{ORIGIN}/project-page/{new_slug}/" />
  <meta name="robots" content="noindex" />
  <meta property="og:url" content="{ORIGIN}/project-page/{new_slug}/" />
  <meta property="og:title" content="{e(p["title"])} · {NAME}" />
  <meta property="og:image" content="{ORIGIN}/{p["img"]}" />
  <meta http-equiv="refresh" content="0; url={to}" />
  <script>location.replace("{to}");</script>
</head>
<body>
  <p>This project moved to <a href="{to}">{e(p["title"])}</a>.</p>
</body>
</html>
"""

for rel, text in pages.items():
    f = ROOT / rel
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(text)
    print("wrote", rel)

# Sitemap: every real page (not the 404 or the forwarding stubs).
routes = {"index.html": "/", "about/index.html": "/about/", "project-page/index.html": "/project-page/"}
routes.update({f'project-page/{p["slug"]}/index.html': f'/project-page/{p["slug"]}/' for p in projects})
(ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                  + "".join(f"  <url><loc>{ORIGIN}{u}</loc></url>\n" for u in routes.values()) + "</urlset>\n")
print("wrote sitemap.xml")

# robots.txt: point to the sitemap; keep the exported lessons and game (shown inside case studies) out of results.
demos = sorted({urllib.parse.quote(urllib.parse.unquote(d), safe="()") for d in re.findall(r'"([^"/]+)/[^"?]*\.html(?:\?[^"]*)?"', content)})
(ROOT / "robots.txt").write_text("User-agent: *\n" + "".join(f"Disallow: /{d}/\n" for d in demos) + f"\nSitemap: {ORIGIN}/sitemap.xml\n")
print("wrote robots.txt")


# Pre-render: load each page in headless Chrome from a local server, take the text the app drew, and put it
# in the page's HTML (hidden). Analytics is blocked so these loads never count as visits.
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def log_message(self, *a):
        pass


def clean(h):
    h = re.sub(r"<style>.*?</style>", "", h, flags=re.S)  # the app's own CSS
    h = re.sub(r"<(iframe|video|canvas|svg)\b.*?</\1>", "", h, flags=re.S)  # nothing in the hidden copy loads
    return re.sub(r"<(img|link|source)\b[^>]*>", "", h)


def render(port, path):
    with tempfile.TemporaryDirectory() as prof:
        dom = subprocess.run([CHROME, "--headless", "--disable-gpu", f"--user-data-dir={prof}", "--virtual-time-budget=30000",
                              "--host-resolver-rules=MAP www.googletagmanager.com ~NOTFOUND, MAP *.google-analytics.com ~NOTFOUND",
                              "--dump-dom", f"http://127.0.0.1:{port}{path}"], capture_output=True, text=True, timeout=180).stdout
    m = re.search(r'<div id="root">(.*?)</div>\s*<!--noscript:start-->', dom, re.S)
    if not m or 'class="site"' not in m.group(1) or "<main" not in m.group(1):
        raise SystemExit(f"pre-render failed for {path}: the app didn't draw the page")
    return clean(m.group(1))


if not Path(CHROME).exists():
    raise SystemExit("Google Chrome not found: pages were written without pre-rendered text")
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Quiet)
threading.Thread(target=srv.serve_forever, daemon=True).start()
try:
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        done = dict(zip(routes, pool.map(lambda u: render(srv.server_address[1], u), routes.values())))
finally:
    srv.shutdown()
for rel, body in done.items():
    f = ROOT / rel
    f.write_text(f.read_text().replace("<!--prerender:start--><!--prerender:end-->",
                                       f'<!--prerender:start--><div class="prerender" hidden>{body}</div><!--prerender:end-->'))
    print("pre-rendered", rel, f"({len(body) // 1024} KB)")
