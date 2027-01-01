import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  RESUME, EMAIL, LINKEDIN, TAGLINE, IMG, ALT, INTRO, ABOUT, PUBLICATIONS, CERTS, AWARDS, SKILLS, BUILDING,
  PROJECTS, RESOURCES, MEDIA_INTRO, INSTRUCTIONAL_VIDEOS, DOCUMENTARIES, DETAILS, SKILL_COUNTS, GLANCE, TOOLS, MOVED,
} from "./content";

const HEADLINE = "I turn problems into meaningful learning experiences.";
let booted = false; // typing intro plays once per visit

// 2026 WRAPPED: the envelope pop-up on the home page and the rainbow button in the nav bar.
// To take both down, change true to false. (The story itself stays at /wrapped/.)
const SHOW_WRAPPED = true;

/* ---------- helpers ---------- */
function Img({ src, className, alt, ...r }) {
  const [ok, setOk] = useState(true);
  return ok ? <img src={src} className={className} alt={alt} onError={() => setOk(false)} {...r} />
    : <div className={(className || "") + " ph"} role="img" aria-label={alt} />;
}
// Text with [links](url) and **bold**.
const Rich = ({ text }) =>
  text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((s, i) => {
    const m = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <a key={i} href={m[2]} target="_blank" rel="noreferrer">{m[1]}</a>;
    const b = s.match(/^\*\*([^*]+)\*\*$/);
    return b ? <strong key={i}>{b[1]}</strong> : s;
  });
const Btn = ({ href, children, ghost, onClick }) => {
  const ext = /^https?:|^mailto:/.test(href);
  return <a className={"btn" + (ghost ? " ghost" : "")} href={href} onClick={onClick} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>;
};

/* ---------- kinetic dots: whole home page, desktop only. White in dark mode, grey in light mode ---------- */
function DotGrid() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, host = c.parentElement, ctx = c.getContext("2d");
    const desktop = () => matchMedia("(hover: hover) and (pointer: fine)").matches && innerWidth >= 992;
    const GAP = 28, R = 130, PUSH = 0.9, SPRING = 0.1;
    let w, h, dots = [], m = { cx: 0, cy: 0, has: false, x: -1e4, y: -1e4, on: false }, raf;
    const build = () => {
      const d = devicePixelRatio || 1;
      w = host.clientWidth; h = host.clientHeight;
      c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
    };
    const move = (e) => { m.cx = e.clientX; m.cy = e.clientY; m.has = true; };
    const away = () => { m.has = false; };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      if (desktop()) {
        const r = host.getBoundingClientRect();
        m.x = m.cx - r.left; m.y = m.cy - r.top;
        m.on = m.has && m.x >= 0 && m.x <= r.width && m.y >= 0 && m.y <= r.height;
        ctx.fillStyle = document.documentElement.dataset.theme === "dark" ? "#ffffff" : "#9aa0a6";
        for (const d of dots) {
          const dx = d.hx - m.x, dy = d.hy - m.y;
          if (m.on && Math.abs(dx) < R && Math.abs(dy) < R) {
            const dist = Math.hypot(dx, dy) || 1, t = Math.max(0, 1 - dist / R);
            d.vx += (dx / dist) * t * PUSH; d.vy += (dy / dist) * t * PUSH;
          }
          d.vx += (d.hx - d.x) * SPRING; d.vy += (d.hy - d.y) * SPRING;
          d.vx *= 0.8; d.vy *= 0.8; d.x += d.vx; d.y += d.vy;
          const n = m.on ? Math.max(0, 1 - Math.hypot(d.x - m.x, d.y - m.y) / R) : 0;
          if (n > 0.02) {
            ctx.globalAlpha = Math.min(1, n * 1.5);
            ctx.beginPath(); ctx.arc(d.x, d.y, 1 + n * 2.6, 0, 6.283); ctx.fill();
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    build(); tick();
    const ro = new ResizeObserver(build); ro.observe(host);
    addEventListener("mousemove", move); document.addEventListener("mouseleave", away);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("mousemove", move); document.removeEventListener("mouseleave", away); };
  }, []);
  return <canvas ref={ref} className="dots" aria-hidden="true" />;
}

/* ---------- typing intro (skipped for reduced-motion users) ---------- */
function useTyping() {
  const skip = booted || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const total = TAGLINE.length + HEADLINE.length;
  const [n, setN] = useState(skip ? total : 0);
  const [caret, setCaret] = useState(!skip);
  useEffect(() => {
    if (skip) return;
    let i = 0, hide;
    const t = setInterval(() => {
      i++; setN(i);
      if (i >= total) { clearInterval(t); booted = true; hide = setTimeout(() => setCaret(false), 2200); }
    }, 38);
    return () => { clearInterval(t); clearTimeout(hide); };
  }, []);
  return [n, caret];
}
function Typed({ text, start, n, caret, Tag, className }) {
  const k = Math.max(0, Math.min(text.length, n - start));
  const showCaret = caret && (start === 0 ? n < TAGLINE.length : n >= TAGLINE.length);
  return (
    <Tag className={className}>
      <span className="sr">{text}</span>
      <span aria-hidden="true">{text.slice(0, k)}{showCaret && <span className="caret" />}<span className="ghosted">{text.slice(k)}</span></span>
    </Tag>
  );
}

/* ---------- shared blocks ---------- */
const Entries = ({ title, items }) => (
  <section className="wrap sec">
    <h2>{title}</h2>
    <div className="entries">
      {items.map((x) => (
        <div className="entry" key={x.t}>
          <h3>{x.t}</h3>
          {x.href ? <a href={x.href} target="_blank" rel="noreferrer">{x.sub}</a> : <p>{x.sub}</p>}
        </div>
      ))}
    </div>
  </section>
);
function Card({ p, big }) {
  const href = p.slug ? `/project-page/${p.slug}/` : p.ext;
  return (
    <article className={"card" + (big ? " big" : "")}>
      {p.img ? <Img src={p.img} alt={ALT[p.slug || p.title] || `Cover image for ${p.title}`} loading="lazy" style={{ objectPosition: p.imgPos }} /> : <div className="ph" aria-hidden="true" />}
      <div className="card-b">
        <h3>{p.title}</h3>
        {p.skills && <p className="skills">{p.skills}</p>}
        {p.blurb && <p>{p.blurb}</p>}
        <a className="more" href={href} {...(p.slug ? {} : { target: "_blank", rel: "noreferrer" })}>{p.cta || "Read More"}</a>
      </div>
    </article>
  );
}

/* ---------- pages ---------- */
function Home() {
  const [n, caret] = useTyping();
  const sel = ["oakferry-emerging-talent-program", "turning-shoppers-into-cardholders", "patient-information-confidentiality-policy-review", "smartphone-content-creation"].map((s) => PROJECTS.find((p) => p.slug === s));
  return (
    <div className="home">
      <DotGrid />
      <header className="hero">
        <div className="wrap hero-in">
          <div className="hero-t">
            <Typed Tag="p" className="eyebrow" text={TAGLINE} start={0} n={n} caret={caret} />
            <Typed Tag="h1" text={HEADLINE} start={TAGLINE.length} n={n} caret={caret} />
          </div>
          <div className="hero-r">
            <Img className="hero-i" src={IMG.home} alt={ALT.home} />
            <div className="hero-btns">
              <Btn href="/project-page/">Portfolio Projects</Btn>
              <a className="btn ghost" href={RESUME} download>Download Resume</a>
            </div>
          </div>
        </div>
      </header>
      <section className="wrap sec tight">
        <h2>About me</h2>
        <p className="intro">{INTRO}</p>
        <a className="more" href="/about/">More about me</a>
      </section>
      <section className="wrap sec">
        <h2>Selected work</h2>
        <div className="grid four">{sel.map((p) => <Card key={p.title} p={{ ...p, blurb: undefined, skills: undefined }} />)}</div>
        <p className="center"><Btn href="/project-page/" ghost>View Projects</Btn></p>
      </section>
    </div>
  );
}

function About() {
  return (
    <>
      <Rail heads="main section > h2" />
      <section className="wrap sec top">
        <div className="about">
          <div>
            <h1 className="pg">About Me</h1>
            <div className="prose">{ABOUT.map((t) => <p key={t}><Rich text={t} /></p>)}</div>
          </div>
          <Img className="about-i" src="images/about.jpg" alt="Elijah standing beside a row of computers, looking on as students work at their screens during a class session. The photo is black and white except for Elijah, who is in color." />
        </div>
      </section>
      <Skills />
      <Entries title="Publications and Presentations" items={PUBLICATIONS} />
      <Entries title="Certifications" items={CERTS} />
      <Entries title="Awards" items={AWARDS} />
    </>
  );
}

