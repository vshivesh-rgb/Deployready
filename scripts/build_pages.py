#!/usr/bin/env python3
"""Generates the Blueprints hub, the blueprint detail pages, the /ask page,
the homepage blueprint preview + review card, and sitemap.xml.

    python3 scripts/build_pages.py

Content lives in scripts/blueprints_data.py. Toolkit details and endpoints
live in assets/js/config.js (bound at runtime via data-cfg),
so changing a price never requires a rebuild.
"""
import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from blueprints_data import BLUEPRINTS, CATEGORIES, STAGES, UPDATED  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://deployready.ai"
e = html.escape
BY_SLUG = {b["slug"]: b for b in BLUEPRINTS}
HOME_FEATURED = ["supervisor-worker-multi-agent", "streaming-voice-agent", "agentic-rag-self-correcting"]

BOTTLENECKS = ["Latency / Performance", "Hallucinations / Eval Quality", "Governance / Security",
               "Agent Orchestration / Tools", "ROI / Architecture Sanity Check"]

ASK_DELIVERABLES = [
    "Selected questions answered in depth every week",
    "Architecture, risks and next steps, written up",
    "Anonymised: no names or companies published",
    "Free, with no sales call",
]
DISCLAIMER = ("Disclaimer: Answers provide general architectural guidance for educational purposes only. "
              "They do not constitute hands-on implementation, formal legal/compliance certification, "
              "or vendor endorsement.")


# ─────────────────────────────────────────────────────────────── layout ──

def head(title, desc, path, schema=None, og_type="website"):
    ld = f'<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>\n' if schema else ""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}"/>
<link rel="canonical" href="{SITE}{path}"/>
<meta property="og:type" content="{og_type}"/>
<meta property="og:url" content="{SITE}{path}"/>
<meta property="og:title" content="{e(title)}"/>
<meta property="og:description" content="{e(desc)}"/>
<meta property="og:image" content="{SITE}/og-image.png"/>
<meta name="twitter:card" content="summary_large_image"/>
{ld}<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="/assets/css/brand.css"/>
<link rel="stylesheet" href="/assets/css/components.css"/>
</head>
<body>
"""


def nav(active=""):
    def li(href, label, key):
        cur = ' aria-current="page"' if key == active else ""
        return f'<li><a href="{href}"{cur}>{label}</a></li>'
    return f"""<nav>
  <a href="/" class="nav-logo-link" aria-label="DeployReady home">
    <span class="nav-logo"><span style="color:#fff;">Deploy</span><span style="color:#b91c1c;">Ready</span></span>
  </a>
  <button class="nav-burger" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
  <ul class="nav-links">
    {li('/radar/', 'Radar', 'radar')}
    {li('/blueprints/', 'Blueprints', 'blueprints')}
    {li('/#readiness-meter', 'Readiness Meter', '')}
    {li('/toolkits/', 'Toolkits', 'toolkits')}
    {li('/about/', 'About', 'about')}
  </ul>
  <a class="nav-cta" href="/#brief">Get the Weekly Brief</a>
</nav>
"""


def footer(scripts=""):
    return f"""<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="/" class="nav-logo-link"><span class="nav-logo"><span style="color:#fff;">Deploy</span><span style="color:#b91c1c;">Ready</span></span></a>
        <p>The Pilot-to-Production Playbook &amp; Radar for enterprise AI.</p>
      </div>
      <div><h4>Explore</h4><ul>
        <li><a href="/radar/">Deployment Radar</a></li>
        <li><a href="/blueprints/">Blueprints</a></li>
        <li><a href="/#readiness-meter">Readiness Meter</a></li>
        <li><a href="/toolkits/">Toolkits</a></li>
        <li><a href="/ask/">Ask DeployReady</a></li>
      </ul></div>
      <div><h4>Company</h4><ul>
        <li><a href="/about/">About</a></li>
        <li><a href="mailto:info@deployready.ai">info@deployready.ai</a></li>
      </ul></div>
      <div><h4>Legal</h4><ul>
        <li><a href="/privacy-policy.html">Privacy Policy</a></li>
        <li><a href="/terms-of-service.html">Terms of Service</a></li>
        <li><a href="/cookie-policy.html">Cookie Policy</a></li>
      </ul></div>
    </div>
    <div class="footer-bottom">© 2026 DeployReady. All rights reserved.</div>
  </div>
