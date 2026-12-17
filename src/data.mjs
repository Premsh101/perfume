// ─────────────────────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file, run `npm run build`, deploy.
//  Values marked TODO are placeholders that must be replaced before launch.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  brand: "Shrinika",
  brandSuffix: "Naturals",
  descriptor: "Essential Oils & Attars",
  tagline: "Traditional Indian essential oils, distilled at source.",
  url: "https://example.com", // TODO: your production domain (used for SEO tags & sitemap)

  contact: {
    // TODO: replace every value below with real business details.
    email: "enquiry@example.com",
    phoneDisplay: "+91 00000 00000",
    phoneE164: "+910000000000",
    whatsappE164: "910000000000", // digits only, with country code — used for wa.me links
    addressLines: ["Factory address line 1", "City, State PIN", "India"],
    hours: "Mon – Sat · 9:30 am – 6:30 pm IST",
    mapUrl: "", // optional Google Maps link to your unit
  },

  // Shown in the footer. Leave empty to hide.
  registrations: [
    // e.g. { label: "GSTIN", value: "XXAAAAA0000A1Z5" }, { label: "IEC", value: "…" }
  ],
};

// Typical seasons are indicative; adjust to your own sourcing calendar.
// month index: 0 = Jan … 11 = Dec
export const oils = [
  {
    slug: "nagarmotha",
    name: "Nagarmotha",
    altNames: "Nagar Motha · Cypriol · Cyperus oil",
    botanical: "Cyperus scariosus",
    family: "Cyperaceae (sedge family)",
    teaser: "Smoky, earthy and woody — the grounding base note of Indian incense and attar.",
    headline: "The earth's own smoke, held in a single drop.",
    intro:
      "Nagarmotha oil is distilled from the aromatic rhizomes of a slender sedge that thrives in damp, marshy soils across central and northern India. Its dry, woody depth — often compared to vetiver with a smoky, leathery edge — has anchored Indian incense, attars and perfumes for centuries, and it is prized by perfumers as a natural fixative.",
    story: [
      "We work with growers and collectors who harvest mature rhizomes after the rains, when the roots are richest in oil. The roots are cleaned, dried in shade and coarsely crushed just before they enter the still, so none of their character is lost in storage.",
      "Slow steam distillation draws out the heavy sesquiterpenes — such as cyperene — that give nagarmotha its long-lasting, resinous dry-down. Each lot is rested, decanted and filtered before it is drummed.",
    ],
    colour: "#8a5a2b",
    colourName: "Pale amber to golden brown",
    accent: "#b07a3e",
    partUsed: "Rhizomes / tuberous roots",
    method: "Steam distillation",
    origin: "Marshy belts of central & northern India",
    aroma: ["Smoky", "Earthy", "Woody", "Leathery", "Spicy"],
    profile: { Woody: 9, Earthy: 9, Smoky: 7, Spicy: 4, Sweet: 2, Green: 3 },
    notes: { top: "Dry spice, faint camphor", heart: "Earthy roots, leather", base: "Smoky woods, resin" },
    season: [10, 11, 0, 1],
    seasonLabel: "Rhizome harvest after the monsoon (approx. Nov – Feb)",
    forms: [
      { name: "Nagarmotha Oil", note: "Pure, steam-distilled from rhizomes" },
      { name: "Nagarmotha Attar", note: "Co-distilled into a sandalwood base" },
      { name: "Incense compound", note: "Blended grade for agarbatti & dhoop" },
    ],
    uses: ["Incense & agarbatti", "Attars & natural perfumery", "Fixative for woody / oriental accords", "Soaps & personal care", "Aromatherapy blends"],
    images: {
      hero: { src: "nagarmotha-flower", alt: "Rust-brown flower spikelets of a Cyperus sedge held against a dry grassland", w: 1600, h: 1069 },
      detail: { src: "nagarmotha-root", alt: "Dug-up Cyperus plant showing its dark tuber and wiry roots", w: 1200, h: 1600 },
    },
    credits: [
      { file: "Cyperus rotundus flowerhead DC1.jpg", author: "Macleay Grass Man", license: "CC BY 2.0", note: "Cyperus rotundus, a close relative shown for illustration" },
      { file: "Cyperus rotundus sl58.jpg", author: "Stefan.lefnaer", license: "CC BY-SA 4.0", note: "Cyperus rhizome and tuber" },
    ],
  },
  {
    slug: "mehendi",
    name: "Mehendi",
    altNames: "Mehndi · Henna attar · Hina",
    botanical: "Lawsonia inermis",
    family: "Lythraceae",
    teaser: "Green, earthy and softly floral — the scent of fresh henna on a monsoon afternoon.",
    headline: "The memory of henna, distilled the old way.",
    intro:
      "Mehendi attar captures the green, tea-like, gently floral scent of the henna plant. It is made in the traditional deg-bhapka way: henna is hydro-distilled in copper stills and its vapours are absorbed into a base oil, building a rich, rounded attar that feels both earthy and comforting.",
    story: [
      "Henna leaf comes from Rajasthan's Sojat region — India's best-known henna belt — while blossoms are gathered when the shrubs flower. Material is distilled fresh in copper degs over a gentle wood fire.",
      "Fragrant vapours travel through a bamboo pipe into a receiving vessel (bhapka) charged with base oil, cooled in water. The process is repeated over many days until the attar reaches the depth our buyers expect.",
    ],
    colour: "#6b7a2a",
    colourName: "Olive green to deep amber (base dependent)",
    accent: "#7f9a3c",
    partUsed: "Leaves & flowers",
    method: "Hydro-distillation (deg-bhapka) into base oil",
    origin: "Sojat & the henna belt of Rajasthan",
    aroma: ["Green", "Herbal", "Earthy", "Tea-like", "Floral"],
    profile: { Woody: 4, Earthy: 7, Smoky: 1, Spicy: 2, Sweet: 4, Green: 9 },
    notes: { top: "Crushed green leaf", heart: "Henna blossom, hay, tea", base: "Soft earth, sandalwood" },
    season: [5, 6, 7, 8, 9, 10],
    seasonLabel: "Leaf & blossom seasons in Rajasthan (approx. Jun – Nov)",
    forms: [
      { name: "Mehendi Attar", note: "Traditional deg-bhapka, sandalwood base" },
      { name: "Mehendi concentrate", note: "For perfumery & cosmetic blending" },
      { name: "Incense compound", note: "Blended grade for agarbatti & dhoop" },
    ],
    uses: ["Attars & traditional perfumery", "Hair oils & personal care", "Incense & dhoop", "Natural perfume accords", "Wellness & aromatherapy"],
    images: {
      hero: { src: "mehendi-blossom", alt: "Clusters of small cream henna flowers among bright green leaves", w: 1600, h: 1200 },
    },
    credits: [
      { file: "Lawsonia inermis (3709419835).jpg", author: "Dinesh Valke from Thane, India", license: "CC BY-SA 2.0", note: "Henna in flower" },
    ],
  },
  {
    slug: "kewra",
    name: "Kewra",
    altNames: "Kewda · Keora · Screw-pine",
    botanical: "Pandanus odorifer (syn. P. fascicularis)",
    family: "Pandanaceae",
    teaser: "Sweet, honeyed and luminous — the coastal flower of Odisha in its purest form.",
    headline: "The honeyed breath of the Odisha coast.",
    intro:
      "Kewra is distilled from the fragrant male flowers of the screw-pine, which grows wild along the coastal belt of Ganjam in Odisha — the heart of India's kewra production. Its sweet, honey-like, rosy-fruity scent is rich in phenylethyl methyl ether (PEME), the molecule behind kewra's signature lift.",
    story: [
      "The flowering season is short and intense, peaking with the monsoon. Spathes are hand-picked at dawn and carried to local distillation units the same day — freshness is everything for kewra.",
      "Flowers are hydro-distilled in copper degs. Depending on the grade, the vapours are collected as kewra water, absorbed into sandalwood oil to make attar, or concentrated into ruh kewra, the precious essential oil.",
    ],
    colour: "#d9b84a",
    colourName: "Colourless to pale gold",
    accent: "#c9a227",
    partUsed: "Male flowers (spathes)",
    method: "Hydro-distillation (deg-bhapka)",
    origin: "Ganjam coastal belt, Odisha",
    aroma: ["Sweet", "Honeyed", "Floral", "Fruity", "Green"],
    profile: { Woody: 2, Earthy: 2, Smoky: 0, Spicy: 2, Sweet: 9, Green: 5 },
    notes: { top: "Honeyed green lift", heart: "Rosy, fruity floral", base: "Soft sweet musk" },
    season: [6, 7, 8, 9],
    seasonLabel: "Monsoon flowering on the Ganjam coast (approx. Jul – Oct)",
    forms: [
      { name: "Ruh Kewra", note: "Kewra essential oil, highly concentrated" },
      { name: "Kewra Attar", note: "Co-distilled into a sandalwood base" },
      { name: "Kewra Water", note: "Aromatic distillate (grades on request)" },
    ],
    uses: ["Attars & fine perfumery", "Flavour houses (on request)", "Cosmetics & toiletries", "Incense", "Traditional & festive products"],
    images: {
      hero: { src: "kewra-coast", alt: "Screw-pine trees with spiky leaf crowns and stilt roots on a sandy coastline", w: 1280, h: 853 },
    },
    credits: [
      { file: "Pandanu odori 111025-19693 bml.JPG", author: "Wibowo Djatmiko (Wie146)", license: "CC BY-SA 3.0", note: "Screw-pine growing on the coast" },
    ],
  },
  {
    slug: "oud",
    name: "Oud",
    altNames: "Agarwood · Agar · Aloeswood · Dehn al Oudh",
    botanical: "Aquilaria malaccensis (syn. A. agallocha)",
    family: "Thymelaeaceae",
    teaser: "Deep, resinous and endlessly complex — the rarest wood in perfumery.",
    headline: "Liquid gold from the forests of Assam.",
    intro:
      "Oud is born when the Aquilaria tree defends itself — its pale heartwood slowly darkens with a fragrant resin. Distilled, that resin becomes one of the world's most treasured perfume materials: woody, balsamic, leathery and sweet, with a depth that unfolds over hours.",
    story: [
      "India's agarwood tradition centres on Assam, where the tree is now widely grown in homestead gardens and plantations. We work with plantation-grown agarwood, selecting resin-rich wood by hand.",
      "The wood is chipped, soaked for weeks and then slowly hydro-distilled over several days. The oil is separated, rested and aged — and like the finest oils, it continues to mellow in the bottle.",
    ],
    colour: "#4a2a17",
    colourName: "Deep amber to dark brown",
    accent: "#8b5a2b",
    partUsed: "Resinous heartwood",
    method: "Soak & slow hydro-distillation",
    origin: "Plantation agarwood from Assam & North-East India",
    aroma: ["Woody", "Balsamic", "Leathery", "Smoky", "Sweet"],
    profile: { Woody: 10, Earthy: 6, Smoky: 6, Spicy: 4, Sweet: 5, Green: 1 },
    notes: { top: "Bright resin, faint fruit", heart: "Leather, balsam, honeyed wood", base: "Dark woods, animalic smoke" },
    season: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    seasonLabel: "Distilled year-round from selected plantation wood",
    forms: [
      { name: "Pure Oud Oil", note: "Hydro-distilled from Assam agarwood" },
      { name: "Oud Attar", note: "Blended with sandalwood & florals" },
      { name: "Oud compound", note: "Perfumery & incense grade" },
    ],
    uses: ["Luxury & niche perfumery", "Attars", "Bakhoor & incense", "Premium cosmetics", "Private-label fragrance"],
    compliance:
      "Agarwood (Aquilaria spp.) is listed in CITES Appendix II. International shipments need the appropriate CITES documentation — talk to us about your destination before ordering.",
    images: {
      hero: { src: "oud-aquilaria", alt: "Small pale flowers and glossy leaves of an Aquilaria agarwood tree", w: 1600, h: 1200 },
      detail: { src: "oud-chips", alt: "A pile of split agarwood chips with dark resin streaks", w: 394, h: 314, single: true },
    },
    credits: [
      { file: "Aquilaria malaccensis - Agar Wood, Eaglewood - Indian Aloewood at Munnar (2).jpg", author: "Vinayaraj", license: "CC BY-SA 4.0", note: "Aquilaria in flower" },
      { file: "Agarwood.jpg", author: "Hafizmuar at English Wikipedia", license: "CC BY-SA 3.0", note: "Agarwood chips" },
    ],
  },
];

