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

/** Glass bottle tinted with the oil's colour. */
export function bottleSVG({ colour = "#c9a227", id = "b", label = "", size = "md" } = {}) {
  return `<svg class="bottle bottle--${size}" viewBox="0 0 120 220" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${id}-glass" x1="0" x2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".25" stop-color="#ffffff" stop-opacity=".08"/><stop offset=".8" stop-color="#ffffff" stop-opacity=".02"/><stop offset="1" stop-color="#ffffff" stop-opacity=".25"/>
    </linearGradient>
    <linearGradient id="${id}-oil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${colour}" stop-opacity=".75"/><stop offset="1" stop-color="${colour}"/>
    </linearGradient>
    <linearGradient id="${id}-cap" x1="0" x2="1">
      <stop offset="0" stop-color="#7a5a22"/><stop offset=".5" stop-color="#e6c477"/><stop offset="1" stop-color="#7a5a22"/>
    </linearGradient>
    <clipPath id="${id}-clip"><path d="M30 78 q-12 8 -12 26 v86 q0 18 18 18 h48 q18 0 18 -18 v-86 q0 -18 -12 -26 v-8 h-60z"/></clipPath>
  </defs>
  <ellipse cx="60" cy="212" rx="44" ry="5" fill="#000" opacity=".25"/>
  <rect x="42" y="18" width="36" height="40" rx="5" fill="url(#${id}-cap)"/>
  <path d="M46 26h28M46 34h28M46 42h28M46 50h28" stroke="#5c4216" stroke-opacity=".35"/>
  <rect x="38" y="56" width="44" height="16" rx="3" fill="url(#${id}-cap)"/>
  <g clip-path="url(#${id}-clip)">
    <rect x="0" y="0" width="120" height="220" fill="#ffffff" opacity=".07"/>
    <path class="oil" d="M0 112 q30 -6 60 0 t60 0 v120 h-120z" fill="url(#${id}-oil)"/>
  </g>
  <path d="M30 78 q-12 8 -12 26 v86 q0 18 18 18 h48 q18 0 18 -18 v-86 q0 -18 -12 -26 v-8 h-60z" fill="url(#${id}-glass)" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.5"/>
  <path d="M28 104 v80" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>
  ${label ? `<rect x="34" y="134" width="52" height="40" rx="3" fill="#f6f1e4" opacity=".95"/><text x="60" y="152" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="${label.length > 7 ? 8.6 : 11}" fill="#173a2a">${esc(label)}</text><path d="M44 160h32" stroke="#b08d3c" stroke-width="1"/><text x="60" y="169" text-anchor="middle" font-family="Manrope, sans-serif" font-size="5.5" letter-spacing=".8" fill="#3d5a4a">PURE · INDIA</text>` : ""}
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
};
export function icon(name, cls = "icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

/** Brand mark: leaf cradling a drop. */
export function logoMark(cls = "logo__mark") {
  return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#0f2e22" stroke="#c9a24a" stroke-width="1.2"/><path d="M11 27c0-9 5-14 17-15-1 11-6 16-17 15z" fill="#6f9e6a"/><path d="M11 27 21 17" stroke="#0f2e22" stroke-width="1.3" stroke-linecap="round"/><path d="M26 20s3 3.4 3 5.6a3 3 0 0 1-6 0c0-2.2 3-5.6 3-5.6z" fill="#e2b85c"/></svg>`;
}

export const faviconSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#0f2e22" stroke="#c9a24a" stroke-width="1.2"/><path d="M11 27c0-9 5-14 17-15-1 11-6 16-17 15z" fill="#6f9e6a"/><path d="M11 27 21 17" stroke="#0f2e22" stroke-width="1.3" stroke-linecap="round"/><path d="M26 20s3 3.4 3 5.6a3 3 0 0 1-6 0c0-2.2 3-5.6 3-5.6z" fill="#e2b85c"/></svg>`;

/** Decorative botanical sprig used as section ornament. */
export function sprigSVG(cls = "sprig") {
  return `<svg class="${cls}" viewBox="0 0 200 60" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M10 30h180"/><path d="M100 30c-8-10-20-14-32-12 6 10 18 14 32 12zM100 30c8-10 20-14 32-12-6 10-18 14-32 12zM70 30c-6-7-14-9-22-8 4 7 12 9 22 8zM130 30c6-7 14-9 22-8-4 7-12 9-22 8z"/><circle cx="100" cy="30" r="3" fill="currentColor"/></svg>`;
}