</footer>
<script src="/assets/js/config.js"></script>
<script src="/assets/js/site.js" defer></script>
{scripts}</body>
</html>
"""


def write(rel, content):
    out = ROOT / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(content, encoding="utf-8")
    print("  wrote", rel)


def cat_slug(cat):
    return re.sub(r"[^a-z]+", "-", cat.lower()).strip("-")


# ─────────────────────────────────────────────────────────── components ──

def badges(b, dark=False):
    cls = " dark" if dark else ""
    cx = "prod" if b["complexity"] == "Production-Grade" else "mid"
    return (f'<span class="bp-badge cx-{cx}{cls}">{e(b["complexity"])}</span>'
            f'<span class="bp-badge sla{cls}" title="Target latency / SLA">⏱ {e(b["sla"])}</span>')


def hub_card(b):
    search = " ".join([b["title"], b["summary"], b["bottleneck"], b["category"]] + b["tags"]).lower()
    return f"""<article class="bph-card" data-category="{e(b['category'])}" data-search="{e(search)}">
  <div class="bph-top"><span class="bph-cat cat-{cat_slug(b['category'])}">{e(b['category'])}</span></div>
  <div class="bph-badges">{badges(b)}</div>
  <h2><a href="/blueprints/{b['slug']}/">{e(b['title'])}</a></h2>
  <p>{e(b['summary'])}</p>
  <a class="bph-link" href="/blueprints/{b['slug']}/">View Reference Architecture →</a>
</article>"""


def ask_card(params="", heading="Stuck Between Pilot and Production? Ask Us."):
    items = "".join(f"<li>{d}</li>" for d in ASK_DELIVERABLES)
    href = "/ask/" + (f"?{params}" if params else "")
    return f"""<div class="ask-card">
  <div class="ask-card-main">
    <span class="ask-badge">Free · Ask DeployReady</span>
    <h2 class="display">{heading}</h2>
    <p>Send us your AI use case, stack and bottleneck. Every week we pick the most useful questions and answer them in depth, anonymised, in the Weekly Deployment Brief.</p>
    <ul class="ask-checks">{items}</ul>
  </div>
  <div class="ask-card-price">
    <span class="ask-price-label">Cost</span>
    <strong class="ask-price">Free</strong>
    <a class="ask-btn" href="{href}">Ask your question →</a>
    <span class="ask-fine">Anonymised · Answered in the Weekly Brief</span>
  </div>
</div>"""


def diagram(b):
    d = b["diagram"]
    cols = ""
    for i, stage in enumerate(STAGES, 1):
        nodes = "".join(f'<div class="arch-node"><strong>{e(n)}</strong><span>{e(sub)}</span></div>' for n, sub in d[stage])
        cols += f'<div class="arch-col" role="listitem"><div class="arch-stage"><span>{i:02d}</span>{e(stage)}</div>{nodes}</div>'
    obs = "".join(f"<span>{e(x)}</span>" for x in d["Observability"])
    flow = " → ".join(STAGES + ["Observability"])
    return f"""<figure class="arch" aria-label="System architecture: {e(flow)}">
  <div class="arch-flow" role="list">{cols}</div>
  <div class="arch-obs"><div class="arch-stage"><span>05</span>Observability</div><div class="arch-obs-items">{obs}</div></div>
  <figcaption>Request flow: {e(flow)}. Observability collects traces from every stage.</figcaption>
