// Generated SVG artwork: no external image dependencies.

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Traditional deg-bhapka copper still, animated steam & drip. */
export function stillSVG({ id = "still", title = "Illustration of a traditional copper deg-bhapka still" } = {}) {
  return `<svg class="still" viewBox="0 0 520 420" role="img" aria-labelledby="${id}-t" xmlns="http://www.w3.org/2000/svg">
  <title id="${id}-t">${esc(title)}</title>
  <defs>
    <linearGradient id="${id}-cu" x1="0" x2="1">
      <stop offset="0" stop-color="#7a3b1c"/><stop offset=".45" stop-color="#d98a4e"/><stop offset=".6" stop-color="#f0b27a"/><stop offset="1" stop-color="#8c4520"/>
    </linearGradient>
    <linearGradient id="${id}-bh" x1="0" x2="1">
      <stop offset="0" stop-color="#6b3418"/><stop offset=".5" stop-color="#c97a42"/><stop offset="1" stop-color="#6b3418"/>
    </linearGradient>
    <linearGradient id="${id}-brick" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d3b26"/><stop offset="1" stop-color="#4c2114"/>
    </linearGradient>
    <linearGradient id="${id}-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7fb7a4" stop-opacity=".75"/><stop offset="1" stop-color="#2f6b5a" stop-opacity=".9"/>
    </linearGradient>
    <radialGradient id="${id}-fire" cx=".5" cy="1" r=".9">
      <stop offset="0" stop-color="#ffe08a"/><stop offset=".45" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- ground -->
  <ellipse cx="260" cy="392" rx="240" ry="14" fill="#000" opacity=".25"/>
  <!-- hearth -->
  <g>
    <path d="M70 300 h200 v90 h-200z" fill="url(#${id}-brick)"/>
    <g stroke="#2e130b" stroke-opacity=".45" stroke-width="2">
      <path d="M70 330h200M70 360h200M120 300v30M190 300v30M155 330v30M225 330v30M100 360v30M170 360v30M240 360v30"/>
    </g>
    <path d="M135 390 q35 -60 70 0z" fill="#1d0b06"/>
    <g class="fire">
      <path d="M145 390 q10 -40 25 -45 q-4 22 12 30 q6 -18 4 -28 q20 20 10 43z" fill="url(#${id}-fire)"/>
    </g>
  </g>
  <!-- deg (copper pot) -->
  <path d="M88 300 q-14 -78 72 -104 h20 q86 26 72 104z" fill="url(#${id}-cu)"/>
  <path d="M150 196 h40 l-3 -12 h-34z" fill="#8c4520"/>
  <ellipse cx="170" cy="184" rx="22" ry="5" fill="#b8693a"/>
  <path d="M98 262 q72 18 144 0" stroke="#5c2a12" stroke-opacity=".35" stroke-width="3" fill="none"/>
  <!-- clay seal + chonga (bamboo pipe) -->
  <path d="M176 182 L372 128" stroke="#a57d3f" stroke-width="12" stroke-linecap="round"/>
  <path d="M176 182 L372 128" stroke="#d8b46a" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 26" opacity=".8"/>
  <!-- water tank -->
  <path d="M318 250 h150 v140 h-150z" fill="#3b2a1d"/>
  <path d="M324 270 h138 v114 h-138z" fill="url(#${id}-water)"/>
  <path class="ripple" d="M324 272 q17 -5 34 0 t34 0 t34 0 t36 0" stroke="#cfe8dc" stroke-opacity=".6" stroke-width="2" fill="none"/>
  <!-- bhapka (receiver) -->
  <path d="M352 380 q-26 -70 18 -112 q14 -12 16 -28 h12 q2 16 16 28 q44 42 18 112z" fill="url(#${id}-bh)"/>
  <path d="M378 128 q8 0 9 12 v100 h-12 v-100 q0 -12 3 -12z" fill="#6b3418" opacity=".0"/>
  <path d="M372 128 q14 -2 14 14 v98" stroke="#a57d3f" stroke-width="10" fill="none" stroke-linecap="round"/>
  <!-- steam -->
  <g class="steam" fill="none" stroke="#e9f2ea" stroke-linecap="round" stroke-width="5" opacity=".55">
    <path class="s1" d="M160 178 q-12 -18 0 -36 t0 -36"/>
    <path class="s2" d="M180 176 q12 -18 0 -36 t0 -36"/>
    <path class="s3" d="M402 258 q-8 -14 0 -28"/>
  </g>
  <!-- drip -->
  <circle class="drip" cx="380" cy="246" r="4" fill="#f2c063"/>
</svg>`;
}

