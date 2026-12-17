// Static site generator. `node build.mjs` → ./dist
import { mkdirSync, rmSync, writeFileSync, cpSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";
import { build as bundle } from "esbuild";
import { site, oils, pillars, process as steps, industries, faqs, purity, woodFire, kannauj } from "./src/data.mjs";
import { stillSVG, bottleSVG, woodStillSVG, sealSVG, radarSVG, seasonStrip, icon, logoMark } from "./src/art.mjs";

const OUT = "dist";
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const brandFull = `${site.brand} ${site.brandSuffix}`.trim();
const year = new Date().getFullYear();

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync("src/images", join(OUT, "images"), { recursive: true });

// Fingerprint CSS/JS for long-lived caching.
function asset(src, dest, body = readFileSync(src)) {
  const hash = createHash("sha256").update(body).digest("hex").slice(0, 10);
  const name = dest.replace(/(\.\w+)$/, `.${hash}$1`);
  mkdirSync(dirname(join(OUT, name)), { recursive: true });
  writeFileSync(join(OUT, name), body);
  return "/" + name;
}
const CSS = asset("src/css/site.css", "assets/site.css");
const JS = asset("src/js/site.js", "assets/site.js");
// The 3D distillery (three.js) is bundled on its own and only fetched when the section is near.
const b3d = await bundle({ entryPoints: ["src/js/still3d.js"], bundle: true, minify: true, format: "esm", target: "es2020", write: false, legalComments: "none" });
const JS3D = asset(null, "assets/still3d.js", b3d.outputFiles[0].contents);
cpSync("src/static", OUT, { recursive: true });

// ── helpers ────────────────────────────────────────────────────────────────
const LICENSES = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "Public domain": "https://creativecommons.org/publicdomain/mark/1.0/",
};
const base = site.url.replace(/\/$/, "");
const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

const pad = (n) => String(n).padStart(2, "0");
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function picture(img, { sizes = "100vw", cls = "", eager = false, parallax = "" } = {}) {
  const b = `/images/${img.src}`;
  const srcset = img.single ? `${b}-lg.webp ${img.w}w` : `${b}-sm.webp ${Math.round(img.w / 2)}w, ${b}-lg.webp ${img.w}w`;
  return `<img class="${cls}"${parallax ? ` data-parallax="${parallax}"` : ""} src="${b}-lg.webp" srcset="${srcset}" sizes="${sizes}" width="${img.w}" height="${img.h}" alt="${esc(img.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
const oilUrl = (o) => `/oils/${o.slug}/`;
const waLink = (text) => `https://wa.me/${site.contact.whatsappE164}?text=${encodeURIComponent(text)}`;
const btn = (href, label, cls = "btn") => `<a class="${cls}" href="${href}"><span>${label}</span>${icon("arrow", "icon btn__arrow")}</a>`;
const words = (list) => list.map((w) => `<span>${esc(w)}</span>`).join("");
const flacon = (o, id, { label = true, size = "lg", vapour = true } = {}) =>
  `<div class="flacon flacon--${size}" style="--oil:${o.colour}">${vapour ? `<canvas class="vapour" data-vapour data-colour="${o.accent}" aria-hidden="true"></canvas>` : ""}${bottleSVG({ colour: o.colour, id, label: label ? o.name : "", size })}</div>`;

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
    <a class="logo" href="/" aria-label="${esc(brandFull)} home">${logoMark()}<span class="logo__txt"><span class="logo__name">${esc(site.brand)}</span><span class="logo__sub">${esc(site.brandSuffix)}</span></span></a>
    <nav class="nav" aria-label="Main" data-nav>
      <ul class="nav__list">
        ${NAV.map((n) => n.children
          ? `<li class="nav__item has-sub"><a href="${n.href}"${active(n.href)}>${n.label}</a>
            <button class="nav__subtoggle" aria-expanded="false" aria-label="Show oils">${icon("plus")}</button>
            <ul class="nav__sub">${n.children.map((c) => `<li><a href="${c.href}"${active(c.href)}><span>${c.label}</span><em>${esc(c.sub)}</em></a></li>`).join("")}</ul></li>`
          : `<li class="nav__item"><a href="${n.href}"${active(n.href)}>${n.label}</a></li>`).join("")}
      </ul>
      <a class="btn btn--line btn--sm nav__cta" href="/contact/"><span>Request a sample</span></a>
    </nav>
    <button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Open menu" data-burger><span></span><span></span></button>
  </div>
</header>`;
}

function footer() {
  const c = site.contact;
  return `<footer class="ftr">
  <div class="wrap ftr__top">
    ${logoMark("ftr__logo")}
    <p class="ftr__line">${esc(site.tagline)}</p>
    <p class="ftr__words">${words(["100% organic", "No artificial fragrance", "Wood-fired"])}</p>
  </div>
  <div class="wrap ftr__grid">
    <div><h2 class="ftr__h">Oils</h2><ul>${oils.map((o) => `<li><a href="${oilUrl(o)}">${o.name}</a></li>`).join("")}</ul></div>
    <div><h2 class="ftr__h">Company</h2><ul><li><a href="/sourcing/">Where we source</a></li><li><a href="/why-us/">Why us</a></li><li><a href="/contact/">Connect with us</a></li><li><a href="/credits/">Image credits</a></li></ul></div>
    <div><h2 class="ftr__h">Reach us</h2><ul>
      <li><a href="mailto:${c.email}">${esc(c.email)}</a></li>
      <li><a href="tel:${c.phoneE164}">${esc(c.phoneDisplay)}</a></li>
      <li><a href="${waLink(`Hello ${brandFull}, I'd like to enquire about your oils.`)}" target="_blank" rel="noopener">WhatsApp</a></li>
    </ul></div>
    <div><h2 class="ftr__h">Manufacturing unit</h2><p>${c.addressLines.map(esc).join("<br>")}</p><p>${esc(c.hours)}</p></div>
  </div>
  <div class="wrap ftr__base">
    <p>© ${year} ${esc(brandFull)}</p>
    ${site.registrations.length ? `<p>${site.registrations.map((r) => `${esc(r.label)}: ${esc(r.value)}`).join(" · ")}</p>` : ""}
  </div>
</footer>
<a class="wa-fab" href="${waLink(`Hello ${brandFull}, I'd like to enquire about your essential oils.`)}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${icon("chat")}</a>`;
}