</figure>"""


# ──────────────────────────────────────────────────────────────── pages ──

def page_hub():
    pills = '<button class="pill" type="button" aria-pressed="true" data-cat="All">All<span class="count">' + str(len(BLUEPRINTS)) + "</span></button>"
    for c in CATEGORIES:
        n = sum(1 for b in BLUEPRINTS if b["category"] == c)
        pills += f'<button class="pill" type="button" aria-pressed="false" data-cat="{e(c)}">{e(c)}<span class="count">{n}</span></button>'
    cards = "\n".join(hub_card(b) for b in BLUEPRINTS)
    schema = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "AI Architecture Blueprints",
              "url": f"{SITE}/blueprints/",
              "hasPart": [{"@type": "TechArticle", "headline": b["title"], "url": f"{SITE}/blueprints/{b['slug']}/"} for b in BLUEPRINTS]}
    body = f"""<header class="page-hero">
  <div class="container">
    <span class="eyebrow">AI Architecture Blueprints</span>
    <h1>Reference architectures for AI that <em>survives production.</em></h1>
    <p class="lede">Each blueprint covers when to use the pattern (and when something simpler is better), a system diagram, a realistic latency and cost budget, and the failure modes that take it down in production.</p>
  </div>
</header>

<div class="radar-controls">
  <div class="container">
    <div class="pills" id="bpPills" role="group" aria-label="Filter by category">{pills}</div>
    <label class="search">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input type="search" id="bpSearch" placeholder="Search titles, tags, bottlenecks…" aria-label="Search blueprints"/>
    </label>
  </div>
</div>

<main class="radar-body">
  <div class="container">
    <div class="bph-grid" id="bpGrid" aria-live="polite">
{cards}
      <div class="empty" id="bpEmpty" hidden><h3>No blueprints match.</h3><p>Try another category or a broader search.</p></div>
    </div>
  </div>
</main>

<section class="ask-section">
  <div class="container">{ask_card("source=blueprints-hub")}</div>
</section>
"""
    title = "AI Architecture Blueprints: Production Reference Architectures | DeployReady"
    desc = "Production reference architectures for agentic systems, voice AI, recommendations, RAG and AI gateways, with latency and cost budgets and failure modes."
    write("blueprints/index.html", head(title, desc, "/blueprints/", schema) + nav("blueprints") + body
          + footer('<script src="/assets/js/blueprints.js" defer></script>\n'))


def page_detail(b):
    path = f"/blueprints/{b['slug']}/"
    metrics = "".join(f'<div class="bp-metric"><span>{e(k)}</span><strong>{e(v)}</strong></div>' for k, v in b["metrics"])
    rows = "".join(f'<tr><td><span class="yes">✓</span>{e(u)}</td><td><span class="no">✕</span>{e(a)}</td></tr>'
                   for u, a in zip(b["use"], b["avoid"]))
    budget = "".join(f'<tr><td>{e(c)}</td><td class="num">{e(l)}</td><td class="num">{e(cost)}</td><td class="note">{e(n)}</td></tr>'
                     for c, l, cost, n in b["budget"])
    lat_total, cost_total = b["budget_total"]
    fails = ""
    for i, (t, symptom, fixes) in enumerate(b["failures"], 1):
        fx = "".join(f"<li>{e(f)}</li>" for f in fixes)
        fails += f"""<article class="fm">
  <div class="fm-num">{i}</div>
  <div><h3>{e(t)}</h3>
    <p class="fm-sym"><span>Symptom</span>{e(symptom)}</p>
    <div class="fm-fix"><span>Mitigation</span><ul>{fx}</ul></div></div>