/* ---------- about: skills by project stage ---------- */
// Where a skill shows up: its projects (titles from PROJECTS) and its certificate (href from CERTS).
function SkillLinks({ s }) {
  const cert = s.cert && CERTS.find((c) => c.t === s.cert);
  const links = [
    ...(s.projects || []).map((slug) => ({ href: `/project-page/${slug}/`, text: PROJECTS.find((p) => p.slug === slug)?.title || slug })),
    ...(cert?.href ? [{ href: cert.href, text: `${cert.t} certificate`, ext: true }] : []),
  ];
  return links.length > 0 && (
    <ul className="sk-links">
      {links.map((l) => <li key={l.href}><a href={l.href} {...(l.ext ? { target: "_blank", rel: "noreferrer" } : {})}>{l.text}</a></li>)}
    </ul>
  );
}
function Skills() {
  return (
    <section className="wrap sec" aria-labelledby="skills-h">
      <h2 id="skills-h">Skills</h2>
      <p className="sk-intro">What I bring to each stage of a project. Numbers show how many portfolio projects use the skill. Open one to see where.</p>
      <div className="sk-cols">
        {SKILLS.map((g) => (
          <div className="sk-col" key={g.stage}>
            <h3 className="sk-stage">{g.stage}</h3>
            {g.items.map((s) => {
              const n = (s.projects || []).length;
              return (
                <details className="sk" key={s.t} open={!!s.open}>
                  <summary>
                    <span className="sk-t">{s.t}</span>
                    {n > 0 && <span className="sk-n"><span className="sr">, used in </span>{n}<span className="sr"> {n === 1 ? "project" : "projects"}</span></span>}
                  </summary>
                  <div className="sk-body">
                    <p>{s.d}</p>
                    <SkillLinks s={s} />
                  </div>
                </details>
              );
            })}
          </div>
        ))}
      </div>
      <div className="sk-next">
        <h3>What I'm building next</h3>
        <div className="sk-next-grid">
          {BUILDING.map((s) => (
            <div key={s.t}>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
              <SkillLinks s={s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- projects page, last section: instructional videos + documentaries ---------- */
const PLAY = <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><path d="M8 4.5v15L19 12z" fill="currentColor" /></svg>;
const MEDAL = <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></svg>;
function VideoMultimedia() {
  return (
    <section id="video-multimedia" className="vm" aria-labelledby="vm-h">
      <h2 id="vm-h">Video &amp; Multimedia</h2>
      <p className="vm-intro">{MEDIA_INTRO}</p>
      <h3 className="vm-sub">Instructional videos</h3>
      <div className="grid">
        {INSTRUCTIONAL_VIDEOS.map((v) => (
          <article className="card vm-card" key={v.title}>
            <a className="vm-media" href={v.video} target="_blank" rel="noreferrer" aria-label={`Play ${v.title} (opens in a new tab)`}
              onClick={() => track("event", "watch_video", { project: "Projects page", video: v.title })}>
              <Img src={v.img} alt={v.alt} loading="lazy" />
              <span className="vm-play">{PLAY}</span>
            </a>
            <div className="card-b">
              <p className="vm-kick">{v.kicker}</p>
              <h4>{v.title}</h4>
              <p>{v.about}</p>
              <p className="vm-role"><b>My role:</b> {v.role}</p>
              <a className="vm-link" href={v.project}>{v.link}</a>
            </div>
          </article>
        ))}
      </div>
      <h3 className="vm-sub">Documentaries</h3>
      <div className="grid">
        {DOCUMENTARIES.map((d) => (
          <article className="card vm-card" key={d.youtube}>
            <div className="vid"><iframe src={`https://www.youtube.com/embed/${d.youtube}`} title={d.title} loading="lazy" allowFullScreen /></div>
            <div className="card-b">
              <p className="vm-kick">{d.kicker}</p>
              <h4><a className="vm-yt" href={`https://www.youtube.com/watch?v=${d.youtube}`} target="_blank" rel="noreferrer" aria-label={`Watch ${d.title} on YouTube (opens in a new tab)`}>{d.title}</a></h4>
              <p>{d.about}</p>
              <p className="vm-role"><b>My role:</b> {d.role}</p>
              {d.award && <p className="vm-award">{MEDAL}<span>{d.award}</span></p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectPage() {
  // Links like /project-page/#video-multimedia start at that section (the page draws after the browser looks for it).
  useEffect(() => {
    if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
  }, []);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(null); // one skill at a time
  const [open, setOpen] = useState(false); // skill chips stay folded away so the projects lead the page
  const query = q.trim().toLowerCase();
  // Browsing shows skills used on 2+ projects, then every tool; typing searches all of both.
  const pick = (isTool) => {
    const all = SKILL_COUNTS.filter(([s, c]) => TOOLS.has(s) === isTool && (query ? s.toLowerCase().includes(query) : isTool || c >= 2)).map(([s]) => s);
    return active && TOOLS.has(active) === isTool ? [...new Set([active, ...all])] : all;
  };
  const groups = [["Skills", pick(false)], ["Tools", pick(true)]].filter(([, list]) => list.length);
  const filtering = !!active || query.length > 0;
  const shown = PROJECTS.filter((p) =>
    active ? p.skillList.includes(active)
    : query ? p.title.toLowerCase().includes(query) || p.skillList.some((s) => s.toLowerCase().includes(query))
    : true);
  const toggle = (s) => setActive(active === s ? null : s);
  const count = (s) => (SKILL_COUNTS.find(([k]) => k === s) || [0, 0])[1];
  return (
    <>
    <Rail heads="main h2:not(.sr)" first="Projects" />
    <div className="home">
    <DotGrid />
    <div className="wrap sec top">
      <h1 className="pg">Projects</h1>
      <section className="finder" aria-labelledby="sk-h">
        <h2 id="sk-h" className="sr">Find a project</h2>
        <div className="finder-row">
          <label className="srch"><span className="sr">Search skills and tools</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search skills or tools, e.g. Storyline" />
          </label>
          <button type="button" className="btn ghost sm" aria-expanded={open || !!query} aria-controls="sk-chips" onClick={() => setOpen(!open)}>{open ? "Hide skills & tools" : "Browse skills & tools"}</button>
          {filtering && <button type="button" className="btn ghost sm" onClick={() => { setActive(null); setQ(""); }}>Clear</button>}
        </div>
        <div id="sk-chips" hidden={!(open || query || active)}>
          {groups.map(([name, list]) => (
            <div key={name} className="chips" role="group" aria-label={name}>
              <span className="chips-h">{name}</span>
              {list.map((s) => (
                <button key={s} type="button" className="chip" aria-pressed={active === s} onClick={() => toggle(s)}>
                  {s} <span>{count(s)}</span>
                </button>
              ))}
            </div>
          ))}
          {groups.length === 0 && <p>No skills or tools match “{q}”.</p>}
        </div>
        <p role="status" className="count">{filtering ? `${shown.length} of ${PROJECTS.length} projects` : ""}</p>
      </section>
      {filtering || !shown.length ? null : <Card p={shown[0]} big />}
      <div className="grid">{(filtering ? shown : shown.slice(1)).map((p) => <Card key={p.title} p={{ ...p, blurb: undefined }} />)}</div>
      {filtering && shown.length === 0 && <p>No projects match that skill.</p>}
      <h2 className="gap">Classroom resources</h2>
      <div className="grid">
        {RESOURCES.map((r) => (
          <article className="card" key={r.title}>
            {r.img && <Img src={r.img} alt={r.alt} loading="lazy" />}
            <div className="card-b">
            <h3>{r.title}</h3>{r.text && <p>{r.text}</p>}
            <a className="more" href={r.href} target="_blank" rel="noreferrer">Go!</a>
          </div></article>
        ))}
      </div>
      <VideoMultimedia />
    </div>
    </div>
    </>
  );
}

function Fig({ f }) {
  return (
    <figure className="fig">
      {f.video ? (
        <video className="figimg" src={f.video} aria-label={f.alt} muted loop playsInline controls
          autoPlay={!matchMedia("(prefers-reduced-motion: reduce)").matches} />
      ) : f.src ? <Img src={f.src} alt={f.alt} className="figimg" loading="lazy" /> : (
        <div className="figph" role="img" aria-label={f.alt}><span>Image placeholder</span><small>{f.alt}</small></div>
      )}
      {f.cap && <figcaption>{f.cap}</figcaption>}
    </figure>
  );
}
function Carousel({ label, slides, auto, id, wide }) {
  const [i, setI] = useState(0);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [playing, setPlaying] = useState(!!auto && !reduce);
  const [hold, setHold] = useState(false); // paused while hovered or focused
  const go = (d) => setI((n) => (n + d + slides.length) % slides.length);
  const f = slides[i];
  // Images advance every 5s; a video slide advances when the video ends.
  useEffect(() => {
    if (!playing || hold || f.video) return;
    const t = setTimeout(() => go(1), 5000);
    return () => clearTimeout(t);
  }, [i, playing, hold]);
  const key = (e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); };
  return (
    <section id={id} className={"carousel" + (wide ? " wide" : "")} aria-roledescription="carousel" aria-label={label} onKeyDown={key}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}>
      <div className="car-stage" aria-live={playing ? "off" : "polite"}>
        {f.video
          ? <video src={f.video} key={f.video} aria-label={f.alt} muted playsInline autoPlay={playing} controls onEnded={() => playing && go(1)} />
          : <img src={f.src} alt={f.alt} key={f.src} />}
      </div>
      {slides.map((s, k) => Math.abs(k - i) === 1 && s.src && <link key={s.src} rel="prefetch" href={s.src} />)}
      <div className="car-bar">
        {auto && <button type="button" className="icon" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>{playing ? "❚❚" : "▶"}</button>}
        <button type="button" className="icon" onClick={() => go(-1)} aria-label="Previous slide">←</button>
        <p className="car-cap"><span>{i + 1} / {slides.length}</span> {f.cap || ""}</p>
        <button type="button" className="icon" onClick={() => go(1)} aria-label="Next slide">→</button>
      </div>
      <div className="car-dots">
        {slides.map((s, k) => (
          <button type="button" key={s.src || s.video} aria-label={s.cap ? `Slide ${k + 1}: ${s.cap}` : `Slide ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
        ))}
      </div>
    </section>
  );
}
function Block({ b }) {
  const [t, v, w, x, y] = b;
  if (t === "h2") return <h2>{v}</h2>;
  if (t === "h3") return <h3>{v}</h3>;
  if (t === "h4") return <h4>{v}</h4>;
  if (t === "ul") return <ul>{v.map((s) => <li key={s}>{typeof s === "string" ? <Rich text={s} /> : s}</li>)}</ul>;
  if (t === "ol") return <ol>{v.map((s) => <li key={s}>{s}</li>)}</ol>;
  if (t === "quote") return <blockquote className="quote">{v}{w && <footer><Rich text={w} /></footer>}</blockquote>;
  // Text with a boxed list beside it: ["aside", blocks, box heading, list items]
  if (t === "aside") return (
    <div className="aside-row">
      <div className="side-t">{v.map((c, i) => <Block key={i} b={c} />)}</div>
      <aside className="glance box"><h4>{w}</h4><ul>{x.map((s) => <li key={s}>{s}</li>)}</ul></aside>
    </div>
  );
  // Numbered steps in a row, with arrows between them
  if (t === "steps") return <ol className="steps">{v.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, "0")}</span>{s}</li>)}</ol>;
  if (t === "dl") return <dl>{v.map(([k, c]) => <div key={k}><dt>{k}</dt><dd>{c}</dd></div>)}</dl>;
  if (t === "table") return (
    <div className="tblwrap"><table>
      <thead><tr>{v.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{w.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{typeof c === "string" ? <Rich text={c} /> : c}</td>)}</tr>)}</tbody>
    </table></div>
  );
  if (t === "fig") return <Fig f={v} />;
  // Row of blue buttons that open pages in a new tab: ["btns", [[label, href], ...]]. Counted as watch_video.
  if (t === "btns") return (
    <div className="btn-row">
      {v.map(([label, href]) => (
        <a key={href} className="btn" href={href} target="_blank" rel="noreferrer"
          onClick={(e) => track("event", "watch_video", { project: e.currentTarget.closest("[data-project]")?.dataset.project || document.querySelector(".detail h1")?.textContent, video: label })}>{label}</a>
      ))}
    </div>
  );
  if (t === "carousel") return <Carousel label={v} slides={w} {...(x || {})} />;
  if (t === "embed") return (
    <div className="embed" id={x}>
      <iframe src={w} title={v} loading="lazy" allow={y?.allow || "fullscreen"} allowFullScreen
        style={y?.ratio ? { aspectRatio: y.ratio, height: "auto", minHeight: 0 } : undefined} />
      <a href={w} target="_blank" rel="noreferrer">{y?.link || "Open in a new tab"}</a>
    </div>
  );
  if (t === "figs") return <div className="figs">{v.map((f, i) => <Fig key={i} f={f} />)}</div>;
  if (t === "side") return <div className={"side " + v}><div className="side-t">{x.map((c, i) => <Block key={i} b={c} />)}</div><Fig f={w} /></div>;
  return <p><Rich text={v} /></p>;
}
// At a glance for a page that covers several projects: one column each (stacked per project on phones).
function GlanceTable({ g }) {
  const rows = Object.entries(g).filter(([k]) => k !== "cols");
  return (
    <>
      <table className="gtable">
        <thead><tr><td />{g.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{rows.map(([k, vals]) => <tr key={k}><th scope="row">{k}</th>{vals.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
      </table>
      <div className="gstack">
        {g.cols.map((c, i) => (
          <div key={c}><h3>{c}</h3><dl>{rows.map(([k, vals]) => [<dt key={k}>{k}</dt>, <dd key={k + "-v"}>{vals[i]}</dd>])}</dl></div>
        ))}
      </div>
    </>
  );
}
// One project on a multi-project page: label, title, subtitle, cover (like a case study's hero), copy, demo.
function Section({ s }) {
  return (
    <section className="part" id={s.id} data-project={s.title} aria-labelledby={s.id + "-h"}>
      <p className="label">{s.eyebrow}</p>
      <h2 id={s.id + "-h"}>{s.title}</h2>
      <p className="lead">{s.sub}</p>
      {s.img && <Img className="dhero" src={s.img} alt={s.heroAlt} />}
      {s.body.map((b, i) => <Block key={i} b={b} />)}
      {s.embed && <Block b={["embed", s.embed[0], s.embed[1], "demo"]} />}
      {s.tryIt && <div className="btn-row"><Btn href={s.tryIt} onClick={() => track("event", "try_it_yourself", { project: s.title })}>Try It</Btn></div>}
    </section>
  );
}
/* ---------- scroll rail (wide screens only, pages with rail: true): section list + a dial showing how far down the page you are ---------- */
const PX_PER_PCT = 120; // dial spacing: each 1% of the page is this many pixels on the dial
function Rail({ heads, first = "Overview" }) {
  const [secs, setSecs] = useState([]);
  const [cur, setCur] = useState(0);
  const dial = useRef(null), mark = useRef(null), pct = useRef(null);
  const curRef = useRef(0), from = useRef(null), now = useRef(null);
  useEffect(() => {
    const els = [document.querySelector("main h1"), ...document.querySelectorAll(heads)].filter(Boolean);
    setSecs(els.map((el, i) => ({ el, label: i ? el.textContent : first })));
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      // the blue line slides down the dial as you read; the ticks roll past it like a camera wheel
      const h = dial.current?.clientHeight || 0, y = 8 + p * (h - 16);
      if (dial.current) dial.current.style.setProperty("--roll", `${y - p * 100 * PX_PER_PCT}px`);
      if (mark.current) mark.current.style.transform = `translateY(${y}px)`;
      if (pct.current) pct.current.textContent = String(Math.round(p * 100)).padStart(3, "0") + "%";
      let c = 0;
      els.forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight * 0.35) c = i; });
      if (p > 0.995) c = els.length - 1;
      if (c !== curRef.current) {
        // remember where the new section's name sits in the "coming up" list, so it can fly up from there
        const b = dial.current?.parentElement.querySelector(`.rail-next [data-i="${c}"]`);
        from.current = b ? { r: b.getBoundingClientRect(), size: parseFloat(getComputedStyle(b).fontSize) } : null;
        curRef.current = c;
        setCur(c);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    // start the rail just under the sticky menu bar
    const rail = dial.current?.parentElement, nav = document.querySelector(".nav");
    if (rail && nav) rail.style.setProperty("--rail-top", nav.offsetHeight + 24 + "px");
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  // fly the current section's name from its spot at the bottom up to the top (or fade it in when scrolling back up)
  useLayoutEffect(() => {
    const b = now.current, f = from.current;
    from.current = null;
    if (!b || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!f) { b.animate([{ opacity: 0, transform: "translateY(-1rem)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "ease-out" }); return; }
    const r = b.getBoundingClientRect(), k = f.size / parseFloat(getComputedStyle(b).fontSize);
    b.animate([
      { transform: `translate(${f.r.right - r.right}px, ${f.r.top - r.top}px) scale(${k})`, opacity: .6 },
      { transform: "none", opacity: 1 },
    ], { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)" });
  }, [cur]);
  const go = (el) => {
    const nav = document.querySelector(".nav")?.offsetHeight || 0;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - nav - 24, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const item = (s, i) => (
    <li key={i}>
      <button type="button" data-i={i} ref={i === cur ? now : undefined} className={(i === cur ? "now" : "") + (s.label.length > 22 ? " long" : "")} aria-current={i === cur ? "location" : undefined} onClick={() => go(s.el)}>{s.label}</button>
    </li>
  );
  return (
    <aside className="rail" aria-label="On this page">
      {secs[cur] && <ol className="rail-now">{item(secs[cur], cur)}</ol>}
      <ol className="rail-next">{secs.slice(cur + 1).map((s, i) => item(s, cur + 1 + i))}</ol>
      <div className="dial" ref={dial} aria-hidden="true">
        <div className="dial-ticks">
          {Array.from({ length: 21 }, (_, i) => <span key={i} style={{ top: i * 5 * PX_PER_PCT }}>{i * 5}</span>)}
        </div>
      </div>
      <div className="dial-mark" ref={mark} aria-hidden="true"><span ref={pct}>000%</span></div>
    </aside>
  );
}

function Detail({ slug }) {
  const d = DETAILS[slug];
  // On a page with sections, events name the section's project.
  const projectOf = (el) => el.closest("[data-project]")?.dataset.project || d.title;
  // start_demo: clicking into an embedded demo moves focus into its iframe, which blurs this window.
  // Rise courses also focus themselves while loading, so only count it when the pointer is over the
  // demo or the visitor just pressed Tab. Once per page view.
  useEffect(() => {
    if (!d) return;
    let sent = false, over = false, tabAt = 0;
    const onOver = (e) => { over = !!e.target.closest?.(".embed iframe"); };
    const onKey = (e) => { if (e.key === "Tab") tabAt = Date.now(); };
    const onBlur = () => {
      const f = document.activeElement;
      if (sent || !f || f.tagName !== "IFRAME" || !f.closest(".embed")) return;
      if (!over && Date.now() - tabAt > 1000) return;
      sent = true;
      track("event", "start_demo", { project: projectOf(f), method: "embed" });
    };
    addEventListener("mouseover", onOver);
    addEventListener("keydown", onKey);
    addEventListener("blur", onBlur);
    return () => { removeEventListener("mouseover", onOver); removeEventListener("keydown", onKey); removeEventListener("blur", onBlur); };
  }, [slug]);
  // Links with a #section (home "Try the demo", forwarded old URLs) start at that section.
  // (Runs before the scroll guard below, so the guard holds this position.)
  useEffect(() => {
    // "instant": a smooth scroll would be undone by the scroll guard.
    if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
  }, [slug]);
  // Embedded Rise courses call scrollIntoView as they load, which scrolls this page down to them.
  // For the first 10 seconds, undo any scroll the visitor didn't cause (input inside the embeds counts as theirs).
  useEffect(() => {
    let user = false;
    const y = scrollY, mark = () => { user = true; }, evs = ["wheel", "touchstart", "keydown", "pointerdown"];
    const watch = (w) => evs.forEach((e) => w.addEventListener(e, mark, { passive: true, capture: true }));
    watch(window);
    document.querySelectorAll(".detail iframe").forEach((f) => {
      const hook = () => { try { watch(f.contentWindow); } catch (e) {} };
      hook(); f.addEventListener("load", hook);
    });
    const onScroll = () => { if (!user && scrollY !== y) scrollTo(0, y); };
    addEventListener("scroll", onScroll);
    const stop = setTimeout(() => removeEventListener("scroll", onScroll), 10000);
    return () => { clearTimeout(stop); removeEventListener("scroll", onScroll); evs.forEach((e) => removeEventListener(e, mark, { capture: true })); };
  }, [slug]);
  if (!d) return <div className="wrap sec top"><h1 className="pg">Not found</h1><Btn href="/project-page/">Project Page</Btn></div>;
  const alt = d.heroAlt || ALT[slug];
  // Try It: scrolls back up to the embedded project ("top"), or opens it elsewhere.
  const tryClick = () => track("event", "try_it_yourself", { project: d.title });
  // "Open in a new tab" under an embed (left or middle click)
  const newTab = (e) => { if (e.button <= 1 && e.target.closest(".embed > a")) track("event", "start_demo", { project: projectOf(e.target), method: "new_tab" }); };
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const storyboardBtn = <>
    {d.storyboard && <button type="button" className="btn ghost" onClick={() => jump(d.storyboard)}>Storyboard</button>}
    {d.slides && <button type="button" className="btn ghost" onClick={() => jump(d.slides)}>Slide Deck</button>}
  </>;
  const tryIt = d.tryIt === "top" ? <button type="button" className="btn" onClick={() => { tryClick(); jump("demo"); }}>Try It</button>
    : d.tryIt && <Btn href={d.tryIt} onClick={tryClick}>Try It</Btn>;
  return (
    <div className="top">
      <Rail key={slug} heads=".detail .dbody > h2, .detail .part > h2" />
      <article className="wrap detail sec" onClick={newTab} onAuxClick={newTab}>
        <h1 className="pg">{d.title}</h1>
        {d.sub && <p className="lead">{d.sub}</p>}
        <p className="skills">{d.skills}</p>
        {d.tryTop && tryIt && <div className="btn-row">{tryIt}</div>}
        {GLANCE[slug] && (
          <section className={"glance" + (GLANCE[slug].cols ? " wide" : "")} aria-labelledby="glance-h">
            <h2 id="glance-h">At a glance</h2>
            {GLANCE[slug].cols ? <GlanceTable g={GLANCE[slug]} />
              : <dl>{Object.entries(GLANCE[slug]).map(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={k + "-v"}>{v}</dd>])}</dl>}
          </section>
        )}
        {d.sections ? (
          <>
            <nav className="jumps" aria-label="Projects on this page">
              {d.sections.map((s) => (
                <div className="jump" key={s.id}>
                  <p className="label">{s.eyebrow}</p>
                  <h2>{s.title}</h2>
                  <a className="btn sm down" href={`/project-page/${slug}/#${s.id}`}>{s.jump}</a>
                </div>
              ))}
            </nav>
            {d.sections.map((s) => <Section key={s.id} s={s} />)}
          </>
        ) : d.embed ? <>
          <Block b={["embed", d.embed[0], d.embed[1], "demo", d.embed[2]]} />
          <WhatNext slug={slug} />
        </>
          : d.img ? <Img className="dhero" src={d.img} alt={alt} /> : null}
        {!d.embed && tryIt && <div className="btn-row">{tryIt}{storyboardBtn}</div>}
        {!d.embed && !d.sections && <WhatNext slug={slug} />}
        {d.body && <div className="dbody">{d.body.map((b, i) => <Block key={i} b={b} />)}</div>}
        {tryIt && <div className="btn-row">{tryIt}{storyboardBtn}</div>}
      </article>
    </div>
  );
}

/* ---------- next steps: closes every case study. The project button leads in solid blue ---------- */
// The project after this one on the Projects page (wraps around to the first).
const nextProject = (slug) => { const i = PROJECTS.findIndex((p) => p.slug === slug); return i >= 0 ? PROJECTS[(i + 1) % PROJECTS.length] : null; };
// Small "What next?" row under the demo on every case study except Gemini (its page is three projects in sections):
// same links, classes and click tracking as Next steps below.
function WhatNext({ slug }) {
  const next = nextProject(slug);
  return next && (
    <nav className="next-mini" aria-label="What next?">
      <p className="next-label">What next?</p>
      <div className="btn-row">
        <a className="btn sm" href={`/project-page/${next.slug}/`}>Next project</a>
        <a className="btn ghost sm" href={EMAIL}>Contact me</a>
      </div>
    </nav>
  );
}
function NextSteps({ parts }) {
  const next = parts[0] === "project-page" && parts[1] ? nextProject(parts[1]) : null;
  if (!next) return null; // case studies only: not on Home, About or the Projects page
  return (
    <section className="wrap next" aria-labelledby="next-h">
      <h2 id="next-h">Next steps</h2>
      <div className="btn-row">
        <a className="btn" href={`/project-page/${next.slug}/`}>Next project: {next.title}</a>
        <a className="btn ghost" href={EMAIL}>Contact me</a>
        <a className="btn ghost" href={RESUME} download>Resume</a>
      </div>
    </section>
  );
}

/* ---------- app ---------- */
const initTheme = () => {
  let t; try { t = localStorage.getItem("theme"); } catch (e) {}
  if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
  return t;
};
const Sun = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
const Moon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>;

/* ---------- 2026 Wrapped: a manila envelope opens and the story in /wrapped/ comes out ---------- */
const WRAPPED_KEY = "wrapped-2026-seen";
let wrappedSeen = false; // backup for browsers that block localStorage
const sawWrapped = () => { try { return wrappedSeen || !!localStorage.getItem(WRAPPED_KEY); } catch (e) { return wrappedSeen; } };
const markWrapped = () => { wrappedSeen = true; try { localStorage.setItem(WRAPPED_KEY, "1"); } catch (e) {} };
function Wrapped({ onClose }) {
  const box = useRef(null), frame = useRef(null), card = useRef(null), env = useRef(null);
  const [open, setOpen] = useState(false); // the story is on screen
  const [ended, setEnded] = useState(false);
  const close = useRef(null);
  close.current = () => { track("event", ended ? "wrapped_finish" : "wrapped_skip"); onClose(); };
  useEffect(() => {
    const d = box.current, html = document.documentElement, was = html.style.overflow, anims = [];
    let live = true, ready;
    const loaded = new Promise((ok) => { ready = ok; setTimeout(ok, 9000); });
    if (!d.open) d.showModal();
    d.focus();
    html.style.overflow = "hidden";
    const hear = (e) => {
      if (e.source !== frame.current?.contentWindow || !e.data) return;
      if (e.data.wrapped === "ready") ready();
      if (e.data.wrapped === "end") setEnded(true);
      if (e.data.wrapped === "close") close.current();
    };
    addEventListener("message", hear);
    const show = () => { if (live) { setOpen(true); frame.current.focus(); } };
    const play = async () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { await loaded; return show(); }
      await card.current.decode().catch(() => {});
      if (!live) return;
      const q = (c) => env.current.querySelector(c), c = card.current;
      const run = (el, frames, duration, easing = "ease", delay = 0, fill = "both") => {
        const an = el.animate(frames, { duration, easing, delay, fill });
        anims.push(an);
        return an.finished.catch(() => {});
      };
      // Where the card sits inside the envelope, measured from its full-size spot
      const E = env.current.getBoundingClientRect(), C = c.getBoundingClientRect();
      const k = Math.min((E.width * .86) / C.width, (E.height * .9) / C.height);
      const at = (x, y, z, turn = 0) => `translate(${x - C.left - C.width / 2}px,${y - C.top - C.height / 2}px) rotate(${turn}deg) scale(${z})`;
      const cx = E.left + E.width / 2, inY = E.top + E.height * .52, drop = innerHeight;
      env.current.style.visibility = "visible";
      // 1. the envelope lands
      await run(env.current, [
        { transform: `translateY(${-drop}px) rotate(-14deg)` }, { transform: "translateY(0) rotate(3deg)", offset: .6 },
        { transform: "translateY(-22px) rotate(-2deg)", offset: .78 }, { transform: "none" }], 850, "ease-out", 0, "backwards"); // no leftover transform, so the card can sit between the back and the front
      if (!live) return;
      // 2. the string unwinds and the flap opens
      await run(q(".wz-string"), [{ strokeDashoffset: 0 }, { strokeDashoffset: 1 }], 450, "ease-in", 350);
      if (!live) return;
      await run(q(".wz-flap"), [{ transform: "rotateX(0deg)" }, { transform: "rotateX(90deg)" }], 220, "ease-in");
      if (!live) return;
      q(".wz-flap").classList.add("back");
      c.style.visibility = "visible";
      c.style.transform = at(cx, inY, k);
      await run(q(".wz-flap"), [{ transform: "rotateX(90deg)" }, { transform: "rotateX(180deg)" }], 260, "ease-out");
      // 3. the cover rises, then grows to full size as the envelope falls away
      const up = at(cx, inY - E.height * .62, k * 1.03, -2);
      await run(c, [{ transform: at(cx, inY, k) }, { transform: up }], 750, "cubic-bezier(.3,1.3,.5,1)");
      if (!live) return;
      for (const part of q(".wz-parts").children) run(part, [{ translate: "0 0" }, { translate: `0 ${drop}px` }], 750, "cubic-bezier(.5,0,.9,.6)");
      await run(c, [{ transform: up }, { transform: "none" }], 850, "cubic-bezier(.6,0,.2,1)");
      await loaded;
      show();
    };
    play();
    return () => { live = false; anims.forEach((x) => x.cancel()); removeEventListener("message", hear); html.style.overflow = was; if (d.open) d.close(); };
  }, []);
  return (
    <dialog className={"wz" + (open ? " open" : "")} ref={box} tabIndex="-1" aria-label="My 2026 instructional design wrapped" onCancel={(e) => { e.preventDefault(); close.current(); }} onClick={(e) => e.stopPropagation()}>
      <button className="wz-skip" onClick={() => close.current()}>{ended ? "Enter my site" : "Skip"}</button>
      <div className="wz-stage">
        <div className="wz-env" ref={env} aria-hidden="true">
          <div className="wz-parts">
            <div className="wz-back" />
            <div className="wz-flap"><i /></div>
            <div className="wz-front"><b>2026</b></div>
            <svg className="wz-tie" viewBox="0 0 100 130"><circle cx="50" cy="30" r="15" /><circle cx="50" cy="96" r="15" /><circle className="pin" cx="50" cy="30" r="4" /><circle className="pin" cx="50" cy="96" r="4" />
              <path className="wz-string" pathLength="1" d="M50 48C24 44 28 12 50 12 74 12 74 40 60 54L38 78C24 92 32 114 50 114 70 114 74 90 62 78L40 54C26 40 28 14 50 14" /></svg>
          </div>
        </div>
        <img className="wz-card" ref={card} src="/wrapped/cover.webp" alt="" />
        <iframe ref={frame} src="/wrapped/index.html?popup" title="My 2026 instructional design wrapped" />
      </div>
    </dialog>
  );
}

/* ---------- analytics: one page view per route, plus demo, contact and download clicks ---------- */
// Every hit is timestamped so a visitor returning after GA4's 30-minute session timeout gets a fresh page_view.
const track = (...args) => { window.__lastHit = Date.now(); if (window.gtag) window.gtag(...args); };
const pageView = (title) => track("event", "page_view", { page_title: title, page_location: location.origin + location.pathname + location.search });
// One URL per page: app routes always end in "/" (/project-page/, never /project-page). Files keep their names.
const withSlash = (p) => (p.endsWith("/") || /\.[a-z0-9]+$/i.test(p) ? p : p + "/");
// Case studies that were merged into another page: old path -> new path#section (null if not moved).
const movedTo = (p) => {
  const m = p.match(/^\/project-page\/([^/]+)\/$/), to = m && MOVED[m[1]];
  return to ? `/project-page/${to.replace("#", "/#")}` : null;
};
// Contact and download clicks, from any page.
const trackLink = (a) => {
  const linkedin = a.href === LINKEDIN; // only Elijah's own profile counts as a contact click
  if (a.protocol === "mailto:" || linkedin || /contact/i.test(a.textContent)) {
    track("event", "contact_click", { link_type: a.protocol === "mailto:" ? "email" : linkedin ? "linkedin" : "other", link_url: a.href });
  }
  const file = a.origin === location.origin && /\.(pdf|docx?|pptx?|xlsx?|zip)$/i.test(a.pathname);
  if (file) {
    const name = decodeURIComponent(a.pathname.split("/").pop());
    track("event", "file_download", { file_name: name, file_extension: name.split(".").pop().toLowerCase(), link_url: a.href, link_text: a.textContent.trim() });
  }
};
const pageName = (parts) => {
  if (!parts.length) return "Home";
  if (parts[0] === "about") return "About Me";
  if (parts[0] !== "project-page") return "Not found";
  if (!parts[1]) return "Projects";
  const d = DETAILS[parts[1]];
  if (!d) return "Not found";
  return d.title;
};

export default function App() {
  const [path, setPath] = useState(() => {
    // Old #/ links (shared before clean URLs) move to the matching real path.
    if (location.hash.startsWith("#/")) history.replaceState(null, "", location.hash.slice(1).replace(/\/?$/, "/"));
    else if (withSlash(location.pathname) !== location.pathname) history.replaceState(null, "", withSlash(location.pathname) + location.search + location.hash);
    const moved = movedTo(location.pathname);
    if (moved) history.replaceState(null, "", moved);
    return location.pathname;
  });
  const firstView = useRef(true);
  const [theme, setTheme] = useState(initTheme);
  const [menu, setMenu] = useState(false);
  // 2026 Wrapped: opens by itself the first time someone sees the home page, and any time from the nav button.
  const [wrapped, setWrapped] = useState(false);
  const [homeKey, setHomeKey] = useState(0);
  const openWrapped = (how) => { markWrapped(); setWrapped(how); track("event", "wrapped_open", { method: how }); };
  const closeWrapped = () => { if (wrapped === "auto") { booted = false; setHomeKey((n) => n + 1); } setWrapped(false); }; // replay the typing intro they missed
  useEffect(() => { if (SHOW_WRAPPED && path === "/" && !sawWrapped()) openWrapped("auto"); }, [path]);
  useEffect(() => {
    const f = () => setPath(location.pathname);
    addEventListener("popstate", f);
    return () => removeEventListener("popstate", f);
  }, []);
  // Links to app pages change the page without a reload; files, downloads, new tabs and other sites are left alone.
  const navigate = (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    trackLink(a);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== "_self") || a.hasAttribute("download") || a.origin !== location.origin) return;
    if (!/^\/((about|project-page)(\/.*)?)?$/.test(a.pathname)) return;
    e.preventDefault();
    const moved = movedTo(withSlash(a.pathname));
    const to = moved ? moved.split("#")[0] : withSlash(a.pathname), hash = moved ? "#" + moved.split("#")[1] : a.hash;
    // A #section on the page you're already on: scroll there.
    if (to === location.pathname && hash) {
      history.pushState(null, "", to + hash);
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      return;
    }
    if (to + hash !== location.pathname + location.hash) history.pushState(null, "", to + hash);
    setPath(to);
    if (!hash) scrollTo({ top: 0, behavior: "instant" });
  };
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }, [theme]);
  const parts = path.split("/").filter(Boolean);
  useEffect(() => {
    const name = pageName(parts);
    // Same string for the tab and the page_view, so GA4 doesn't split each page across two titles.
    // The static pages written by tools/build_pages.py use this format too.
    const title = `${name === "Home" ? "Instructional Designer" : name} · Elijah Browne`;
    document.title = title;
    // index.html already sent the first page view as soon as the GA tag loaded; don't send it twice.
    if (firstView.current) { firstView.current = false; if (window.__pv === location.pathname) return; }
    pageView(title);
  }, [path]);
  // Back after 30+ minutes away: GA4 starts a new session, so give it a landing page.
  useEffect(() => {
    const f = () => { if (document.visibilityState === "visible" && Date.now() - (window.__lastHit || 0) > 30 * 60 * 1000) pageView(document.title); };
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);
  let page = <Home key={homeKey} />;
  if (parts[0] === "about") page = <About />;
  else if (parts[0] === "project-page") page = parts[1] ? <Detail slug={parts[1]} /> : <ProjectPage />;
  return (
    <div className="site" onClick={navigate}>
      <style>{CSS}</style>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main").focus(); }}>Skip to main content</a>
      <nav className="nav" aria-label="Main">
        <a className="brand" href="/">Elijah Browne</a>
        <div className="nav-r">
          <ul className={menu ? "open" : ""} onClick={() => setMenu(false)}>
            <li><a href="/">Home</a></li>
            <li><a href="/about/">About Me</a></li>
            <li><a href="/project-page/">Project Page</a></li>
            {SHOW_WRAPPED && <li><button className="rainbow" onClick={() => openWrapped("nav")}>2026 Wrapped</button></li>}
          </ul>
          <button className="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <button className="burger pill" onClick={() => setMenu(!menu)} aria-expanded={menu}>Menu</button>
        </div>
      </nav>
      <main id="main" tabIndex="-1">{page}<NextSteps key={path} parts={parts} /></main>
      <footer className="foot">
        <DotGrid />
        <div className="wrap">
          <h2>Elijah Browne</h2>
          <p>{TAGLINE}</p>
          <div className="fl">
            <a href={EMAIL}>Contact Me</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={RESUME} download>Resume</a>
          </div>
        </div>
      </footer>
      {wrapped && <Wrapped onClose={closeWrapped} />}
    </div>
  );
}

/* THEME — palette tokens. Light = white, dark = black; every section uses the same background. */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@300&family=Space+Grotesk:wght@500&display=swap');
:root{--bg:#fff;--ink:#1f2328;--mute:#5b6470;--accent:#1a4fd6;--on-accent:#fff;--line:#e3e6ea;--head:'Space Grotesk',system-ui,sans-serif;--body:'DM Sans',system-ui,sans-serif;--mono:'JetBrains Mono',ui-monospace,monospace;color-scheme:light}
:root[data-theme="dark"]{--bg:#000;--ink:#fff;--mute:#a9b0ba;--accent:#7aa2ff;--on-accent:#000;--line:#2b2f36;color-scheme:dark}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);padding-bottom:env(safe-area-inset-bottom,0px)}
.site{font-family:var(--body);color:var(--ink);background:var(--bg);line-height:1.65;min-height:100vh}
a{color:var(--accent)}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:4px}
main:focus{outline:0}
.sr,.skip:not(:focus){position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.skip:focus{position:fixed;top:.5rem;left:.5rem;z-index:100;background:var(--bg);padding:.6rem 1rem;border-radius:8px}
.site a:not(.brand):not(.skip)::after{content:"↗";content:"↗" / "";display:inline-block;font-size:.75em;margin-left:.3em;text-decoration:none;transition:transform .2s}
.site a[href^="/"]:not(.brand):not(.skip)::after{content:"→";content:"→" / ""}
.site a:not(.brand):hover::after{transform:translate(2px,-2px)}
.site a[href^="/"]:not(.brand):hover::after{transform:translateX(3px)}
.wrap{max-width:1120px;margin:0 auto;padding:0 clamp(1rem,4vw,2rem)}
.sec{padding-top:4.5rem;padding-bottom:1rem}
.sec.tight{padding-top:1rem}
.top{padding-top:3rem}
h1,h2,h3,.brand{font-family:var(--head);font-weight:500}
h1,h2,h3{line-height:1.15;margin:0 0 1rem}
h2{font-size:clamp(1.6rem,3vw,2.2rem)}
.nav{position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.6rem;padding:.8rem clamp(1rem,4vw,2rem);padding-top:calc(.8rem + env(safe-area-inset-top,0px))}
.nav a{text-decoration:none;color:var(--ink);font-weight:500}
.brand{font-size:1.2rem;font-weight:500!important}
.nav-r{display:flex;align-items:center;gap:1rem;flex-wrap:wrap}
.nav ul{display:flex;gap:1.4rem;list-style:none;margin:0;padding:0}
.nav ul a:hover{color:var(--accent)}
.nav ul{align-items:center}
.rainbow{font:inherit;font-weight:700;color:#14213d;border:0;border-radius:999px;padding:.45rem 1.1rem;cursor:pointer;white-space:nowrap;background:linear-gradient(90deg,#ff8f6b,#ffd45c,#8fe3a8,#9adcf7,#c4a7ff,#ffb3d3,#ff8f6b) 0 0/200% 100%;animation:rainbow 5s linear infinite;transition:transform .2s}
.rainbow:hover{transform:scale(1.05)}
@keyframes rainbow{to{background-position:-200% 0}}
/* 2026 Wrapped pop-up. --z is the size of one story page: the same sum /wrapped/ uses, so the card lands exactly on the first page */
.wz{position:fixed;inset:0;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;outline:0;overflow:hidden;overflow:clip;background:#101114f0;color-scheme:normal;animation:wz-in .3s}
.wz::backdrop{background:none}
@keyframes wz-in{from{opacity:0}}
.wz-stage{position:absolute;inset:0;container-type:size}
.wz iframe{position:absolute;inset:0;width:100%;height:100%;border:0;visibility:hidden;color-scheme:normal;background:none}
.wz.open iframe{visibility:visible}.wz.open .wz-env,.wz.open .wz-card{visibility:hidden!important}
.wz-card{--h:min(100cqh - 24px,125cqw,1350px);position:absolute;z-index:2;top:calc(var(--h)*36/1350);left:calc(50% - var(--h)*.4);width:calc(var(--h)*.8);height:var(--h);visibility:hidden}
.wz-skip{position:absolute;z-index:9;top:calc(12px + env(safe-area-inset-top,0px));right:16px;font:700 1rem var(--body);color:#14213d;background:#fff;border:0;border-radius:999px;padding:.6rem 1.3rem;cursor:pointer}
.wz-skip:hover{background:#ffd45c}.wz-skip:focus-visible{outline-color:#ffd45c}
.wz-env{--w:min(78cqw,50cqh,440px);position:absolute;left:calc(50% - var(--w)/2);top:calc(56% - var(--w)*.6);width:var(--w);height:calc(var(--w)*1.24);visibility:hidden}
.wz-parts,.wz-back,.wz-front,.wz-flap{position:absolute;inset:0}
.wz-back{background:#b98a3e;border-radius:8px}
.wz-front{z-index:3;border-radius:8px;display:grid;place-items:center;padding-top:26%;background:linear-gradient(#e9bf72,#dfb063);box-shadow:0 24px 60px #0007,inset 0 0 0 2px #c9984a}
.wz-front b{font:700 calc(var(--w)*.31)/1 var(--head);letter-spacing:-.04em;color:#8c2f1b;border:calc(var(--w)*.014) solid;border-radius:calc(var(--w)*.03);padding:.04em .16em .08em;transform:rotate(-5deg);opacity:.88}
.wz-flap{z-index:4;bottom:auto;height:36%;transform-origin:50% 0;filter:drop-shadow(0 4px 5px #0004)}
.wz-flap i{position:absolute;inset:0;background:linear-gradient(#e3b768,#edc67c);clip-path:polygon(0 0,100% 0,100% 12%,84% 92%,80% 100%,20% 100%,16% 92%,0 12%)}
.wz-flap.back{z-index:0;filter:none}.wz-flap.back i{background:#c4954a}
.wz-tie{position:absolute;z-index:5;left:39%;top:23%;width:22%}
.wz-tie circle{fill:#b5402a;stroke:#8c2f1b;stroke-width:2}.wz-tie .pin{fill:#e8c9a0;stroke:none}
.wz-string{fill:none;stroke:#fff6e3;stroke-width:4;stroke-linecap:round;stroke-dasharray:1}
/* Wide screens snap the first page to the middle */
@media(min-width:800px){.wz-card{top:min(calc(var(--h)*36/1350),calc((100cqh - var(--h))/2))}}
/* When a story page fills the width of the screen, Skip gets its own strip on top */
@media(max-aspect-ratio:1/1){.wz{transition:background .3s}.wz.open{background:#101114}.wz-stage{top:calc(64px + env(safe-area-inset-top,0px))}}
.pill,.icon{font:inherit;font-weight:500;color:var(--ink);background:transparent;border:1px solid var(--line);border-radius:999px;cursor:pointer;padding:.45rem 1rem}
.icon{display:grid;place-items:center;width:40px;height:40px;padding:0}
.pill:hover,.icon:hover{border-color:var(--accent);color:var(--accent)}
.burger{display:none}
.home{position:relative}.home>:not(.dots){position:relative;z-index:1}
.hero{overflow:hidden;min-height:min(88svh,760px);display:grid;align-items:center}
.hero-r{display:grid;gap:1rem;justify-items:center}
.dots{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.hero-in{position:relative;display:grid;grid-template-columns:1.1fr .9fr;gap:3rem;align-items:center;padding-top:3rem;padding-bottom:3rem;width:100%}
.eyebrow{text-transform:uppercase;letter-spacing:.12em;font-size:.85rem;font-weight:700;color:var(--accent);margin:0 0 1rem;min-height:1.6em}
.hero h1{font-size:clamp(2.2rem,5.5vw,4rem);letter-spacing:-.02em}
.ghosted{opacity:0}
.caret{display:inline-block;width:.09em;height:1em;background:currentColor;vertical-align:-.12em;margin-right:.04em;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.hero-i{width:100%;height:auto;max-height:480px;object-fit:cover;border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,.18)}
.hero-i.ph{aspect-ratio:4/3}
@media(max-width:991px),(hover:none){.dots{display:none}}
.btn{display:inline-block;background:var(--accent);color:var(--on-accent);text-decoration:none;font:inherit;font-weight:700;padding:.85rem 1.5rem;border-radius:999px;border:2px solid var(--accent);margin:.5rem 0;cursor:pointer;transition:transform .2s}
.btn:hover{transform:translateY(-2px)}
.btn.ghost{background:var(--bg);color:var(--accent)}
.btn.sm{padding:.4rem 1rem;font-size:.9rem}
.btn:disabled{opacity:.6}
.center{text-align:center;margin-top:2rem}
.hero-btns{display:flex;flex-wrap:wrap;gap:.75rem;justify-content:center}
.intro{max-width:760px;font-size:1.15rem;margin:0 0 .75rem}
.prose{max-width:760px}.prose p{font-size:1.15rem}
.pg{font-size:clamp(2rem,5vw,3.2rem)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:1.5rem;margin-top:1.5rem}
.card{position:relative;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--bg);display:flex;flex-direction:column;transition:transform .25s,box-shadow .25s,border-color .25s}
.card:hover{transform:translateY(-4px);border-color:var(--accent)}
.card img,.ph{width:100%;aspect-ratio:16/9;object-fit:cover;object-position:top;display:block;border-bottom:1px solid var(--line)}
.ph{background:linear-gradient(135deg,var(--accent),#0d2a7a)}
.card-b{padding:1.25rem;display:flex;flex-direction:column;gap:.6rem;flex:1}
.card h3{font-size:1.2rem;margin:0}.card p{margin:0}
.skills,.chip{font-family:var(--mono);font-weight:300;color:var(--accent)}
.skills{font-size:.85rem}
.count{font-size:.85rem;color:var(--mute)}
.more{margin-top:auto;font-weight:700;text-decoration:none}
.card .more::before{content:"";position:absolute;inset:0;z-index:2}
.card:has(.more:focus-visible){outline:3px solid var(--accent);outline-offset:3px}
.more:focus-visible{outline:0}
.card.big{flex-direction:row}
.card.big img,.card.big .ph{width:45%;aspect-ratio:auto;height:100%;min-height:280px}
.card.big h3{font-size:1.6rem}
.finder{margin:1.5rem 0 2rem;background:var(--bg)} /* solid so the dot grid stays behind the chips */
.finder-row{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center}
.srch{flex:1 1 260px;max-width:420px}
input,textarea{font:inherit;padding:.8rem 1rem;border:2px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);width:100%}
input:focus,textarea:focus{outline:0;border-color:var(--accent)}
.chips{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0}
.chips-h{flex-basis:100%;font-family:var(--mono);font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}
.chip{font-size:.9rem;background:transparent;border:1px solid var(--line);border-radius:999px;padding:.35rem .9rem;cursor:pointer}
.chip span{color:var(--mute);font-size:.8em;margin-left:.3em}
.chip:hover{border-color:var(--accent)}
.chip[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.chip[aria-pressed="true"] span{color:inherit}
.entries{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:1rem}
.entry{border-left:3px solid var(--accent);padding:.2rem 0 .2rem 1rem}
.entry h3{font-size:1.05rem;margin:0 0 .3rem}.entry p{margin:0;color:var(--mute)}
.sk-intro{color:var(--mute);max-width:720px;margin:.25rem 0 1.75rem}
.sk-cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2rem}
.sk-stage{font-family:var(--mono);font-weight:300;font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0;padding-bottom:.6rem;border-bottom:2px solid var(--accent)}
.sk{border-bottom:1px solid var(--line)}
.sk summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:.5rem;min-height:48px;padding:.5rem 0}
.sk summary::-webkit-details-marker{display:none}
.sk summary::after{content:"+";content:"+" / "";margin-left:auto;padding-left:.5rem;font-family:var(--mono);font-size:1.1rem;line-height:1;color:var(--accent)}
.sk[open] summary::after{content:"−";content:"−" / ""}
.sk-t{font-weight:500;line-height:1.35}
.sk-n{font-family:var(--mono);font-weight:300;font-size:.75rem;color:var(--mute);white-space:nowrap}
.sk-body{padding:0 0 1rem}
.sk-body p,.sk-next p{margin:0;color:var(--mute);font-size:.95rem;line-height:1.5}
.sk-links{list-style:none;margin:.6rem 0 0;padding:0;display:grid;gap:.35rem;font-size:.92rem;line-height:1.4}
.sk-next{border:1px solid var(--line);border-radius:14px;padding:1.25rem 1.5rem;margin-top:2.5rem}
.sk-next h3{font-size:1.15rem;margin:0 0 1rem}
.sk-next-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:1.25rem 2rem}
.sk-next h4{font-size:1rem;margin:0 0 .3rem}
@media(max-width:900px){.sk-cols{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.sk-cols{grid-template-columns:1fr}}
.grid.four{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:1000px){.grid.four{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.grid.four{grid-template-columns:1fr}}
.gap{margin-top:4rem}
.vid{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}
.vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
/* Video & Multimedia (Projects page) */
:root{--gold:#8A5A00}:root[data-theme="dark"]{--gold:#F2C46B}
.vm{margin-top:4rem;padding-top:3rem;border-top:1px solid var(--line);scroll-margin-top:5rem}
.vm>h2{margin:0}
.vm-intro{max-width:40em;font-size:1.15rem;color:var(--mute);margin:.75rem 0 0}
.vm-sub{font-size:1.4rem;margin:2.5rem 0 0}
.vm-card .card-b>p{margin:0}
.vm-card h4{font-family:var(--head);font-weight:500;font-size:1.25rem;line-height:1.25;margin:0}
.vm-card .vid{border-radius:0;border-bottom:1px solid var(--line)}
.vm-media{position:relative;display:block;color:#fff}
.vm-media img{border-bottom:1px solid var(--line)}
.site .vm a.vm-media[href]:not(.brand)::after{content:none}
.vm-play{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(0,0,0,.72);border:2px solid #fff;display:grid;place-items:center;box-sizing:border-box;transition:transform .2s}
.vm-media:hover .vm-play,.vm-media:focus-visible .vm-play{transform:scale(1.08)}
.vm-kick{font-family:var(--mono);font-weight:300;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);display:flex;align-items:center;gap:.6rem}
.vm-role{font-size:.95rem;color:var(--mute)}.vm-role b{color:var(--ink)}
.vm-link{margin-top:auto;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;min-height:44px;align-self:flex-start}
.vm-link:hover{text-decoration:underline}
/* the text part of each card is one big link (video thumbnails and YouTube players keep their own clicks) */
.vm-card .card-b{position:relative}
.vm-link::before,.vm-yt::before{content:"";position:absolute;inset:0;z-index:1}
.vm-yt{color:inherit;text-decoration:none}
.vm-card .card-b:hover .vm-yt{text-decoration:underline}
.site .vm a.vm-yt[href]:not(.brand)::after{content:none}
.vm-award{display:flex;gap:.5rem;align-items:flex-start;font-size:.95rem;color:var(--gold);margin-top:auto!important}
.vm-award svg{flex:none;margin-top:.25rem}
.dhero{width:100%;height:auto;max-height:640px;object-fit:contain;display:block;border:1px solid var(--line);border-radius:14px;margin-bottom:2.5rem}.dhero.ph{height:220px;max-height:none}
.detail.sec{padding-top:0}
.lead{font-size:1.3rem;color:var(--mute)}
.glance{border:1px solid var(--line);border-radius:14px;padding:1.25rem 1.5rem;margin:1.75rem 0}
.detail .glance h2{font-family:var(--mono);font-weight:300;font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0 0 .75rem}
.glance dl{display:grid;grid-template-columns:max-content 1fr;gap:.55rem 1.5rem;margin:0}
.glance dt{margin:0}.glance dd{margin:0}
@media(max-width:520px){.glance dl{grid-template-columns:1fr;gap:0}.glance dd{margin-bottom:.6rem}}
.detail h2{margin-top:3rem}.detail h3{margin-top:2rem;font-size:1.3rem}.detail li{margin:.3rem 0}
.detail>:not(.dbody):not(.dhero):not(.embed):not(.part):not(.jumps):not(.wide),.dbody>:is(p,ul,ol,h2,h3,dl,blockquote,.tblwrap){max-width:720px}
.dbody{display:block}
.side{display:grid;grid-template-columns:1.15fr 1fr;gap:2.5rem;align-items:start;margin:1.5rem 0}
.side.left .fig{order:-1}
.side .fig{position:sticky;top:5.5rem}
.side-t>:first-child{margin-top:0}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:1.5rem;margin:2rem 0}
.fig{margin:0}
.figimg{width:100%;height:auto;border-radius:12px;display:block;background:#fff}
.figph{min-height:240px;border:2px dashed var(--line);border-radius:12px;display:grid;place-content:center;gap:.5rem;text-align:center;padding:1.25rem;color:var(--mute)}
.figph span{font-weight:700;color:var(--ink)}.figph small{font-size:.8rem}
figcaption{font-family:var(--mono);font-weight:300;font-size:.85rem;color:var(--mute);margin-top:.5rem}
.quote{margin:1.5rem 0;padding:.25rem 0 .25rem 1.25rem;border-left:4px solid var(--accent);font-size:1.2rem}
dl{margin:1rem 0}dt{font-weight:700;margin-top:.8rem}dd{margin:0 0 .4rem}
.tblwrap{overflow-x:auto;margin:1.25rem 0}
table{border-collapse:collapse;width:100%}
th,td{border:1px solid var(--line);padding:.7rem .9rem;text-align:left;vertical-align:top}
th{font-family:var(--head);font-weight:500}
.ph{display:grid;place-items:center;color:#fff;font-size:.85rem}
.dhero.ph{min-height:280px}
.about{display:grid;grid-template-columns:1.3fr 1fr;gap:3rem;align-items:center}
.about-i{width:100%;height:auto;border-radius:14px;display:block}
.carousel{margin:2rem 0;max-width:900px;scroll-margin-top:6rem}
.carousel.wide{max-width:min(100%,calc((100svh - 12rem) * 16 / 9));margin-left:auto;margin-right:auto} /* whole slide plus the arrows fit on screen */
.btn-row{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}
.embed{margin:3rem 0;scroll-margin-top:6rem}.detail>.embed{margin:0 0 2.5rem}
.embed iframe{display:block;width:100%;height:min(80vh,820px);min-height:520px;border:1px solid var(--line);border-radius:14px;background:#fff}
.embed a{display:inline-block;margin-top:.6rem;padding:.2rem 0;font-size:.9rem}
.car-stage{border:1px solid var(--line);border-radius:12px;overflow:hidden;aspect-ratio:16/9;background:var(--line)}
.car-stage img,.car-stage video{width:100%;height:100%;object-fit:contain;display:block;background:#fff}
.car-bar .icon{font-size:.85rem}
.car-bar{display:flex;align-items:center;gap:1rem;margin-top:.75rem}
.car-bar .icon{flex:none;font-size:1.1rem}
.car-cap{flex:1;margin:0;text-align:center;font-family:var(--mono);font-weight:300;font-size:.85rem;color:var(--mute)}
.car-cap span{color:var(--ink);margin-right:.5em}
.car-dots{display:flex;justify-content:center;flex-wrap:wrap;gap:0;margin-top:.25rem}
.car-dots button{width:24px;height:24px;padding:0;border:0;background:transparent;cursor:pointer;display:grid;place-items:center} /* 24px tap area around a 10px dot */
.car-dots button::before{content:"";width:10px;height:10px;border-radius:50%;border:1px solid var(--mute);box-sizing:border-box}
.car-dots button[aria-current="true"]::before{background:var(--accent);border-color:var(--accent)}
.more,.entry a{display:inline-block;padding:.15rem 0}
/* pages that combine several projects (sections) */
.label{font-family:var(--mono);font-weight:300;font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0 0 .6rem}
.jumps{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1.75rem}
.jump{border:1px solid var(--line);border-radius:14px;padding:1.25rem 1.4rem;display:flex;flex-direction:column;align-items:flex-start;gap:.75rem}
.detail .jump h2{font-size:1.2rem;margin:0}
.jump .btn{margin:auto 0 0}
.site a.down[href]:not(.brand):not(.skip)::after{content:"↓";content:"↓" / ""}
.site a.down[href]:not(.brand):hover::after{transform:translateY(2px)}
.part{margin-top:5rem;padding-top:3rem;border-top:1px solid var(--line);scroll-margin-top:4.5rem}
.detail .part>h2{margin-top:0}
.part>:is(p,ul,ol,h3,h4,dl,blockquote){max-width:720px}
.part>.steps{max-width:none}
.part>.dhero{margin-top:1.5rem}
.quote footer{font-size:.95rem;color:var(--mute);margin-top:.6rem}
.aside-row{display:grid;grid-template-columns:1.15fr 1fr;gap:2.5rem;align-items:start;margin-top:2rem}
.aside-row .box{margin:0}
.detail .box h4{font-family:var(--mono);font-weight:300;font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0 0 .75rem}
.box ul{margin:0;padding-left:1.1rem}
.steps{list-style:none;margin:1.25rem 0;padding:.9rem 0 0;display:grid;grid-template-columns:repeat(7,1fr);gap:.75rem;border-top:2px solid var(--accent)}
.detail .steps li{position:relative;margin:0;padding-right:1.25rem;font-family:var(--head);font-weight:500}
.steps span{display:block;font-family:var(--mono);font-weight:300;font-size:.75rem;color:var(--accent)}
.steps li:not(:last-child)::after{content:"→";content:"→" / "";position:absolute;right:0;top:0;color:var(--accent)}
.gtable th,.gtable td{border:0;border-top:1px solid var(--line);padding:.65rem 1.25rem .65rem 0}
.gtable thead :is(th,td){border-top:0;padding-top:0}
.gtable tbody th{font-family:var(--body);font-weight:700;white-space:nowrap}
.gstack{display:none}
.detail .gstack h3{font-size:1rem;margin:0 0 .4rem}
.gstack dl{margin:0}
@media(max-width:860px){
 .jumps,.aside-row{grid-template-columns:1fr}
 .steps{grid-template-columns:1fr;gap:.35rem}
 .detail .steps li{display:flex;gap:.75rem;align-items:baseline;padding:0}
 .steps li:not(:last-child)::after{content:"↓";content:"↓" / "";position:static}
}
@media(max-width:720px){.gtable{display:none}.gstack{display:grid;gap:1.5rem}}
.next{margin-top:5rem;padding-top:2.5rem;border-top:1px solid var(--line)}
.next h2,.next-label{font-family:var(--mono);font-weight:300;font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0}
.next .btn,.next-mini .btn{margin:0}
.next-mini{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1rem;margin:1rem 0 0}
.next-mini .btn-row{margin:0;gap:.5rem}
.foot>.wrap{position:relative;z-index:1}
.foot{position:relative;overflow:hidden;margin-top:6rem;border-top:1px solid var(--line);padding:4rem 0;text-align:center}
.foot p{color:var(--mute)}
.fl{display:flex;gap:1.5rem;justify-content:center;flex-wrap:wrap;margin-top:1.5rem}
@media(max-width:860px){
 .side{grid-template-columns:1fr;gap:1.25rem}.side.left .fig{order:0}.side .fig{position:static}
 .hero-in{grid-template-columns:1fr;gap:2rem}
 .about{grid-template-columns:1fr;gap:1.5rem}
 .card.big{flex-direction:column}.card.big img,.card.big .ph{width:100%;min-height:0;aspect-ratio:16/9}
 .burger{display:inline-block}
 .nav{flex-wrap:nowrap}
 .nav-r{gap:.6rem}
 .nav ul{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;gap:.9rem;background:var(--bg);border-bottom:1px solid var(--line);padding:1rem clamp(1rem,4vw,2rem)}
 .nav ul.open{display:flex}.nav ul{align-items:flex-start}
}
/* scroll rail: only on wide screens; the case study shifts left to make room for it */
.rail{display:none}
@media(min-width:1400px){
main:has(.rail) .wrap{margin-left:max(2rem,calc((100vw - 300px - 1120px) / 2));margin-right:300px}
.rail{display:flex;flex-direction:column;position:fixed;z-index:10;right:0;top:var(--rail-top,5.5rem);bottom:1.5rem;width:300px;padding-right:104px;box-sizing:border-box;text-align:right;font-family:var(--head);text-transform:uppercase;pointer-events:none}
.rail ol{list-style:none;margin:0;padding:0}
.rail button{pointer-events:auto;font:inherit;text-transform:inherit;text-align:right;background:none;border:0;padding:.1rem 0;cursor:pointer;color:var(--mute);opacity:.75;font-size:.82rem;letter-spacing:.06em;line-height:1.25;transition:color .2s,opacity .2s}
.rail button:hover{color:var(--accent);opacity:1}
.rail-now{margin:0!important}
.rail-now button{transform-origin:right top;color:var(--ink);opacity:1;font-size:1.7rem;letter-spacing:.01em;line-height:1.1}
.rail-next{margin-top:auto!important}
.rail-now button.long{font-size:1.3rem}
.dial{position:absolute;top:0;bottom:0;right:0;width:44px;overflow:hidden;border-left:1px solid var(--line);font-family:var(--mono);font-weight:300;--roll:0px}
.dial-ticks{position:absolute;left:0;right:0;top:0;height:${100 * PX_PER_PCT}px;transform:translateY(var(--roll));
  background:repeating-linear-gradient(to bottom,var(--line) 0 1px,transparent 1px ${PX_PER_PCT / 4}px) left top/10px 100% no-repeat,
             repeating-linear-gradient(to bottom,var(--mute) 0 1px,transparent 1px ${PX_PER_PCT}px) left top/16px 100% no-repeat}
.dial-ticks span{position:absolute;left:20px;font-size:.68rem;line-height:1;color:var(--mute);transform:translateY(-50%)}
.dial-ticks span::before{content:"";position:absolute;left:-20px;top:50%;width:16px;border-top:1px solid var(--ink)}
.dial-mark{position:absolute;top:0;right:0;width:96px;height:0;border-top:2px solid var(--accent)}
.dial-mark span{position:absolute;right:48px;top:-1.2rem;font-size:.7rem;color:var(--accent);background:var(--bg);padding:0 .2rem}
}
@media print{.rail{display:none!important}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
