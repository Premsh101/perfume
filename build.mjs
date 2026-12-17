// Static site generator — no dependencies. `node build.mjs` → ./dist
import { mkdirSync, rmSync, writeFileSync, cpSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";
import { site, oils, pillars, process as steps, industries, faqs } from "./src/data.mjs";
import { stillSVG, bottleSVG, radarSVG, seasonStrip, icon, logoMark, faviconSVG, sprigSVG } from "./src/art.mjs";

const OUT = "dist";
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const brandFull = `${site.brand} ${site.brandSuffix}`.trim();
const year = new Date().getFullYear();

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync("src/images", join(OUT, "images"), { recursive: true });

// Fingerprint CSS/JS for long-lived caching.
function asset(src, dest) {
  const body = readFileSync(src);
  const hash = createHash("sha256").update(body).digest("hex").slice(0, 10);
  const name = dest.replace(/(\.\w+)$/, `.${hash}$1`);
  mkdirSync(dirname(join(OUT, name)), { recursive: true });
  writeFileSync(join(OUT, name), body);
  return "/" + name;
}
const CSS = asset("src/css/site.css", "assets/site.css");
const JS = asset("src/js/site.js", "assets/site.js");
writeFileSync(join(OUT, "favicon.svg"), faviconSVG);

// ── helpers ────────────────────────────────────────────────────────────────
const LICENSES = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};
const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