// TODO: confirm each of these reflects how you actually operate.
export const pillars = [
  { icon: "source", title: "Distilled at source", body: "Our stills sit close to where each botanical grows, so flowers and roots reach the deg fresh — not after days in transit." },
  { icon: "copper", title: "Traditional craft, modern checks", body: "Copper deg-bhapka distillation for attars and steam distillation for oils, with each lot sampled and documented before dispatch." },
  { icon: "trace", title: "Lot-level traceability", body: "Every drum carries a lot number linked to its source region, distillation date and test record." },
  { icon: "sample", title: "Samples before you commit", body: "Evaluate a lot in your own lab or formulation before a bulk order. What you approve is what you receive." },
  { icon: "scale", title: "From kilos to drums", body: "Flexible quantities for perfumers, incense makers and brands — with steady supply planned around each harvest season." },
  { icon: "globe", title: "Export-ready", body: "Export packing, documentation support and clear communication, from first enquiry to delivery." },
];

export const process = [
  { step: "01", title: "Harvest", body: "Botanicals gathered at peak season from trusted growers and collectors." },
  { step: "02", title: "Prepare", body: "Sorting, cleaning, shade-drying or soaking — each material on its own terms." },
  { step: "03", title: "Distil", body: "Copper deg-bhapka or steam distillation, slow and unhurried." },
  { step: "04", title: "Rest & filter", body: "Oils are separated, matured, decanted and filtered." },
  { step: "05", title: "Test & record", body: "Lot sampled and documented; reference sample retained." },
  { step: "06", title: "Pack & ship", body: "Sealed in suitable containers with labels, lot numbers and paperwork." },
];

export const industries = [
  "Perfumers & fragrance houses",
  "Attar & ittar makers",
  "Incense & agarbatti manufacturers",
  "Cosmetics & personal care",
  "Aromatherapy & wellness brands",
  "Private-label & export buyers",
];

export const faqs = [
  { q: "Do you send samples?", a: "Yes. Tell us which oils and grades you're evaluating and your intended application, and we'll arrange samples so you can test before ordering in bulk." },
  { q: "What is your minimum order quantity?", a: "It depends on the oil and grade — rare materials like oud are sold in smaller quantities than kewra or nagarmotha. Share your requirement and we'll confirm availability and MOQ." },
  { q: "Which documents come with an order?", a: "Each lot is supplied with its lot number and the product documentation agreed with you at the time of order. Let us know any specific documents your market or customer requires." },
  { q: "Do you ship internationally?", a: "We support export orders. Some materials, such as agarwood (oud), are regulated under CITES, so please mention your destination country in your enquiry." },
  { q: "Can you develop a custom blend or private label?", a: "Yes — we can work with you on attar blends, compounds and packaging for your own brand." },
];