</article>"""
    others = [x for x in BLUEPRINTS if x["slug"] != b["slug"]]
    related = sorted(others, key=lambda x: (x["category"] != b["category"]))[:3]
    related_html = "\n".join(hub_card(x) for x in related)
    schema = {"@context": "https://schema.org", "@type": "TechArticle", "headline": b["title"],
              "description": b["summary"], "about": b["category"], "keywords": ", ".join(b["tags"]),
              "author": {"@type": "Organization", "name": "DeployReady"},
              "publisher": {"@type": "Organization", "name": "DeployReady"}, "mainEntityOfPage": SITE + path}

    body = f"""<header class="page-hero bp-hero">
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/blueprints/">Blueprints</a><span>/</span><span>{e(b['category'])}</span></nav>
    <div class="bp-hero-tags"><span class="bph-cat cat-{cat_slug(b['category'])} on-dark">{e(b['category'])}</span>{badges(b, dark=True)}<span class="bp-updated">Updated {UPDATED}</span></div>
    <h1>{e(b['title'])}</h1>
    <p class="lede">{e(b['summary'])}</p>
    <div class="bp-metrics">{metrics}</div>
  </div>
</header>

<main class="bp-detail">
  <div class="container">
    <div class="bp-bottleneck"><span>The bottleneck</span><p>{e(b['bottleneck'])}</p></div>

    <section class="bp-sec" id="fit">
      <h2>When to use vs. when to avoid</h2>
      <p class="bp-sub">If the right column describes you, a simpler deterministic workflow will usually ship faster and fail less.</p>
      <div class="table-wrap"><table class="fit-table">
        <thead><tr><th scope="col">Use it when</th><th scope="col">Avoid it when</th></tr></thead>
        <tbody>{rows}</tbody>
      </table></div>
    </section>

    <section class="bp-sec" id="architecture">
      <h2>System architecture</h2>
      <p class="bp-sub">Ingress → Guardrails → Orchestrator → Memory / Tools → Observability</p>
      {diagram(b)}
    </section>

    <section class="bp-sec" id="budget">
      <h2>Latency &amp; cost budget</h2>
      <p class="bp-sub">Planning estimates for a typical enterprise deployment. Validate against your own traffic before committing to an SLA.</p>
      <div class="table-wrap"><table class="budget-table">
        <thead><tr><th scope="col">Component</th><th scope="col" class="num">Latency</th><th scope="col" class="num">Cost</th><th scope="col">Notes</th></tr></thead>
        <tbody>{budget}</tbody>
        <tfoot><tr><th scope="row">Total target</th><td class="num">{e(lat_total)}</td><td class="num" colspan="2">{e(cost_total)}</td></tr></tfoot>
      </table></div>
      <p class="bp-assume">Model costs assume mid-tier hosted models at roughly $2 input / $10 output per million tokens. Frontier models typically cost 2–5× more; small models, less.</p>
    </section>

    <section class="bp-sec" id="failures">
      <h2>Top 3 production failure modes</h2>
      <div class="fm-list">{fails}</div>
    </section>

    <aside class="bp-convert" aria-label="Go further">
      <a class="bp-convert-card" data-cfg-href="starterKit.url" href="/toolkits/#waitlist">
        <span class="bp-convert-label">Self-serve · Coming soon</span>
        <h3><span data-cfg="starterKit.name">Pilot-to-Production Toolkit</span> · <span data-cfg="starterKit.price">Coming soon</span></h3>
        <p>Governance templates, a vendor evaluation matrix, an ROI calculator and reference diagrams to take this pattern through review.</p>
        <span class="bp-convert-cta">Join the launch list →</span>
      </a>
      <a class="bp-convert-card alt" href="/ask/?blueprint={b['slug']}">
        <span class="bp-convert-label">Free · Weekly Brief</span>
        <h3>Ask DeployReady</h3>
        <p>Stuck on your version of this architecture? Send your question. We answer the most useful ones in depth, anonymised, every week.</p>
        <span class="bp-convert-cta">Ask a question →</span>
      </a>
    </aside>
  </div>
</main>

<section class="bp-related">
  <div class="container">
    <h2>Related blueprints</h2>
    <div class="bph-grid">{related_html}</div>
  </div>