function layout({ path, title, description, body, image = "/images/kewra-coast-lg.webp", jsonld = [], bodyClass = "" }) {
  const fullTitle = path === "/" ? `${brandFull} | 100% Organic Essential Oils & Attars, India` : `${title} | ${brandFull}`;
  const canonical = base + path;
  const org = {
    "@context": "https://schema.org", "@type": "Organization", name: brandFull, url: site.url,
    email: site.contact.email, telephone: site.contact.phoneE164, logo: base + "/apple-touch-icon.png",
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
<meta name="theme-color" content="#0a231a">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(brandFull)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${base}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap">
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

const kicker = (t, cls = "") => `<p class="kicker ${cls}" data-reveal>${t}</p>`;

function pageHero({ eyebrow, title, lead, art = "" }) {
  return `<section class="phero">
  <div class="wrap phero__in ${art ? "has-art" : ""}">
    <div class="phero__txt">
      ${kicker(eyebrow, "kicker--gold")}
      <h1 class="display" data-reveal>${title}</h1>
      ${lead ? `<p class="lead" data-reveal>${lead}</p>` : ""}
    </div>
    ${art ? `<div class="phero__art" data-reveal>${art}</div>` : ""}
  </div>
</section>`;
}

function ctaBand(text = "Tell us what you are making.", sub = "We will suggest the right oil and grade, and send samples for you to test.", oil = "") {
  return `<section class="cta">
  <div class="wrap cta__in" data-reveal>
    ${logoMark("cta__logo")}
    <h2 class="h2">${text}</h2>
    <p>${sub}</p>
    <div class="cta__btns">
      ${btn(`/contact/${oil ? `?oil=${oil}` : ""}`, "Send an enquiry", "btn btn--gold")}
      <a class="btn btn--line" href="${waLink(`Hello ${brandFull}, I'd like to enquire${oil ? ` about ${oils.find((o) => o.slug === oil)?.name}` : ""}.`)}" target="_blank" rel="noopener"><span>WhatsApp us</span></a>
    </div>
  </div>
</section>`;
}

function oilCard(o) {
  const n = oils.indexOf(o) + 1;
  return `<article class="oilcard" style="--accent:${o.accent}" data-reveal>
  <a class="oilcard__link" data-tilt="5" href="${oilUrl(o)}">
    <div class="oilcard__media">${picture(o.images.hero, { sizes: "(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw", cls: "oilcard__img", parallax: "0.07" })}<span class="oilcard__n">${pad(n)}</span></div>
    <div class="oilcard__body">
      <div class="oilcard__hd"><h3 class="oilcard__name">${o.name}</h3><p class="oilcard__bot">${esc(o.botanical.split(" (")[0])}</p></div>
      <p class="oilcard__teaser">${esc(o.teaser)}</p>
      <p class="wordrow">${words(o.aroma.slice(0, 3))}</p>
    </div>
  </a>
</article>`;
}

const purityStrip = (cls = "") => `<section class="purity ${cls}" aria-label="Our purity promise">
  <div class="wrap purity__grid">
    ${purity.map((p) => `<div class="purity__item" data-reveal><h3>${p.title}</h3><p>${p.body}</p></div>`).join("")}
  </div>
</section>`;

function woodSection(id = "ws") {
  return `<section class="sec sec--forest wood" id="wood-fired">
  <div class="wrap wood__in">
    <figure class="wood__art" data-reveal>${woodStillSVG({ id })}<figcaption><ol class="stages" aria-label="How distillation works"><li><b>1</b> Fresh material goes into the deg</li><li><b>2</b> Wood fire heats it slowly</li><li><b>3</b> Vapour cools in the condenser</li><li><b>4</b> Pure oil collects, drop by drop</li></ol></figcaption></figure>
    <div class="wood__txt">
      ${kicker("Our stills", "kicker--gold")}
      <h2 class="h2" data-reveal>${woodFire.title}</h2>
      ${woodFire.body.map((p) => `<p data-reveal>${p}</p>`).join("")}
      <ul class="dashlist" data-reveal>${woodFire.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    </div>
  </div>
</section>`;
}

const d3steps = [
  { t: woodFire.title, b: woodFire.body[0] },
  { t: "Fresh material goes into the deg", b: "Flowers, roots or wood chips are charged into the still by hand, with clean water." },
  { t: "Wood fire heats it slowly", b: "The furnace is fed log by log. A soft, even heat lifts the oil without scorching the charge." },
  { t: "Vapour cools in the condenser", b: "Steam carries the aroma over the swan neck and down a coil that sits in cold water." },
  { t: "Pure oil collects, drop by drop", b: "The oil separates from the water in the receiver. Nothing is added to it afterwards." },
];
function distillery3D(id = "ws") {
  return `<section class="d3" id="wood-fired" data-d3 data-src="${JS3D}" data-step="0">
  <div class="d3__pin">
    <canvas class="d3__canvas" data-still3d aria-hidden="true"></canvas>
    <div class="wrap d3__in">
      <div class="d3__txt">
        ${kicker("Our stills, in 3D", "kicker--gold")}
        <ol class="d3__steps">${d3steps.map((s, i) => `<li class="d3__step"><span class="d3__n">${i ? pad(i) : "Scroll"}</span>${i ? `<h3 class="d3__t">${s.t}</h3>` : `<h2 class="d3__t d3__t--lg">${s.t}</h2>`}<p>${s.b}</p></li>`).join("")}</ol>
        <div class="d3__dots" aria-hidden="true">${d3steps.map(() => "<i></i>").join("")}</div>
      </div>
      <figure class="d3__fallback">${woodStillSVG({ id })}</figure>
    </div>
    <p class="d3__hint" aria-hidden="true"><span></span>Keep scrolling</p>
  </div>
</section>`;
}

function band() {
  const row = oils.map((o) => `<span>${o.name}</span><i></i>`).join("");
  return `<div class="band" data-band aria-hidden="true"><div class="band__row">${row}${row}${row}</div><div class="band__row band__row--b">${row}${row}${row}</div></div>`;
}

function kannaujSection() {
  return `<section class="sec sec--paper2 knj">
  <div class="wrap knj__in">
    <div class="knj__word" data-parallax="-0.12" aria-hidden="true">Kannauj</div>
    <div class="knj__txt">
      ${kicker("Where we are")}
      <h2 class="h2" data-reveal>${kannauj.title}</h2>
      ${kannauj.body.map((p) => `<p data-reveal>${p}</p>`).join("")}
    </div>
    <dl class="knj__facts">${kannauj.facts.map(([k, v]) => `<div data-reveal><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
  </div>
</section>`;
}

function pillarList() {
  return `<ol class="plist">${pillars.map((p, i) => `<li class="plist__item" data-reveal><span class="plist__n">${ROMAN[i]}</span><div><h3>${p.title}</h3><p>${p.body}</p></div></li>`).join("")}</ol>`;
}

function processRail() {
  return `<ol class="rail" data-draw>${steps.map((s) => `<li class="rail__step" data-reveal><span class="rail__n">${s.step}</span><h3>${s.title}</h3><p>${s.body}</p></li>`).join("")}</ol>`;
}

function faqList(list = faqs) {
  return `<div class="faq">${list.map((f) => `<details class="faq__item"><summary><span>${f.q}</span>${icon("plus")}</summary><p>${f.a}</p></details>`).join("")}</div>`;
}

const industriesBlock = () => `<section class="sec sec--paper2 supply">
  <div class="wrap">
    ${kicker("Who we supply")}
    <p class="supply__list" data-reveal>${industries.map((x) => `<span>${x}</span>`).join("")}</p>
  </div>
</section>`;

// ── pages ──────────────────────────────────────────────────────────────────
const pages = [];
const heroOil = oils.find((o) => o.slug === "ruh-gulab") || oils[0];

// HOME
pages.push({
  path: "/",
  title: "Home",
  description: `${brandFull} is a Kannauj-based manufacturer with its own distilleries, making 100% organic essential oils and attars: nagarmotha, mehendi, kewra, oud, gulab and ruh gulab, distilled over wood fire with nothing artificial added.`,
  body: `
<section class="hero">
  <img class="hero__mark" data-parallax="-0.18" src="/images/logo-lg.webp" width="394" height="640" alt="" aria-hidden="true">
  <div class="wrap hero__in">
    <div class="hero__txt">
      ${kicker("Kannauj &middot; Manufacturers with our own distilleries", "kicker--gold")}
      <h1 class="display display--xl" data-reveal>Pure attars from Kannauj, <em>distilled over wood fire.</em></h1>
      <p class="lead" data-reveal>We make essential oils and attars in our own distilleries in Kannauj, the way they have always been made here. Only plants go into the still. No artificial fragrance, no colour, no shortcuts.</p>
      <div class="hero__btns" data-reveal>
        ${btn("/oils/", "See our oils", "btn btn--gold")}
        <a class="btn btn--line" href="/contact/"><span>Request a sample</span></a>
      </div>
    </div>
    <div class="hero__art" data-reveal>
      <div class="trio" data-tilt>
        <div class="trio__side trio__side--l">${bottleSVG({ colour: oils[3].colour, id: "ha", label: oils[3].name })}</div>
        ${flacon(heroOil, "hb")}
        <div class="trio__side trio__side--r">${bottleSVG({ colour: oils[2].colour, id: "hc", label: oils[2].name })}</div>
      </div>
      <div class="hero__seal">${sealSVG({ id: "hseal" })}</div>
    </div>
  </div>
</section>
${purityStrip()}
${kannaujSection()}

<section class="sec">
  <div class="wrap">
    <header class="sec__hd sec__hd--split">
      <div>${kicker("The collection")}<h2 class="h2" data-reveal>Six oils, each from <em>the place it grows best.</em></h2></div>
      <p class="sec__lead" data-reveal>Every oil has its own page with its story, aroma profile, the forms we supply and where we source it.</p>
    </header>
    <div class="oilgrid">${oils.map(oilCard).join("")}</div>
  </div>
</section>

${band()}
${distillery3D("hws")}

<section class="sec sec--paper2">
  <div class="wrap">
    <header class="sec__hd">${kicker("From harvest to drum")}<h2 class="h2" data-reveal>Six steps, <em>all done by us.</em></h2></header>
    ${processRail()}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <header class="sec__hd sec__hd--split">
      <div>${kicker("Where we source")}<h2 class="h2" data-reveal>Every oil starts <em>in a place.</em></h2></div>
      <p class="sec__lead" data-reveal>We buy each plant from the region best known for it and distil it in our own distilleries in Kannauj.</p>
    </header>
    <ol class="ledger">
      ${oils.map((o, i) => `<li data-reveal><a class="ledger__row" href="/sourcing/#${o.slug}" style="--accent:${o.accent}">
        <span class="ledger__n">${pad(i + 1)}</span>
        <span class="ledger__oil">${o.name}</span>
        <span class="ledger__place">${esc(o.origin)}</span>
        <span class="ledger__season">${esc(o.seasonLabel)}</span>
        ${icon("arrow")}
      </a></li>`).join("")}
    </ol>
  </div>
</section>

<section class="sec sec--paper2 why">
  <div class="wrap why__in">
    <header class="why__hd">${kicker("Why buyers choose us")}<h2 class="h2" data-reveal>You buy from the people <em>who make the oil.</em></h2>${btn("/why-us/", "More about how we work", "btn btn--dark")}</header>
    ${pillarList()}
  </div>
</section>

${industriesBlock()}
${ctaBand()}
`,
});

// OILS INDEX
pages.push({
  path: "/oils/",
  title: "Our Oils",
  description: "Nagarmotha, mehendi, kewra, oud, gulab and ruh gulab. 100% organic Indian essential oils and attars, wood-fire distilled.",
  body: `${pageHero({ eyebrow: "Our oils", title: "The <em>collection</em>", lead: "Six traditional Indian aromatics. Each is made in our own distilleries in Kannauj and supplied as pure oil, attar or compound." })}
<section class="sec sec--tight">
  <div class="wrap"><div class="oilgrid">${oils.map(oilCard).join("")}</div></div>
</section>
${purityStrip("purity--paper")}
<section class="sec">
  <div class="wrap">
    <header class="sec__hd">${kicker("At a glance")}<h2 class="h2" data-reveal>Compare our oils</h2></header>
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
  const others = [1, 2, 3].map((k) => oils[(idx + k) % oils.length]);
  pages.push({
    path: oilUrl(o),
    title: `${o.name} Oil & Attar Manufacturer`,
    description: `${o.name} (${o.botanical.split(" (")[0]}) from ${brandFull}. ${o.teaser} 100% organic, wood-fire distilled. ${o.origin}.`,
    image: `/images/${o.images.hero.src}-lg.webp`,
    bodyClass: "page-oil",
    jsonld: [{
      "@context": "https://schema.org", "@type": "Product", name: `${o.name}`, alternateName: o.altNames.split(" · "),
      description: o.intro, image: `${base}/images/${o.images.hero.src}-lg.webp`,
      brand: { "@type": "Brand", name: brandFull }, category: "Essential oil",
      additionalProperty: [
        { "@type": "PropertyValue", name: "Botanical name", value: o.botanical },
        { "@type": "PropertyValue", name: "Extraction", value: o.method },
        { "@type": "PropertyValue", name: "Origin", value: o.origin },
      ],
    }, {
      "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Our Oils", item: base + "/oils/" },
        { "@type": "ListItem", position: 3, name: o.name, item: base + oilUrl(o) },
      ],
    }],
    body: `
<section class="ohero" style="--accent:${o.accent};--oil:${o.colour}">
  <div class="ohero__media">${picture(o.images.hero, { sizes: "(min-width: 960px) 60vw, 100vw", cls: "ohero__img", eager: true })}</div>
  <div class="ohero__veil" aria-hidden="true"></div>
  <div class="wrap ohero__in">
    <div class="ohero__txt">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/oils/">Our oils</a><span>/</span><span aria-current="page">${o.name}</span></nav>
      <p class="ohero__n" data-reveal>No. ${pad(idx + 1)}</p>
      <h1 class="display display--xl" data-reveal>${o.name}</h1>
      <p class="ohero__bot" data-reveal><em>${esc(o.botanical)}</em></p>
      <p class="ohero__line" data-reveal>${esc(o.headline)}</p>
      <div class="hero__btns" data-reveal>
        ${btn(`/contact/?oil=${o.slug}`, `Enquire about ${o.name}`, "btn btn--gold")}
        <a class="btn btn--line" href="#profile"><span>Aroma profile</span></a>
      </div>
    </div>
    <div class="ohero__bottle" data-reveal><div data-tilt="9">${flacon(o, "hb")}</div></div>
  </div>
</section>

<section class="facts">
  <dl class="wrap facts__grid">
    ${[["Part used", o.partUsed], ["Extraction", o.method], ["Origin", o.origin], ["Purity", "100% organic. Nothing artificial."]].map(([k, v]) => `<div class="fact"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}
  </dl>
</section>

<section class="sec">
  <div class="wrap story ${o.images.detail ? "has-fig" : ""}">
    <div class="story__lead">
      ${kicker(`About ${o.name}`)}
      <p class="story__intro" data-reveal>${esc(o.intro)}</p>
      <p class="story__aka" data-reveal>Also known as ${esc(o.altNames.replace(/ · /g, ", "))}.</p>
    </div>
    <div class="story__body">
      ${o.story.map((p) => `<p data-reveal>${esc(p)}</p>`).join("")}
      ${o.compliance ? `<aside class="note" data-reveal><p>${esc(o.compliance)}</p></aside>` : ""}
      ${o.images.detail ? `<figure class="story__fig" data-reveal>${picture(o.images.detail, { sizes: "(min-width: 960px) 30vw, 90vw", cls: "story__img" })}<figcaption>${esc(o.images.detail.alt)}</figcaption></figure>` : ""}
    </div>
  </div>
</section>

<section class="sec sec--paper2" id="profile" style="--accent:${o.accent}">
  <div class="wrap profile">
    <div class="profile__chart" data-reveal>${radarSVG(o.profile, { accent: o.accent, id: `r-${o.slug}`, title: `${o.name} aroma profile` })}</div>
    <div class="profile__txt">
      ${kicker("Aroma profile")}
      <h2 class="h2" data-reveal>${o.aroma.slice(0, 2).join(", ")} <em>and ${o.aroma[2].toLowerCase()}.</em></h2>
      <p class="wordrow wordrow--lg" data-reveal>${words(o.aroma)}</p>
      <dl class="pyramid">
        ${[["Top", o.notes.top, "First minutes"], ["Heart", o.notes.heart, "The main body"], ["Base", o.notes.base, "What stays"]].map(([k, v, t]) => `<div data-reveal><dt>${k}<small>${t}</small></dt><dd>${esc(v)}</dd></div>`).join("")}
      </dl>
      <div class="seasonbox" data-reveal><h3 class="label">Season</h3>${seasonStrip(o.season, o.accent)}<p class="muted">${esc(o.seasonLabel)}</p></div>
    </div>
  </div>
</section>

<section class="sec" style="--accent:${o.accent};--oil:${o.colour}">
  <div class="wrap">
    <header class="sec__hd">${kicker("Available as")}<h2 class="h2" data-reveal>${o.name}, <em>in the form you need.</em></h2></header>
    <div class="forms">${o.forms.map((f, i) => `<article class="form-card" data-reveal>${bottleSVG({ colour: o.colour, id: `f${i}`, size: "sm" })}<div><h3>${f.name}</h3><p>${f.note}</p><a class="link" href="/contact/?oil=${o.slug}&amp;form=${encodeURIComponent(f.name)}">Ask for a sample ${icon("arrow")}</a></div></article>`).join("")}</div>
    <div class="usespec">
      <div data-reveal>
        <h3 class="h3">Where it is used</h3>
        <ul class="dashlist dashlist--dark">${o.uses.map((u) => `<li>${u}</li>`).join("")}</ul>
      </div>
      <div data-reveal>
        <h3 class="h3">Specifications</h3>
        <table class="spec"><tbody>
          <tr><th scope="row">Botanical name</th><td><em>${esc(o.botanical)}</em></td></tr>
          <tr><th scope="row">Family</th><td>${esc(o.family)}</td></tr>
          <tr><th scope="row">Part used</th><td>${esc(o.partUsed)}</td></tr>
          <tr><th scope="row">Extraction</th><td>${esc(o.method)}, wood-fired</td></tr>
          <tr><th scope="row">Purity</th><td>100% organic. No artificial fragrance, colour or alcohol.</td></tr>
          <tr><th scope="row">Appearance</th><td>${esc(o.colourName)}</td></tr>
          <tr><th scope="row">Odour</th><td>${o.aroma.join(", ")}</td></tr>
          <tr><th scope="row">Origin</th><td>${esc(o.origin)}</td></tr>
          <tr><th scope="row">Packing</th><td>Sample vials to bulk containers, on request</td></tr>
        </tbody></table>
        <p class="muted small">Values describe typical material. Lot-specific documents are shared with each order.</p>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--paper2">
  <div class="wrap">
    <header class="sec__hd">${kicker("Explore more")}<h2 class="h2" data-reveal>Other oils in the collection</h2></header>
    <div class="oilgrid">${others.map(oilCard).join("")}</div>
    ${o.credits.length ? `<p class="credits-inline">Photos: ${o.credits.map((c) => `<a href="${commons(c.file)}" rel="noopener">${esc(c.note)}</a> by ${esc(c.author)}, <a href="${LICENSES[c.license] || "#"}" rel="noopener license">${c.license}</a>`).join("; ")}, via Wikimedia Commons.</p>` : ""}
  </div>
</section>

${ctaBand(`Interested in ${o.name}?`, "Tell us your application and quantity. We will recommend a grade and send samples.", o.slug)}
`,
  });
});

// SOURCING
pages.push({
  path: "/sourcing/",
  title: "Where We Source",
  description: "Where our nagarmotha, mehendi, kewra, oud and roses come from: the Indian regions, seasons and growers behind each oil.",
  body: `${pageHero({ eyebrow: "Where we source", title: "Every oil begins <em>in a landscape.</em>", lead: "We buy each plant from the region best known for it, work with the same growers season after season, and distil it in our own distilleries in Kannauj." })}
${purityStrip("purity--paper")}
${oils.map((o, i) => `
<section class="sec origin ${i % 2 ? "origin--flip sec--paper2" : ""}" id="${o.slug}" style="--accent:${o.accent};--oil:${o.colour}">
  <div class="wrap origin__in">
    <figure class="origin__media" data-reveal="wipe">${picture(o.images.hero, { sizes: "(min-width: 960px) 50vw, 100vw", cls: "origin__img", parallax: "0.09" })}<figcaption>${pad(i + 1)} / ${o.name}</figcaption></figure>
    <div class="origin__txt">
      ${kicker(o.name)}
      <h2 class="h2" data-reveal>${esc(o.origin)}</h2>
      ${o.story.map((p) => `<p data-reveal>${esc(p)}</p>`).join("")}
      <dl class="origin__meta" data-reveal>
        <div><dt>Material</dt><dd>${esc(o.partUsed)}</dd></div>
        <div><dt>Method</dt><dd>${esc(o.method)}</dd></div>
      </dl>
      <div class="seasonbox" data-reveal>${seasonStrip(o.season, o.accent)}<p class="muted">${esc(o.seasonLabel)}</p></div>
      ${btn(oilUrl(o), `More about ${o.name}`, "btn btn--dark")}
    </div>
  </div>
</section>`).join("")}
${woodSection("sws")}
<section class="sec">
  <div class="wrap trace">
    <div class="trace__txt">
      ${kicker("Traceability")}
      <h2 class="h2" data-reveal>Every lot can be <em>traced back.</em></h2>
      <p data-reveal>Each batch gets a lot number when it leaves the still. That number links to its source region, harvest window, distillation date and test record. We also keep a reference sample, so we can always answer questions about what you received.</p>
    </div>
    <div class="label-card" data-reveal aria-label="Example of a lot label">
      <p class="label-card__tag">Example lot label</p>
      <div class="label-card__hd">${logoMark()}<div><strong>${esc(brandFull)}</strong><span>100% organic</span></div></div>
      <dl>
        <div><dt>Product</dt><dd>Kewra Attar</dd></div>
        <div><dt>Botanical</dt><dd><em>Pandanus odorifer</em></dd></div>
        <div><dt>Source</dt><dd>Ganjam, Odisha</dd></div>
        <div><dt>Lot no.</dt><dd>KW-YYMM-NN</dd></div>
        <div><dt>Distilled</dt><dd>MM / YYYY</dd></div>
        <div><dt>Net</dt><dd>__ kg</dd></div>
      </dl>
    </div>
  </div>
</section>
${ctaBand("Want to know where your oil comes from?", "Ask us about any lot and we will tell you.")}`,
});

// WHY US
pages.push({
  path: "/why-us/",
  title: "Why Us",
  description: "Why perfumers, attar makers and incense manufacturers buy from us: 100% organic oils, wood-fired distillation, lot traceability and samples before you buy.",
  body: `${pageHero({ eyebrow: "Why us", title: "Made by the people <em>who make the oil.</em>", lead: "When you buy from us you buy from our own distilleries in Kannauj, with no chain of traders in between. You get fresher oil, straight answers, and bulk supply that matches the sample you approved." })}
${purityStrip("purity--paper")}
<section class="sec">
  <div class="wrap why__in">
    <header class="why__hd">${kicker("What you get")}<h2 class="h2" data-reveal>Six reasons buyers <em>stay with us.</em></h2></header>
    ${pillarList()}
  </div>
</section>
${kannaujSection()}
${woodSection("wws")}
<section class="sec sec--paper2">
  <div class="wrap">
    <header class="sec__hd">${kicker("Our process")}<h2 class="h2" data-reveal>Six steps, <em>no shortcuts.</em></h2></header>
    ${processRail()}
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <header class="sec__hd">${kicker("The difference")}<h2 class="h2" data-reveal>Buying direct from a manufacturer</h2></header>
    <div class="tablewrap" data-reveal><table class="spec spec--vs">
      <thead><tr><th scope="col"></th><th scope="col">${esc(brandFull)}</th><th scope="col">Typical trading chain</th></tr></thead>
      <tbody>
        ${[["Who distils the oil", "We do, at our own units", "Often unknown"], ["What goes in", "Only plants. Nothing artificial", "Hard to verify"], ["Heat source", "Wood fire", "Usually unknown"], ["Traceability", "Lot number linked to source and date", "Limited"], ["Samples", "Taken from the bulk lot", "May differ from supply"], ["Custom blends and private label", "Yes", "Rarely"]].map(([a, b, c]) => `<tr><th scope="row">${a}</th><td class="yes">${b}</td><td class="no">${c}</td></tr>`).join("")}
      </tbody>
    </table></div>
  </div>
</section>
${industriesBlock()}
<section class="sec">
  <div class="wrap faqwrap">
    <header class="sec__hd">${kicker("Questions")}<h2 class="h2" data-reveal>Frequently asked</h2></header>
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
  description: `Contact ${brandFull} for samples, bulk prices and export enquiries on nagarmotha, mehendi, kewra, oud, gulab and ruh gulab.`,
  body: `${pageHero({ eyebrow: "Connect with us", title: "Let's talk <em>about your fragrance.</em>", lead: "Samples, bulk quotes, custom blends or export. Tell us what you need and we will reply promptly." })}
<section class="sec sec--tight">
  <div class="wrap contact">
    <form class="enquiry" data-enquiry novalidate>
      <h2 class="h3">Send an enquiry</h2>
      <p class="muted">Your enquiry opens in WhatsApp or your email app, ready to send. Name and email are required.</p>
      <div class="field-row">
        <label class="field" for="f-name"><span>Your name</span><input id="f-name" name="name" autocomplete="name" required></label>
        <label class="field" for="f-company"><span>Company</span><input id="f-company" name="company" autocomplete="organization"></label>
      </div>
      <div class="field-row">
        <label class="field" for="f-email"><span>Email</span><input id="f-email" name="email" type="email" autocomplete="email" required></label>
        <label class="field" for="f-phone"><span>Phone or WhatsApp</span><input id="f-phone" name="phone" type="tel" autocomplete="tel"></label>
      </div>
      <div class="field-row">
        <label class="field" for="f-country"><span>Country</span><input id="f-country" name="country" autocomplete="country-name" value="India"></label>
        <label class="field" for="f-purpose"><span>I am enquiring for</span><select id="f-purpose" name="purpose"><option>Samples</option><option>Bulk quotation</option><option>Custom blend / private label</option><option>Export order</option><option>Something else</option></select></label>
      </div>
      <fieldset class="field oilpick">
        <legend>Oils of interest</legend>
        ${oils.map((o) => `<label class="oilpick__opt" style="--oil:${o.colour}"><input type="checkbox" id="f-oil-${o.slug}" name="oils" value="${o.name}" data-slug="${o.slug}"><span><i class="swatch"></i>${o.name}</span></label>`).join("")}
      </fieldset>
      <div class="field-row">
        <label class="field" for="f-form"><span>Form</span><select id="f-form" name="form"><option value="">Any / not sure</option><option>Pure oil</option><option>Attar</option><option>Compound</option><option>Floral water</option></select></label>
        <label class="field" for="f-qty"><span>Approx. quantity</span><input id="f-qty" name="qty" placeholder="e.g. 5 kg a month"></label>
      </div>
      <label class="field" for="f-message"><span>Message</span><textarea id="f-message" name="message" rows="4" placeholder="Your application, target notes, packaging needs"></textarea></label>
      <p class="form-err" role="alert" data-err hidden></p>
      <div class="enquiry__btns">
        <button class="btn btn--gold" type="submit" name="via" value="whatsapp"><span>Send via WhatsApp</span></button>
        <button class="btn btn--dark" type="submit" name="via" value="email"><span>Send via email</span></button>
      </div>
    </form>
    <aside class="contact__side">
      <div class="ccard">
        <h2 class="label">Direct lines</h2>
        <dl class="clist">
          <div><dt>Email</dt><dd><a href="mailto:${c.email}">${esc(c.email)}</a></dd></div>
          <div><dt>Phone</dt><dd><a href="tel:${c.phoneE164}">${esc(c.phoneDisplay)}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href="${waLink(`Hello ${brandFull}`)}" target="_blank" rel="noopener">Chat with us</a></dd></div>
          <div><dt>Hours</dt><dd>${esc(c.hours)}</dd></div>
          <div><dt>Manufacturing unit</dt><dd>${c.addressLines.map(esc).join("<br>")}${c.mapUrl ? `<br><a href="${c.mapUrl}" target="_blank" rel="noopener">Open in Maps</a>` : ""}</dd></div>
        </dl>
      </div>
      <div class="ccard ccard--forest">
        <h2 class="label">What happens next</h2>
        <ol class="next">
          <li><strong>We reply</strong> and ask about your application if we need to.</li>
          <li><strong>We suggest grades</strong> and share prices for your quantity.</li>
          <li><strong>We send samples</strong> for you to test.</li>
          <li><strong>You approve</strong> and we supply matching oil.</li>
        </ol>
      </div>
    </aside>
  </div>
</section>
<section class="sec sec--paper2">
  <div class="wrap faqwrap">
    <header class="sec__hd">${kicker("Before you write")}<h2 class="h2" data-reveal>Common questions</h2></header>
    ${faqList()}
  </div>
</section>`,
});

// CREDITS
pages.push({
  path: "/credits/",
  title: "Image Credits",
  description: "Photo credits and licences for images used on this site.",
  body: `${pageHero({ eyebrow: "Credits", title: "Image credits", lead: "Plant photographs are used under open licences. Illustrations are original to this site." })}
<section class="sec sec--tight"><div class="wrap narrow">
  <ul class="credits">${oils.flatMap((o) => o.credits.map((cr) => `<li><strong>${o.name}</strong>: <a href="${cr.url || commons(cr.file)}" rel="noopener">${esc(cr.note)}</a> by ${esc(cr.author)}, licensed <a href="${LICENSES[cr.license] || "#"}" rel="noopener license">${cr.license}</a>. Resized and recompressed.</li>`)).join("")}</ul>
</div></section>`,
});

// 404
pages.push({
  path: "/404.html",
  out: "404.html",
  title: "Page not found",
  description: "This page could not be found.",
  body: `${pageHero({ eyebrow: "404", title: "This page has <em>evaporated.</em>", lead: "The link may be old. Try one of our oils instead." })}
<section class="sec sec--tight"><div class="wrap"><div class="oilgrid">${oils.slice(0, 3).map(oilCard).join("")}</div><div class="center">${btn("/", "Back to home", "btn btn--dark")}</div></div></section>`,
});

// ── write ──────────────────────────────────────────────────────────────────
for (const p of pages) {
  const file = p.out ? join(OUT, p.out) : join(OUT, p.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p));
}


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