// colour helpers (build-time)
const hex = (c) => c.replace("#", "").match(/../g).map((x) => parseInt(x, 16));
const mix = (c, t, k) => "#" + hex(c).map((v, i) => Math.round(v + (t[i] - v) * k).toString(16).padStart(2, "0")).join("");
const darken = (c, k) => mix(c, [0, 0, 0], k);
const lighten = (c, k) => mix(c, [255, 255, 255], k);

/**
 * Heavy-glass flacon: thick base, inner oil cavity with meniscus, brushed-gold cap,
 * foil-bordered label carrying the monogram.
 */
export function bottleSVG({ colour = "#c9a227", id = "b", label = "", sub = "100% Organic", size = "md" } = {}) {
  const edge = darken(colour, 0.45), mid = colour, glow = lighten(colour, 0.28);
  const fs = label.length > 9 ? 11.6 : label.length > 6 ? 14.5 : 19;
  return `<svg class="bottle bottle--${size}" viewBox="0 0 240 430" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${id}-cap" x1="0" x2="1">
      <stop offset="0" stop-color="#5d4415"/><stop offset=".12" stop-color="#b08a3a"/><stop offset=".3" stop-color="#f3dc9c"/><stop offset=".42" stop-color="#caa552"/><stop offset=".7" stop-color="#8f6c25"/><stop offset=".88" stop-color="#d9b866"/><stop offset="1" stop-color="#5d4415"/>
    </linearGradient>
    <linearGradient id="${id}-capv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <linearGradient id="${id}-glass" x1="0" x2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".07" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset=".93" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".34"/>
    </linearGradient>
    <linearGradient id="${id}-oil" x1="0" x2="1">
      <stop offset="0" stop-color="${edge}"/><stop offset=".22" stop-color="${mid}"/><stop offset=".55" stop-color="${glow}"/><stop offset=".8" stop-color="${mid}"/><stop offset="1" stop-color="${edge}"/>
    </linearGradient>
    <linearGradient id="${id}-oilv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
    <linearGradient id="${id}-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".25" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient>
    <radialGradient id="${id}-caustic" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${glow}" stop-opacity=".55"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    <clipPath id="${id}-cav"><rect x="50" y="176" width="140" height="196" rx="9"/></clipPath>
  </defs>
  <!-- light through the oil, and contact shadow -->
  <ellipse cx="120" cy="410" rx="110" ry="16" fill="url(#${id}-caustic)"/>
  <ellipse cx="120" cy="405" rx="86" ry="6" fill="#000" opacity=".4"/>
  <!-- cap -->
  <rect x="86" y="20" width="68" height="96" rx="5" fill="url(#${id}-cap)"/>
  <rect x="86" y="20" width="68" height="96" rx="5" fill="url(#${id}-capv)"/>
  <ellipse cx="120" cy="22.5" rx="32" ry="3.2" fill="#f7e6b4" opacity=".55"/>
  <path d="M86 96h68M86 101h68" stroke="#4a350f" stroke-opacity=".5" stroke-width="1"/>
  <path d="M86 97.2h68M86 102.2h68" stroke="#fff3cf" stroke-opacity=".45" stroke-width=".7"/>
  <!-- collar & neck -->
  <rect x="96" y="116" width="48" height="12" rx="2" fill="url(#${id}-cap)"/>
  <rect x="100" y="128" width="40" height="26" fill="url(#${id}-glass)" stroke="#fff" stroke-opacity=".35"/>
  <!-- body: outer glass -->
  <path d="M100 152 H140 Q146 152 150 156 L196 158 Q208 159 208 172 V386 Q208 400 194 400 H46 Q32 400 32 386 V172 Q32 159 44 158 L90 156 Q94 152 100 152Z" fill="#0b1a14" fill-opacity=".22"/>
  <!-- oil in inner cavity -->
  <g clip-path="url(#${id}-cav)">
    <rect x="50" y="176" width="140" height="196" fill="#fff" opacity=".05"/>
    <g class="oil"><path d="M30 204 q45 -7 90 0 t90 0 V380 H30Z" fill="url(#${id}-oil)"/><path d="M30 204 q45 -7 90 0 t90 0 V380 H30Z" fill="url(#${id}-oilv)"/>
    <path d="M30 204 q45 -7 90 0 t90 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/></g>
  </g>
  <!-- thick glass base -->
  <rect x="36" y="374" width="168" height="23" rx="8" fill="url(#${id}-base)"/>
  <path d="M46 376.5h148" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>
  <!-- outer glass sheen -->
  <path d="M100 152 H140 Q146 152 150 156 L196 158 Q208 159 208 172 V386 Q208 400 194 400 H46 Q32 400 32 386 V172 Q32 159 44 158 L90 156 Q94 152 100 152Z" fill="url(#${id}-glass)" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>
  <rect x="50" y="176" width="140" height="196" rx="9" fill="none" stroke="#fff" stroke-opacity=".18"/>
  <path d="M41 176 V380" stroke="#fff" stroke-opacity=".75" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M58 186 V362" stroke="#fff" stroke-opacity=".16" stroke-width="7" stroke-linecap="round"/>
  <path d="M199 180 V376" stroke="#fff" stroke-opacity=".3" stroke-width="1.4" stroke-linecap="round"/>
  ${label ? `<!-- label -->
  <rect x="68" y="236" width="104" height="112" fill="#f6f0e1"/>
  <rect x="72" y="240" width="96" height="104" fill="none" stroke="#b8923f" stroke-width=".9"/>
  <rect x="74.5" y="242.5" width="91" height="99" fill="none" stroke="#b8923f" stroke-width=".4"/>
  <image href="/images/logo-sm.webp" x="107" y="248" width="26" height="42"/>
  <text x="120" y="${fs > 16 ? 312 : 310}" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-size="${fs}" letter-spacing=".06em" fill="#12301f">${esc(label.toUpperCase())}</text>
  <path d="M100 320h40" stroke="#b8923f" stroke-width=".7"/>
  <text x="120" y="332" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="600" font-size="5.6" letter-spacing=".22em" fill="#4d6456">${esc(sub.toUpperCase())}</text>
  <rect x="68" y="236" width="104" height="112" fill="url(#${id}-glass)" opacity=".5"/>` : ""}
</svg>`;
}