</section>
"""
    title = f"{b['title']}: Reference Architecture | DeployReady"
    desc = b["summary"][:155].rsplit(" ", 1)[0] + "…"
    write(f"blueprints/{b['slug']}/index.html", head(title, desc, path, schema, "article") + nav("blueprints") + body + footer())


def page_ask():
    options = '<option value="" disabled selected>Choose one…</option>' + "".join(f"<option>{e(o)}</option>" for o in BOTTLENECKS)
    checks = "".join(f"<li>{d}</li>" for d in ASK_DELIVERABLES)
    titles = {b["slug"]: b["title"] for b in BLUEPRINTS}
    schema = {"@context": "https://schema.org", "@type": "WebPage", "name": "Ask DeployReady",
              "url": f"{SITE}/ask/", "publisher": {"@type": "Organization", "name": "DeployReady"}}
    body = f"""<header class="page-hero ask-hero">
  <div class="container">
    <span class="ask-badge">Free · Answered in the Weekly Brief</span>
    <h1>Stuck Between Pilot and Production? <em>Ask DeployReady.</em></h1>
    <p class="lede">Send us your AI use case, stack and bottleneck. Every week we pick the most useful questions and answer them in depth, anonymised, in the Weekly Deployment Brief.</p>
  </div>
</header>

<main class="ask-body">
  <div class="container">
    <div class="ask-context" id="askContext" hidden></div>
    <div class="ask-grid">
      <aside class="ask-offer">
        <div class="ask-offer-price"><strong>Free</strong><span>no payment, no sales call</span></div>
        <h2>What to expect</h2>
        <ul class="ask-checks light">{checks}</ul>
        <h3>How it works</h3>
        <ol class="ask-steps">
          <li><strong>Share your context.</strong> Use case, stack, bottleneck and your specific question.</li>
          <li><strong>We read every question.</strong> Each week we pick the ones other teams will learn most from.</li>
          <li><strong>Read the answer.</strong> It's published, anonymised, in the Weekly Deployment Brief.</li>
        </ol>
      </aside>

      <form class="ask-form" id="askForm" novalidate>
        <h2>Ask your question</h2>
        <label class="hp" aria-hidden="true">Leave empty<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off"/></label>
        <input type="hidden" name="score"/><input type="hidden" name="blueprint"/><input type="hidden" name="source"/>
        <label>Use case / industry
          <input type="text" name="use_case" required maxlength="200" placeholder="e.g. Claims triage agent for a mid-size health insurer"/></label>
        <label>Current stack &amp; models
          <input type="text" name="stack" required maxlength="300" placeholder="e.g. Azure OpenAI, LangGraph, Postgres + pgvector, Salesforce"/></label>
        <label>Primary bottleneck
          <select name="bottleneck" required>{options}</select></label>
        <label>Specific question
          <textarea name="question" rows="6" required placeholder="What decision are you trying to make, and what have you tried so far?"></textarea>
          <span class="word-count" id="wordCount" aria-live="polite">0 / 300 words</span></label>
        <label>Work email
          <input type="email" name="email" required autocomplete="email" placeholder="you@company.com"/></label>
        <label class="ask-optin"><input type="checkbox" name="subscribe"/> <span>Also send me the Weekly Deployment Brief, where answers are published. Unsubscribe anytime.</span></label>
        <button class="btn-primary ask-submit" type="submit">Send my question</button>
        <p class="ask-msg" id="askMsg" role="status"></p>
        <p class="ask-disclaimer">{e(DISCLAIMER)}</p>
        <p class="ask-privacy">By sending, you agree we may publish an anonymised version of your question and our answer. We never publish your name, email or company. Please don't include credentials, secrets or personal data.</p>
      </form>

      <div class="ask-done" id="askDone" hidden>
        <h2>Question received.</h2>
        <p id="askDoneText"></p>
      </div>
    </div>
  </div>
</main>