function picture(img, { sizes = "100vw", cls = "", eager = false } = {}) {
  const base = `/images/${img.src}`;
  const srcset = img.single ? `${base}-lg.webp ${img.w}w` : `${base}-sm.webp ${Math.round(img.w / 2)}w, ${base}-lg.webp ${img.w}w`;
  return `<img class="${cls}" src="${base}-lg.webp" srcset="${srcset}" sizes="${sizes}" width="${img.w}" height="${img.h}" alt="${esc(img.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
const oilUrl = (o) => `/oils/${o.slug}/`;
const waLink = (text) => `https://wa.me/${site.contact.whatsappE164}?text=${encodeURIComponent(text)}`;
const btn = (href, label, cls = "btn") => `<a class="${cls}" href="${href}">${label}${icon("arrow", "icon btn__arrow")}</a>`;

const NAV = [
  { href: "/oils/", label: "Our Oils", children: oils.map((o) => ({ href: oilUrl(o), label: o.name, sub: o.botanical.split(" (")[0] })) },
  { href: "/sourcing/", label: "Where We Source" },
  { href: "/why-us/", label: "Why Us" },
  { href: "/contact/", label: "Connect" },
];

function header(path) {
  const active = (href) => (path === href || (href !== "/" && path.startsWith(href)) ? ' aria-current="page"' : "");
  return `<a class="skip" href="#main">Skip to content</a>
<header class="hdr" data-hdr>
  <div class="hdr__in wrap">
    <a class="logo" href="/" aria-label="${esc(brandFull)} home">${logoMark()}<span class="logo__txt"><span class="logo__name">${esc(site.brand)}</span><span class="logo__sub">${esc(site.descriptor)}</span></span></a>
    <nav class="nav" aria-label="Main" data-nav>
      <ul class="nav__list">
        ${NAV.map((n) => n.children
          ? `<li class="nav__item has-sub"><a href="${n.href}"${active(n.href)}>${n.label}</a>
            <button class="nav__subtoggle" aria-expanded="false" aria-label="Show oils">${icon("plus")}</button>
            <ul class="nav__sub">${n.children.map((c) => `<li><a href="${c.href}"${active(c.href)}><span>${c.label}</span><em>${esc(c.sub)}</em></a></li>`).join("")}</ul></li>`
          : `<li class="nav__item"><a href="${n.href}"${active(n.href)}>${n.label}</a></li>`).join("")}
      </ul>
      <a class="btn btn--sm nav__cta" href="/contact/">Request a sample</a>
    </nav>
    <button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Open menu" data-burger><span></span><span></span><span></span></button>
  </div>
</header>`;
}

function footer() {
  const c = site.contact;
  return `<footer class="ftr">
  <div class="wrap ftr__grid">
    <div class="ftr__brand">
      <a class="logo logo--light" href="/">${logoMark()}<span class="logo__txt"><span class="logo__name">${esc(site.brand)}</span><span class="logo__sub">${esc(site.descriptor)}</span></span></a>
      <p>${esc(site.tagline)} Manufacturers of nagarmotha, mehendi, kewra and oud oils & attars.</p>
    </div>
    <div><h2 class="ftr__h">Oils</h2><ul>${oils.map((o) => `<li><a href="${oilUrl(o)}">${o.name}</a></li>`).join("")}</ul></div>
    <div><h2 class="ftr__h">Company</h2><ul><li><a href="/sourcing/">Where we source</a></li><li><a href="/why-us/">Why us</a></li><li><a href="/contact/">Connect with us</a></li><li><a href="/credits/">Image credits</a></li></ul></div>
    <div><h2 class="ftr__h">Reach us</h2><ul class="ftr__contact">
      <li>${icon("mail")}<a href="mailto:${c.email}">${esc(c.email)}</a></li>
      <li>${icon("phone")}<a href="tel:${c.phoneE164}">${esc(c.phoneDisplay)}</a></li>
      <li>${icon("pin")}<span>${c.addressLines.map(esc).join("<br>")}</span></li>
    </ul></div>
  </div>
  <div class="wrap ftr__base">
    <p>© ${year} ${esc(brandFull)}. All rights reserved.</p>
    ${site.registrations.length ? `<p>${site.registrations.map((r) => `${esc(r.label)}: ${esc(r.value)}`).join(" · ")}</p>` : ""}
  </div>
</footer>
<a class="wa-fab" href="${waLink(`Hello ${brandFull}, I'd like to enquire about your essential oils.`)}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${icon("chat")}</a>`;
}

function layout({ path, title, description, body, image = "/images/kewra-coast-lg.webp", jsonld = [], bodyClass = "" }) {
  const fullTitle = path === "/" ? `${brandFull} — ${site.descriptor} Manufacturer, India` : `${title} | ${brandFull}`;
  const canonical = site.url.replace(/\/$/, "") + path;
  const org = {
    "@context": "https://schema.org", "@type": "Organization", name: brandFull, url: site.url,
    email: site.contact.email, telephone: site.contact.phoneE164, logo: site.url.replace(/\/$/, "") + "/favicon.svg",
    description: site.tagline,
  };
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0f2e22">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(brandFull)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url.replace(/\/$/, "")}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Manrope:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="${CSS}">
<script src="${JS}"></script>
${[org, ...jsonld].map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body class="${bodyClass}">
${header(path)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>`;
}

function pageHero({ eyebrow, title, lead, art = "", cls = "" }) {
  return `<section class="phero ${cls}">
  <div class="wrap phero__in">
    <div class="phero__txt">
      <p class="eyebrow" data-reveal>${eyebrow}</p>
      <h1 class="display" data-reveal>${title}</h1>
      ${lead ? `<p class="lead" data-reveal>${lead}</p>` : ""}
    </div>
    ${art ? `<div class="phero__art" data-reveal>${art}</div>` : ""}
  </div>
  <div class="phero__fade" aria-hidden="true"></div>
</section>`;
}

function ctaBand(text = "Evaluating oils for a formulation or a new range?", sub = "Tell us what you're making. We'll suggest grades and arrange samples.", oil = "") {
  return `<section class="cta-band">
  <div class="wrap cta-band__in" data-reveal>
    <div>${sprigSVG("sprig sprig--gold")}<h2 class="h2">${text}</h2><p>${sub}</p></div>
    <div class="cta-band__btns">
      ${btn(`/contact/${oil ? `?oil=${oil}` : ""}`, "Send an enquiry", "btn btn--gold")}
      <a class="btn btn--ghost-light" href="${waLink(`Hello ${brandFull}, I'd like to enquire${oil ? ` about ${oils.find((o) => o.slug === oil)?.name}` : ""}.`)}" target="_blank" rel="noopener">${icon("chat")} WhatsApp us</a>
    </div>
  </div>
</section>`;
}

function oilCard(o, i) {
  return `<article class="oilcard" style="--accent:${o.accent};--oil:${o.colour}" data-reveal>
  <a class="oilcard__link" href="${oilUrl(o)}" aria-label="${o.name} — ${esc(o.teaser)}">
    <div class="oilcard__media">${picture(o.images.hero, { sizes: "(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw", cls: "oilcard__img" })}
      <div class="oilcard__bottle">${bottleSVG({ colour: o.colour, id: `oc${i}` })}</div>
    </div>
    <div class="oilcard__body">
      <p class="oilcard__bot">${esc(o.botanical.split(" (")[0])}</p>
      <h3 class="oilcard__name">${o.name}</h3>
      <p class="oilcard__teaser">${esc(o.teaser)}</p>
      <ul class="chips">${o.aroma.slice(0, 3).map((a) => `<li>${a}</li>`).join("")}</ul>
      <span class="oilcard__more">Explore ${o.name} ${icon("arrow")}</span>
    </div>
  </a>
</article>`;
}

function pillarGrid(list = pillars) {
  return `<div class="pillars">${list.map((p) => `<article class="pillar" data-reveal><span class="pillar__ic">${icon(p.icon)}</span><h3>${p.title}</h3><p>${p.body}</p></article>`).join("")}</div>`;
}

function processRail() {
  return `<ol class="rail">${steps.map((s) => `<li class="rail__step" data-reveal><span class="rail__n">${s.step}</span><h3>${s.title}</h3><p>${s.body}</p></li>`).join("")}</ol>`;
}

function faqList(list = faqs) {
  return `<div class="faq">${list.map((f) => `<details class="faq__item" data-reveal><summary><span>${f.q}</span>${icon("plus")}</summary><p>${f.a}</p></details>`).join("")}</div>`;
}

// ── pages ──────────────────────────────────────────────────────────────────
const pages = [];

// HOME
pages.push({
  path: "/",
  title: "Home",
  description: `${brandFull} manufactures traditional Indian essential oils and attars — nagarmotha, mehendi, kewra and oud — distilled close to where each botanical grows.`,
  body: `
<section class="hero">
  <div class="hero__bg" aria-hidden="true"><span class="orb orb--1"></span><span class="orb orb--2"></span><span class="orb orb--3"></span></div>
  <div class="wrap hero__in">
    <div class="hero__txt">
      <p class="eyebrow eyebrow--light" data-reveal>Manufacturers · ${esc(site.descriptor)}</p>
      <h1 class="display display--xl" data-reveal>India's rarest scents, <em>distilled at the source.</em></h1>
      <p class="lead lead--light" data-reveal>From the marshes where nagarmotha grows to the kewra coast of Odisha and the agarwood gardens of Assam — we distil traditional Indian essential oils and attars in small, carefully watched batches.</p>
      <div class="hero__btns" data-reveal>
        ${btn("/oils/", "Explore our oils", "btn btn--gold")}
        <a class="btn btn--ghost-light" href="/contact/">Request a sample</a>
      </div>
      <ul class="hero__facts" data-reveal>
        <li><strong>4</strong><span>Signature oils</span></li>
        <li><strong>4</strong><span>Indian source regions</span></li>
        <li><strong>B2B</strong><span>Samples to bulk</span></li>
      </ul>
    </div>
    <div class="hero__art" data-reveal>
      <div class="quartet">${oils.map((o, i) => `<a class="quartet__b" href="${oilUrl(o)}" style="--i:${i};--oil:${o.colour}" aria-label="${o.name}">${bottleSVG({ colour: o.colour, id: `hq${i}`, label: o.name })}<span>${o.name}</span></a>`).join("")}</div>
      <p class="hero__cap">Pure oils &amp; attars for perfumers, attar and incense makers.</p>
    </div>
  </div>
  <div class="marquee" aria-hidden="true"><div class="marquee__track">${Array(2).fill(oils.map((o) => `<span>${o.name}</span><span class="marquee__dot">✦</span><span class="marquee__bot">${o.botanical.split(" (")[0]}</span><span class="marquee__dot">✦</span>`).join("")).join("")}</div></div>
</section>

<section class="sec">
  <div class="wrap">
    <header class="sec__hd" data-reveal>
      <p class="eyebrow">The collection</p>
      <h2 class="h2">Four botanicals. Four landscapes. <em>One standard.</em></h2>
      <p class="sec__lead">Each oil has its own page with aroma profile, specifications, forms available and where it comes from.</p>
    </header>
    <div class="oilgrid">${oils.map(oilCard).join("")}</div>
  </div>
</section>

<section class="sec sec--cream craft">
  <div class="wrap craft__in">
    <div class="craft__txt">
      <p class="eyebrow" data-reveal>Our craft</p>
      <h2 class="h2" data-reveal>Slow distillation, the way Indian perfumers have always worked.</h2>
      <p data-reveal>Attars are made in copper degs over a gentle fire. Fragrant vapour travels through a bamboo pipe into a receiver of base oil, cooled in water, and the cycle is repeated until the attar is rich and rounded. For pure oils we use steam and hydro-distillation, matched to each material.</p>
      <p data-reveal>It's slower than industrial extraction. It's also why our oils smell the way they should.</p>
      ${btn("/why-us/", "How we work", "btn btn--outline")}
    </div>
    <div class="craft__art" data-reveal>${stillSVG({ id: "cstill" })}</div>
  </div>
  <div class="wrap">${processRail()}</div>
</section>

<section class="sec sec--forest sourcing-teaser">
  <div class="wrap">
    <header class="sec__hd sec__hd--light" data-reveal>
      <p class="eyebrow eyebrow--light">Where we source</p>
      <h2 class="h2">Every oil starts in a place.</h2>
      <p class="sec__lead">We source each botanical from the region best known for it, and distil as close to the harvest as we can.</p>
    </header>
    <ol class="regions">
      ${oils.map((o, i) => `<li class="region" data-reveal style="--accent:${o.accent}">
        <span class="region__n">0${i + 1}</span>
        <h3>${esc(o.origin)}</h3>
        <p><a href="${oilUrl(o)}">${o.name}</a> · ${esc(o.partUsed.toLowerCase())}</p>
        <p class="region__season">${icon("clock")} ${esc(o.seasonLabel)}</p>
      </li>`).join("")}
    </ol>
    <div class="center">${btn("/sourcing/", "Explore our sourcing", "btn btn--ghost-light")}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <header class="sec__hd" data-reveal>
      <p class="eyebrow">Why buyers choose us</p>
      <h2 class="h2">A manufacturer, <em>not a middleman.</em></h2>
    </header>
    ${pillarGrid()}
  </div>
</section>

<section class="sec sec--sage">
  <div class="wrap industries">
    <div data-reveal><p class="eyebrow">Who we supply</p><h2 class="h2">Made for the people who make fragrance.</h2></div>
    <ul class="industries__list">${industries.map((x) => `<li data-reveal>${icon("leaf")}<span>${x}</span></li>`).join("")}</ul>
  </div>
</section>

${ctaBand()}
`,
});

// OILS INDEX
pages.push({
  path: "/oils/",
  title: "Our Oils",
  description: "Nagarmotha, mehendi, kewra and oud — traditional Indian essential oils and attars from source-region distillation.",
  body: `${pageHero({ eyebrow: "Our oils", title: "The collection", lead: "Four traditional Indian aromatics, each distilled close to where it grows and available as pure oils, attars and compounds." })}
<section class="sec sec--tight">
  <div class="wrap">
    <div class="oilgrid">${oils.map(oilCard).join("")}</div>
  </div>
</section>
<section class="sec sec--cream">
  <div class="wrap">
    <header class="sec__hd" data-reveal><p class="eyebrow">At a glance</p><h2 class="h2">Compare our oils</h2></header>
    <div class="tablewrap" data-reveal><table class="spec spec--compare">
      <thead><tr><th scope="col">Oil</th><th scope="col">Botanical</th><th scope="col">Part used</th><th scope="col">Method</th><th scope="col">Aroma</th><th scope="col">Origin</th></tr></thead>
      <tbody>${oils.map((o) => `<tr><th scope="row"><a href="${oilUrl(o)}"><span class="swatch" style="--oil:${o.colour}"></span>${o.name}</a></th><td><em>${esc(o.botanical)}</em></td><td>${esc(o.partUsed)}</td><td>${esc(o.method)}</td><td>${o.aroma.slice(0, 3).join(", ")}</td><td>${esc(o.origin)}</td></tr>`).join("")}</tbody>
    </table></div>
  </div>
</section>
${ctaBand()}`,
});

// OIL PAGES
oils.forEach((o, idx) => {
  const others = oils.filter((x) => x !== o);
  pages.push({
    path: oilUrl(o),
    title: `${o.name} Oil & Attar Manufacturer`,
    description: `${o.name} (${o.botanical.split(" (")[0]}) oil and attar manufacturer in India. ${o.teaser} ${o.method} · ${o.origin}.`,
    image: `/images/${o.images.hero.src}-lg.webp`,
    bodyClass: "page-oil",
    jsonld: [{
      "@context": "https://schema.org", "@type": "Product", name: `${o.name} Oil`, alternateName: o.altNames.split(" · "),
      description: o.intro, image: site.url.replace(/\/$/, "") + `/images/${o.images.hero.src}-lg.webp`,
      brand: { "@type": "Brand", name: brandFull }, category: "Essential oil",
      additionalProperty: [
        { "@type": "PropertyValue", name: "Botanical name", value: o.botanical },
        { "@type": "PropertyValue", name: "Extraction", value: o.method },
        { "@type": "PropertyValue", name: "Origin", value: o.origin },
      ],
    }, {
      "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Our Oils", item: site.url.replace(/\/$/, "") + "/oils/" },
        { "@type": "ListItem", position: 3, name: o.name, item: site.url.replace(/\/$/, "") + oilUrl(o) },
      ],
    }],
    body: `
<section class="ohero" style="--accent:${o.accent};--oil:${o.colour}">
  <div class="ohero__media">${picture(o.images.hero, { sizes: "(min-width: 960px) 55vw, 100vw", cls: "ohero__img", eager: true })}</div>
  <div class="ohero__veil" aria-hidden="true"></div>
  <div class="wrap ohero__in">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/oils/">Our oils</a><span>/</span><span aria-current="page">${o.name}</span></nav>
    <p class="eyebrow eyebrow--light" data-reveal>${esc(o.altNames)}</p>
    <h1 class="display display--xl" data-reveal>${o.name}</h1>
    <p class="ohero__bot" data-reveal><em>${esc(o.botanical)}</em> · ${esc(o.family)}</p>
    <p class="lead lead--light" data-reveal>${esc(o.headline)}</p>
    <div class="hero__btns" data-reveal>
      ${btn(`/contact/?oil=${o.slug}`, `Enquire about ${o.name}`, "btn btn--gold")}
      <a class="btn btn--ghost-light" href="#profile">Aroma profile</a>
    </div>
  </div>
  <div class="ohero__bottle" aria-hidden="true">${bottleSVG({ colour: o.colour, id: "hb", label: o.name, size: "lg" })}</div>
</section>

<section class="facts" style="--accent:${o.accent}">
  <div class="wrap facts__grid">
    ${[["Part used", o.partUsed], ["Extraction", o.method], ["Origin", o.origin], ["Colour", o.colourName]].map(([k, v]) => `<div class="fact" data-reveal><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}
  </div>
</section>

<section class="sec">
  <div class="wrap story">
    <div class="story__lead" data-reveal>
      <p class="eyebrow">About ${o.name}</p>
      <p class="story__intro">${esc(o.intro)}</p>
    </div>
    <div class="story__body">
      ${o.story.map((p) => `<p data-reveal>${esc(p)}</p>`).join("")}
      ${o.compliance ? `<aside class="note" data-reveal>${icon("globe")}<p>${esc(o.compliance)}</p></aside>` : ""}
    </div>
    ${o.images.detail ? `<figure class="story__fig" data-reveal>${picture(o.images.detail, { sizes: "(min-width: 960px) 30vw, 90vw", cls: "story__img" })}<figcaption>${esc(o.images.detail.alt)}</figcaption></figure>` : ""}
  </div>
</section>

<section class="sec sec--cream" id="profile" style="--accent:${o.accent}">
  <div class="wrap profile">
    <div class="profile__chart" data-reveal>${radarSVG(o.profile, { accent: o.accent, id: `r-${o.slug}`, title: `${o.name} aroma profile` })}</div>
    <div class="profile__txt">
      <p class="eyebrow" data-reveal>Aroma profile</p>
      <h2 class="h2" data-reveal>${o.aroma.slice(0, 2).join(", ")} <em>&amp; ${o.aroma[2].toLowerCase()}.</em></h2>
      <ul class="chips chips--lg" data-reveal>${o.aroma.map((a) => `<li>${a}</li>`).join("")}</ul>
      <dl class="pyramid" data-reveal>
        <div><dt>Top</dt><dd>${esc(o.notes.top)}</dd></div>
        <div><dt>Heart</dt><dd>${esc(o.notes.heart)}</dd></div>
        <div><dt>Base</dt><dd>${esc(o.notes.base)}</dd></div>
      </dl>
      <div class="seasonbox" data-reveal><h3 class="h4">${icon("clock")} Season</h3>${seasonStrip(o.season, o.accent)}<p class="muted">${esc(o.seasonLabel)}</p></div>
    </div>
  </div>
</section>

<section class="sec" style="--accent:${o.accent};--oil:${o.colour}">
  <div class="wrap">
    <header class="sec__hd" data-reveal><p class="eyebrow">Available as</p><h2 class="h2">${o.name}, in the form you need.</h2></header>
    <div class="forms">${o.forms.map((f, i) => `<article class="form-card" data-reveal>${bottleSVG({ colour: o.colour, id: `f${i}`, size: "sm" })}<h3>${f.name}</h3><p>${f.note}</p><a class="link" href="/contact/?oil=${o.slug}&amp;form=${encodeURIComponent(f.name)}">Ask for a sample ${icon("arrow")}</a></article>`).join("")}</div>
    <div class="usespec">
      <div data-reveal>
        <h3 class="h3">Where it's used</h3>
        <ul class="ticks">${o.uses.map((u) => `<li>${icon("check")}${u}</li>`).join("")}</ul>
      </div>
      <div data-reveal>
        <h3 class="h3">Specifications</h3>
        <table class="spec"><tbody>
          <tr><th scope="row">Botanical name</th><td><em>${esc(o.botanical)}</em></td></tr>
          <tr><th scope="row">Family</th><td>${esc(o.family)}</td></tr>
          <tr><th scope="row">Part used</th><td>${esc(o.partUsed)}</td></tr>
          <tr><th scope="row">Extraction</th><td>${esc(o.method)}</td></tr>
          <tr><th scope="row">Appearance</th><td>${esc(o.colourName)}</td></tr>
          <tr><th scope="row">Odour</th><td>${o.aroma.join(", ")}</td></tr>
          <tr><th scope="row">Origin</th><td>${esc(o.origin)}</td></tr>
          <tr><th scope="row">Packing</th><td>From sample vials to bulk containers — on request</td></tr>
        </tbody></table>
        <p class="muted small">Lot-specific documentation is shared with each order. Values above describe typical material.</p>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--forest sec--tight">
  <div class="wrap source-strip" data-reveal>
    <div>
      <p class="eyebrow eyebrow--light">Where we source ${o.name}</p>
      <h2 class="h2">${esc(o.origin)}</h2>
      <p>${esc(o.story[0])}</p>
    </div>
    ${btn("/sourcing/#" + o.slug, "See our sourcing", "btn btn--ghost-light")}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <header class="sec__hd" data-reveal><p class="eyebrow">Explore more</p><h2 class="h2">Other oils in the collection</h2></header>
    <div class="oilgrid oilgrid--3">${others.map((x) => oilCard(x, oils.indexOf(x) + 10 * (idx + 1))).join("")}</div>
    <p class="credits-inline">Photos: ${o.credits.map((c) => `<a href="${commons(c.file)}" rel="noopener">${esc(c.note)}</a> by ${esc(c.author)}, <a href="${LICENSES[c.license]}" rel="noopener license">${c.license}</a>`).join("; ")}, via Wikimedia Commons.</p>
  </div>
</section>

${ctaBand(`Interested in ${o.name}?`, "Share your application and quantity — we'll recommend a grade and send samples.", o.slug)}
`,
  });
});

// SOURCING
pages.push({
  path: "/sourcing/",
  title: "Where We Source",
  description: "Where our nagarmotha, mehendi, kewra and oud come from — the Indian regions, seasons and growers behind each oil.",
  body: `${pageHero({ eyebrow: "Where we source", title: "Every oil begins <em>in a landscape.</em>", lead: "We source each botanical from the region best known for it, work with the same growers and collectors season after season, and distil as close to the harvest as we can." })}
<section class="sec sec--tight">
  <div class="wrap principles">
    ${[["leaf", "Right place", "Each material comes from the region where it grows best — not wherever is cheapest that week."], ["clock", "Right time", "We plan distillation around harvest seasons, so material is processed at its freshest."], ["trace", "Right record", "Source region and distillation date travel with every lot number."]].map(([i, t, b]) => `<article class="principle" data-reveal>${icon(i)}<h3>${t}</h3><p>${b}</p></article>`).join("")}
  </div>
</section>
${oils.map((o, i) => `
<section class="sec origin ${i % 2 ? "origin--flip" : ""} ${i % 2 ? "sec--cream" : ""}" id="${o.slug}" style="--accent:${o.accent};--oil:${o.colour}">
  <div class="wrap origin__in">
    <figure class="origin__media" data-reveal>${picture(o.images.hero, { sizes: "(min-width: 960px) 50vw, 100vw", cls: "origin__img" })}<span class="origin__tag">${o.name}</span></figure>
    <div class="origin__txt">
      <p class="eyebrow" data-reveal>0${i + 1} · ${o.name}</p>
      <h2 class="h2" data-reveal>${esc(o.origin)}</h2>
      ${o.story.map((p) => `<p data-reveal>${esc(p)}</p>`).join("")}
      <dl class="origin__meta" data-reveal>
        <div><dt>Material</dt><dd>${esc(o.partUsed)}</dd></div>
        <div><dt>Method</dt><dd>${esc(o.method)}</dd></div>
      </dl>
      <div class="seasonbox" data-reveal>${seasonStrip(o.season, o.accent)}<p class="muted">${esc(o.seasonLabel)}</p></div>
      ${btn(oilUrl(o), `Discover ${o.name}`, "btn btn--outline")}
    </div>
  </div>
</section>`).join("")}
<section class="sec sec--forest">
  <div class="wrap trace">
    <div class="trace__txt">
      <p class="eyebrow eyebrow--light" data-reveal>Traceability</p>
      <h2 class="h2" data-reveal>From field to drum, every lot tells its story.</h2>
      <p data-reveal>Each batch is assigned a lot number the moment it leaves the still. That number links to its source region, harvest window, distillation date and test record — and a reference sample we keep, so we can always answer your questions about what you received.</p>
    </div>
    <div class="label-card" data-reveal aria-label="Illustrative example of a lot label">
      <p class="label-card__tag">Illustrative lot label</p>
      <div class="label-card__hd">${logoMark()}<div><strong>${esc(brandFull)}</strong><span>${esc(site.descriptor)}</span></div></div>
      <dl>
        <div><dt>Product</dt><dd>Kewra Attar</dd></div>
        <div><dt>Botanical</dt><dd><em>Pandanus odorifer</em></dd></div>
        <div><dt>Source</dt><dd>Ganjam, Odisha</dd></div>
        <div><dt>Lot no.</dt><dd>KW-YYMM-NN</dd></div>
        <div><dt>Distilled</dt><dd>MM / YYYY</dd></div>
        <div><dt>Net</dt><dd>— kg</dd></div>
      </dl>
    </div>
  </div>
</section>
${ctaBand("Want to know exactly where your oil comes from?", "Ask us about any lot — we'll tell you its story.")}`,
});

// WHY US
pages.push({
  path: "/why-us/",
  title: "Why Us",
  description: "Why perfumers, attar makers and incense manufacturers choose us: source-region distillation, traditional craft, lot traceability and samples before you buy.",
  body: `${pageHero({ eyebrow: "Why us", title: "Made by people who <em>make the oil.</em>", lead: "When you buy from us, you're buying from the still — not from a chain of traders. That means fresher material, honest answers and oil that matches the sample you approved.", art: stillSVG({ id: "wstill" }) })}
<section class="sec sec--tight">
  <div class="wrap">${pillarGrid()}</div>
</section>
<section class="sec sec--cream">
  <div class="wrap">
    <header class="sec__hd" data-reveal><p class="eyebrow">Our process</p><h2 class="h2">Six steps, <em>no shortcuts.</em></h2></header>
    ${processRail()}
  </div>
</section>
<section class="sec">
  <div class="wrap compare">
    <header class="sec__hd" data-reveal><p class="eyebrow">The difference</p><h2 class="h2">Buying direct from a manufacturer</h2></header>
    <div class="tablewrap" data-reveal><table class="spec spec--vs">
      <thead><tr><th scope="col"></th><th scope="col">${esc(brandFull)}</th><th scope="col">Typical trading chain</th></tr></thead>
      <tbody>
        ${[["Who distils the oil", "We do, at our own units", "Often unknown"], ["Distance from harvest", "Distilled close to source", "Material may travel for days"], ["Traceability", "Lot number linked to source & date", "Limited"], ["Samples", "Representative of the bulk lot", "May differ from supply"], ["Custom blends & private label", "Yes", "Rarely"], ["Direct technical conversation", "With the people who make it", "Through intermediaries"]].map(([a, b, c]) => `<tr><th scope="row">${a}</th><td class="yes">${icon("check")}${b}</td><td class="no">${c}</td></tr>`).join("")}
      </tbody>
    </table></div>
  </div>
</section>
<section class="sec sec--sage">
  <div class="wrap industries">
    <div data-reveal><p class="eyebrow">Who we supply</p><h2 class="h2">Partners across the fragrance world.</h2></div>
    <ul class="industries__list">${industries.map((x) => `<li data-reveal>${icon("leaf")}<span>${x}</span></li>`).join("")}</ul>
  </div>
</section>
<section class="sec">
  <div class="wrap faqwrap">
    <header class="sec__hd" data-reveal><p class="eyebrow">Questions</p><h2 class="h2">Frequently asked</h2></header>
    ${faqList()}
  </div>
</section>
${ctaBand()}`,
});

// CONTACT
const c = site.contact;
pages.push({
  path: "/contact/",
  title: "Connect With Us",
  description: `Contact ${brandFull} for samples, bulk pricing and export enquiries on nagarmotha, mehendi, kewra and oud oils and attars.`,
  body: `${pageHero({ eyebrow: "Connect with us", title: "Let's talk <em>about your fragrance.</em>", lead: "Samples, bulk quotes, custom blends or export — tell us what you need and we'll get back to you promptly." })}
<section class="sec sec--tight">
  <div class="wrap contact">
    <form class="enquiry" data-enquiry novalidate>
      <h2 class="h3">Send an enquiry</h2>
      <p class="muted">Fields marked * are required. Your enquiry opens in WhatsApp or your email app, ready to send.</p>
      <div class="field-row">
        <label class="field"><span>Your name *</span><input name="name" autocomplete="name" required></label>
        <label class="field"><span>Company</span><input name="company" autocomplete="organization"></label>
      </div>
      <div class="field-row">
        <label class="field"><span>Email *</span><input name="email" type="email" autocomplete="email" required></label>
        <label class="field"><span>Phone / WhatsApp</span><input name="phone" type="tel" autocomplete="tel"></label>
      </div>
      <div class="field-row">
        <label class="field"><span>Country</span><input name="country" autocomplete="country-name" value="India"></label>
        <label class="field"><span>I'm enquiring for</span><select name="purpose"><option>Samples</option><option>Bulk quotation</option><option>Custom blend / private label</option><option>Export order</option><option>Something else</option></select></label>
      </div>
      <fieldset class="field oilpick">
        <legend>Oils of interest</legend>
        ${oils.map((o) => `<label class="oilpick__opt" style="--oil:${o.colour}"><input type="checkbox" name="oils" value="${o.name}" data-slug="${o.slug}"><span><i class="swatch"></i>${o.name}</span></label>`).join("")}
      </fieldset>
      <div class="field-row">
        <label class="field"><span>Form</span><select name="form"><option value="">Any / not sure</option><option>Pure oil</option><option>Attar</option><option>Compound</option><option>Kewra water</option></select></label>
        <label class="field"><span>Approx. quantity</span><input name="qty" placeholder="e.g. 5 kg / month"></label>
      </div>
      <label class="field"><span>Message</span><textarea name="message" rows="4" placeholder="Your application, target notes, packaging needs…"></textarea></label>
      <p class="form-err" role="alert" data-err hidden></p>
      <div class="enquiry__btns">
        <button class="btn btn--gold" type="submit" name="via" value="whatsapp">${icon("chat")} Send via WhatsApp</button>
        <button class="btn btn--outline" type="submit" name="via" value="email">${icon("mail")} Send via email</button>
      </div>
    </form>
    <aside class="contact__side">
      <div class="ccard" data-reveal>
        <h2 class="h4">Direct lines</h2>
        <ul class="clist">
          <li>${icon("mail")}<div><span>Email</span><a href="mailto:${c.email}">${esc(c.email)}</a></div></li>
          <li>${icon("phone")}<div><span>Phone</span><a href="tel:${c.phoneE164}">${esc(c.phoneDisplay)}</a></div></li>
          <li>${icon("chat")}<div><span>WhatsApp</span><a href="${waLink(`Hello ${brandFull}`)}" target="_blank" rel="noopener">Chat with us</a></div></li>
          <li>${icon("clock")}<div><span>Hours</span>${esc(c.hours)}</div></li>
          <li>${icon("pin")}<div><span>Manufacturing unit</span>${c.addressLines.map(esc).join("<br>")}${c.mapUrl ? `<br><a href="${c.mapUrl}" target="_blank" rel="noopener">Open in Maps</a>` : ""}</div></li>
        </ul>
      </div>
      <div class="ccard ccard--forest" data-reveal>
        <h2 class="h4">What happens next</h2>
        <ol class="next">
          <li><strong>We reply</strong> with questions about your application, if any.</li>
          <li><strong>We suggest grades</strong> and share pricing for your quantity.</li>
          <li><strong>We send samples</strong> for you to evaluate.</li>
          <li><strong>You approve</strong> — and we supply matching material.</li>
        </ol>
      </div>
    </aside>
  </div>
</section>
<section class="sec sec--cream">
  <div class="wrap faqwrap">
    <header class="sec__hd" data-reveal><p class="eyebrow">Before you write</p><h2 class="h2">Common questions</h2></header>
    ${faqList()}
  </div>
</section>`,
});

// CREDITS
pages.push({
  path: "/credits/",
  title: "Image Credits",
  description: "Photo credits and licences for images used on this site.",
  body: `${pageHero({ eyebrow: "Credits", title: "Image credits", lead: "Botanical photographs are used under Creative Commons licences via Wikimedia Commons. Illustrations are original to this site." })}
<section class="sec sec--tight"><div class="wrap narrow">
  <ul class="credits">${oils.flatMap((o) => o.credits.map((cr) => `<li><strong>${o.name}</strong> — <a href="${commons(cr.file)}" rel="noopener">${esc(cr.note)}</a> by ${esc(cr.author)}, licensed <a href="${LICENSES[cr.license]}" rel="noopener license">${cr.license}</a>. Resized and recompressed.</li>`)).join("")}</ul>
</div></section>`,
});

// 404
pages.push({
  path: "/404.html",
  out: "404.html",
  title: "Page not found",
  description: "This page could not be found.",
  body: `${pageHero({ eyebrow: "404", title: "This page has <em>evaporated.</em>", lead: "Like the top note of a fine attar, it's gone. Try one of these instead." })}
<section class="sec sec--tight"><div class="wrap"><div class="oilgrid">${oils.map(oilCard).join("")}</div><div class="center">${btn("/", "Back to home", "btn btn--outline")}</div></div></section>`,
});

// ── write ──────────────────────────────────────────────────────────────────
for (const p of pages) {
  const file = p.out ? join(OUT, p.out) : join(OUT, p.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p));
}

const base = site.url.replace(/\/$/, "");
writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.out).map((p) => `  <url><loc>${base}${p.path}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
writeFileSync(join(OUT, "_headers"), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/images/*
  Cache-Control: public, max-age=2592000
`);

console.log(`Built ${pages.length} pages → ${OUT}/`);