/** Vertical wood-fired distillation unit: furnace + logs, vertical still, swan neck, condenser, separator. */
export function woodStillSVG({ id = "ws", labels = true } = {}) {
  const logEnd = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b98a55" stroke="#5a3a1c" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="none" stroke="#7a5229" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="#7a5229"/>`;
  const lab = (x, y, x2, y2, t, anchor = "start") => `<g class="wstill__lab"><path d="M${x} ${y} L${x2} ${y2}" /><circle cx="${x}" cy="${y}" r="2.4"/><text x="${x2 + (anchor === "start" ? 6 : -6)}" y="${y2 + 4}" text-anchor="${anchor}">${t}</text></g>`;
  return `<svg class="wstill" viewBox="-90 -6 830 526" role="img" aria-labelledby="${id}-t ${id}-d" xmlns="http://www.w3.org/2000/svg">
  <title id="${id}-t">Wood-fired vertical distillation unit</title>
  <desc id="${id}-d">A vertical copper still sits on a brick furnace fed with firewood. Vapour passes through a swan-neck pipe to a water-cooled condenser and collects in a separator.</desc>
  <defs>
    <linearGradient id="${id}-cu" x1="0" x2="1"><stop offset="0" stop-color="#5e2c14"/><stop offset=".18" stop-color="#a85a2e"/><stop offset=".42" stop-color="#eeb07a"/><stop offset=".55" stop-color="#cf8850"/><stop offset=".85" stop-color="#8a4421"/><stop offset="1" stop-color="#522510"/></linearGradient>
    <linearGradient id="${id}-pipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eeb07a"/><stop offset="1" stop-color="#7a3b1c"/></linearGradient>
    <linearGradient id="${id}-brick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4630"/><stop offset="1" stop-color="#4f2416"/></linearGradient>
    <linearGradient id="${id}-tank" x1="0" x2="1"><stop offset="0" stop-color="#30483f"/><stop offset=".4" stop-color="#6f948a"/><stop offset="1" stop-color="#2a3f37"/></linearGradient>
    <radialGradient id="${id}-fire" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".4" stop-color="#ffa53d"/><stop offset="1" stop-color="#e8481c" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
    <pattern id="${id}-bp" width="44" height="26" patternUnits="userSpaceOnUse"><path d="M0 0h44M0 13h44M0 0v13M22 13v13" stroke="#2c120a" stroke-opacity=".5" stroke-width="2" fill="none"/></pattern>
  </defs>
  <ellipse cx="360" cy="496" rx="330" ry="14" fill="#000" opacity=".3"/>
  <!-- chimney -->
  <rect x="96" y="150" width="30" height="230" fill="#3a1b10"/><rect x="92" y="142" width="38" height="12" fill="#52281a"/>
  <g class="wstill__smoke" fill="none" stroke="#dfe9e0" stroke-linecap="round" stroke-width="7" opacity=".35"><path d="M111 138 q-16 -22 0 -44 t0 -44"/><path d="M111 138 q18 -26 2 -52 t6 -50"/></g>
  <!-- furnace -->
  <path d="M120 360 h260 v134 h-260z" fill="url(#${id}-brick)"/><path d="M120 360 h260 v134 h-260z" fill="url(#${id}-bp)"/>
  <rect x="112" y="350" width="276" height="14" fill="#6b3421"/>
  <ellipse cx="250" cy="470" rx="110" ry="46" fill="url(#${id}-glow)"/>
  <path d="M190 494 v-48 q60 -56 120 0 v48z" fill="#160804"/>
  <g>${logEnd(222, 482, 9)}${logEnd(243, 484, 10)}${logEnd(266, 483, 9)}${logEnd(286, 485, 8)}</g>
  <g class="wstill__fire"><path d="M206 486 q8 -34 22 -40 q-3 18 10 26 q4 -22 0 -34 q26 18 22 40 q8 -10 6 -22 q20 16 12 34z" fill="url(#${id}-fire)"/><path d="M228 486 q6 -18 16 -22 q0 10 8 14 q4 -8 2 -14 q12 10 8 22z" fill="#fff3bf" opacity=".85"/></g>
  <!-- firewood stack -->
  <g>${[0, 1, 2, 3].map((i) => logEnd(420 + i * 24, 482)).join("")}${[0, 1, 2].map((i) => logEnd(432 + i * 24, 461)).join("")}${[0, 1].map((i) => logEnd(444 + i * 24, 440)).join("")}</g>
  <!-- vertical still -->
  <path d="M168 350 V150 q0 -64 82 -64 q82 0 82 64 V350z" fill="url(#${id}-cu)"/>
  <path d="M168 190h164M168 290h164" stroke="#4a1f0c" stroke-opacity=".5" stroke-width="5"/>
  <path d="M168 187h164M168 287h164" stroke="#ffd9b0" stroke-opacity=".35" stroke-width="1.5"/>
  <g fill="#4a1f0c" opacity=".6">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${180 + i * 20}" cy="190" r="1.8"/><circle cx="${180 + i * 20}" cy="290" r="1.8"/>`).join("")}</g>
  <ellipse cx="250" cy="238" rx="30" ry="34" fill="#7a3b1c" stroke="#3d190a" stroke-width="3"/><ellipse cx="250" cy="238" rx="22" ry="26" fill="none" stroke="#eeb07a" stroke-opacity=".5"/><rect x="246" y="230" width="8" height="16" rx="2" fill="#3d190a"/>
  <path d="M186 150 V340" stroke="#fff" stroke-opacity=".22" stroke-width="8" stroke-linecap="round"/>
  <!-- charging funnel, basket and falling raw material -->
  <path d="M186 74 h40 l-9 30 h-22z" fill="url(#${id}-cu)" stroke="#4a1f0c" stroke-opacity=".5"/>
  <ellipse cx="206" cy="74" rx="20" ry="4" fill="#3d190a"/>
  <g transform="rotate(28 150 30)"><path d="M118 18 h64 l-8 30 h-48z" fill="#9a6b3a" stroke="#5a3a1c" stroke-width="2"/><path d="M122 28h56M125 38h50M134 18l-4 30M150 18v30M166 18l4 30" stroke="#5a3a1c" stroke-opacity=".6" stroke-width="1.2" fill="none"/><ellipse cx="150" cy="18" rx="32" ry="5" fill="#c97a8e"/></g>
  <g class="wstill__petals">${[["#d98aa0", 0], ["#e7a9b8", 7], ["#7f9a3c", -6], ["#c96a86", 4], ["#e7a9b8", -3], ["#b07a3e", 8], ["#d98aa0", -8], ["#7f9a3c", 2], ["#c96a86", -5], ["#e7a9b8", 6], ["#d98aa0", -2], ["#b07a3e", 3]].map(([c, dx], i) => `<ellipse class="wstill__petal" style="--i:${i};--dx:${dx}px" cx="${196 + dx}" cy="22" rx="7.5" ry="4.4" fill="${c}" transform="rotate(${i * 37} ${196 + dx} 22)"/>`).join("")}</g>
  <!-- swan neck -->
  <path d="M250 88 V62 Q250 34 282 34 H500 Q540 34 540 74 V150" fill="none" stroke="url(#${id}-pipe)" stroke-width="18" stroke-linecap="round"/>
  <path d="M250 84 V62 Q250 40 282 40 H500 Q534 40 534 74" fill="none" stroke="#ffe2c2" stroke-opacity=".45" stroke-width="2"/>
  <rect x="236" y="78" width="28" height="12" rx="2" fill="#7a3b1c"/>
  <path class="wstill__vapour" d="M250 84 V62 Q250 34 282 34 H500 Q540 34 540 74 V150" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 17"/>
  <!-- condenser tank with coil -->
  <rect x="474" y="150" width="132" height="236" rx="6" fill="url(#${id}-tank)" stroke="#1c2b25" stroke-width="3"/>
  <path d="M474 176h132M474 360h132" stroke="#1c2b25" stroke-opacity=".6" stroke-width="3"/>
  <path d="M540 150 V182 q-44 8 0 22 q44 14 0 28 q-44 14 0 28 q44 14 0 28 q-44 14 0 28 q44 12 0 26 V386" fill="none" stroke="#e5a26a" stroke-width="7" stroke-linecap="round" opacity=".9"/>
  <path class="wstill__coilflow" d="M540 150 V182 q-44 8 0 22 q44 14 0 28 q-44 14 0 28 q44 14 0 28 q-44 14 0 28 q44 12 0 26 V386" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 18"/>
  <path d="M486 164 V372" stroke="#fff" stroke-opacity=".2" stroke-width="6" stroke-linecap="round"/>
  <!-- outlet & separator -->
  <path d="M540 386 V404 H596" fill="none" stroke="url(#${id}-pipe)" stroke-width="8" stroke-linecap="round"/>
  <circle class="wstill__drip" cx="600" cy="412" r="4" fill="#f2c063"/>
  <path d="M574 494 q-18 -40 10 -62 h32 q28 22 10 62z" fill="#d9e6df" fill-opacity=".2" stroke="#e9f2ea" stroke-opacity=".6" stroke-width="2"/>
  <path d="M572 470 h56 q4 12 -2 24 h-52 q-6 -12 -2 -24z" fill="#7fb7a4" opacity=".45"/><rect class="wstill__oil" x="573" y="440" width="55" height="30" fill="#f2c063" opacity=".92"/>
  ${labels ? `<g>${lab(150, 430, 60, 430, "Wood fire", "end")}${lab(120, 40, 50, 60, "Raw material", "end")}${lab(168, 250, 60, 250, "Vertical still", "end")}${lab(400, 34, 400, 8, "Vapour")}${lab(606, 260, 650, 260, "Condenser")}${lab(630, 456, 656, 430, "Oil")}</g>` : ""}