<section class="tk-faq">
  <div class="container">
    <h2>Questions</h2>
    <dl>
      <dt>Is it really free?</dt>
      <dd>Yes. There's no payment and no sales call. We answer questions in public because one good answer helps many teams facing the same problem.</dd>
      <dt>Will every question be answered?</dt>
      <dd>We read every submission, but we can't answer each one individually. Each week we pick the questions other teams will learn most from. Common themes also shape our blueprints and toolkits.</dd>
      <dt>Will my company be named?</dt>
      <dd>No. We remove names, companies and anything identifying before publishing. If we need to clarify something, we may email you first.</dd>
      <dt>What makes a good question?</dt>
      <dd>A specific decision or blocker: "Should our claims agent use one model with tools, or a supervisor with workers?" works better than "Review our AI strategy."</dd>
      <dt>Is this a substitute for an implementation partner or a compliance review?</dt>
      <dd>No. It's general, educational guidance on architecture and approach. See the disclaimer above.</dd>
    </dl>
  </div>
</section>
"""
    scripts = (f"<script>window.DR_BLUEPRINT_TITLES={json.dumps(titles, ensure_ascii=False)};</script>\n"
               '<script src="/assets/js/ask.js" defer></script>\n')
    title = "Ask DeployReady: Free Answers to Your AI Production Questions | DeployReady"
    desc = "Stuck between pilot and production? Send your AI use case, stack and bottleneck. We answer the most useful questions in depth, anonymised, in the Weekly Deployment Brief. Free."
    write("ask/index.html", head(title, desc, "/ask/", schema) + nav() + body + footer(scripts))


# ──────────────────────────────────────────────────── homepage injection ──

def home_blueprints():
    cards = ""
    for slug in HOME_FEATURED:
        b = BY_SLUG[slug]
        cards += f"""      <a class="bp-card" href="/blueprints/{b['slug']}/">
        <div class="bp-sector">{e(b['category'])}</div>
        <div class="bp-badges">{badges(b, dark=True)}</div>
        <h3 class="display">{e(b['title'])}</h3>
        <p>{e(b['summary'].split('. ')[0].rstrip('.'))}.</p>
        <span class="bp-link">View Reference Architecture</span>
      </a>
"""
    return f"""<div class="bp-grid">
{cards}    </div>
    <div class="bp-footer"><a href="/blueprints/">Explore all {len(BLUEPRINTS)} blueprints</a></div>"""


def inject(text, name, block):
    pat = re.compile(rf"(<!-- {name}:START -->)(.*?)(<!-- {name}:END -->)", re.S)
    if not pat.search(text):
        raise SystemExit(f"index.html is missing the <!-- {name}:START/END --> markers")
    return pat.sub(lambda m: f"{m.group(1)}\n{block}\n{m.group(3)}", text)


def update_home():
    p = ROOT / "index.html"
    t = p.read_text(encoding="utf-8")
    t = inject(t, "BLUEPRINTS", "    " + home_blueprints())
    t = inject(t, "ASK", ask_card("source=homepage"))
    p.write_text(t, encoding="utf-8")
    print("  updated index.html (blueprint preview, ask card)")


def sitemap():
    urls = ["/", "/radar/", "/blueprints/"] + [f"/blueprints/{b['slug']}/" for b in BLUEPRINTS] + [
        "/ask/", "/toolkits/", "/about/"]
    body = "".join(f"  <url><loc>{SITE}{u}</loc><lastmod>2026-12-08</lastmod></url>\n" for u in urls)
    write("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{body}</urlset>\n')


def main():
    for b in BLUEPRINTS:
        assert b["category"] in CATEGORIES, b["slug"]
        assert set(STAGES) <= set(b["diagram"]) and "Observability" in b["diagram"], b["slug"]
        assert len(b["use"]) == len(b["avoid"]) and len(b["failures"]) == 3, b["slug"]
    print("Building pages…")
    page_hub()
    for b in BLUEPRINTS:
        page_detail(b)
    page_ask()
    update_home()
    sitemap()
    print("Done.")


if __name__ == "__main__":
    main()