</svg>`;
}

/** Rotating text seal around the monogram. */
export function sealSVG({ id = "seal", text = "100% ORGANIC · NO ARTIFICIAL FRAGRANCE · WOOD-FIRED DISTILLATION · " } = {}) {
  return `<svg class="seal" viewBox="0 0 200 200" role="img" aria-label="${esc(text.replace(/ · $/, ""))}" xmlns="http://www.w3.org/2000/svg">
  <defs><path id="${id}-p" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs>
  <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" stroke-width=".8"/>
  <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" stroke-width=".8"/>
  <g class="seal__ring"><text font-family="Manrope, sans-serif" font-weight="600" font-size="11.2" letter-spacing="2.6" fill="currentColor"><textPath href="#${id}-p" textLength="484">${esc(text)}</textPath></text></g>
  <image href="/images/logo-sm.webp" x="72" y="54" width="56" height="92"/>
</svg>`;
}

/** Hexagonal aroma radar from a { facet: 0..10 } profile. */
export function radarSVG(profile, { accent = "#c9a227", id = "r", title = "Aroma profile" } = {}) {
  const keys = Object.keys(profile);
  const n = keys.length, cx = 160, cy = 150, R = 110;
  const pt = (i, r) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const rings = [0.25, 0.5, 0.75, 1].map((f) => `<polygon points="${keys.map((_, i) => pt(i, R * f).map((v) => v.toFixed(1)).join(",")).join(" ")}" />`).join("");
  const spokes = keys.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join("");
  const shape = keys.map((k, i) => pt(i, (R * Math.max(profile[k], 0.4)) / 10).map((v) => v.toFixed(1)).join(",")).join(" ");
  const labels = keys.map((k, i) => {
    const [x, y] = pt(i, R + 22);
    const anchor = Math.abs(x - cx) < 4 ? "middle" : x > cx ? "start" : "end";
    return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}">${esc(k)}</text>`;
  }).join("");
  const dots = keys.map((k, i) => { const [x, y] = pt(i, (R * Math.max(profile[k], 0.4)) / 10); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5"/>`; }).join("");
  const desc = keys.map((k) => `${k} ${profile[k]} of 10`).join(", ");
  return `<svg class="radar" viewBox="-40 0 400 300" role="img" aria-labelledby="${id}-t ${id}-d" xmlns="http://www.w3.org/2000/svg" style="--accent:${accent}">
  <title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc)}</desc>
  <g class="radar__grid">${rings}${spokes}</g>
  <polygon class="radar__shape" points="${shape}"/>
  <g class="radar__dots">${dots}</g>
  <g class="radar__labels">${labels}</g>
</svg>`;
}

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function seasonStrip(active, accent) {
  return `<ol class="season" style="--accent:${accent}" aria-label="Typical season">
  ${MONTHS.map((m, i) => `<li class="${active.includes(i) ? "on" : ""}"><abbr title="${MONTHS_LONG[i]}">${m}</abbr><span class="sr-only">${active.includes(i) ? " — in season" : ""}</span></li>`).join("")}
</ol>`;
}

/** Small line icons */
const ICONS = {
  source: '<path d="M12 21c-4-3-7-6.5-7-10.5A7 7 0 0 1 12 3a7 7 0 0 1 7 7.5c0 4-3 7.5-7 10.5z"/><path d="M12 15c0-4 1.5-6 4-7.5M12 15c-.5-2-2-3.5-4-4"/>',
  copper: '<path d="M5 20h14M7 20c-2-5 0-10 5-11 5 1 7 6 5 11"/><path d="M12 9V5h-2M12 5l7-2"/>',
  trace: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  sample: '<path d="M10 3h4M11 3v4l-5 9a3 3 0 0 0 2.6 4.5h6.8A3 3 0 0 0 18 16l-5-9V3"/><path d="M8 14h8"/>',
  scale: '<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  leaf: '<path d="M5 19c0-9 5-14 15-15-1 10-6 15-15 15z"/><path d="M5 19 13 11"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  flame: '<path d="M12 3c1 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',
};
export function icon(name, cls = "icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

/** Brand mark: the SF monogram. */
export function logoMark(cls = "logo__mark") {
  return `<img class="${cls}" src="/images/logo-sm.webp" width="98" height="160" alt="">`;
}

/** Decorative botanical sprig used as section ornament. */
export function sprigSVG(cls = "sprig") {
  return `<svg class="${cls}" viewBox="0 0 200 60" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M10 30h180"/><path d="M100 30c-8-10-20-14-32-12 6 10 18 14 32 12zM100 30c8-10 20-14 32-12-6 10-18 14-32 12zM70 30c-6-7-14-9-22-8 4 7 12 9 22 8zM130 30c6-7 14-9 22-8-4 7-12 9-22 8z"/><circle cx="100" cy="30" r="3" fill="currentColor"/></svg>`;
}
