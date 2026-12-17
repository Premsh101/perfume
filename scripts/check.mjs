// Verifies every internal link, image and asset referenced by the built HTML exists in ./dist.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "dist";
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const html = walk(OUT).filter((f) => f.endsWith(".html"));
const resolve = (u) => {
  const p = decodeURIComponent(u.split(/[?#]/)[0]);
  if (p.endsWith("/")) return join(OUT, p, "index.html");
  return existsSync(join(OUT, p)) ? join(OUT, p) : join(OUT, p, "index.html");
};
let bad = 0, checked = 0;
for (const f of html) {
  const src = readFileSync(f, "utf8");
  const refs = [...src.matchAll(/(?:href|src)="(\/[^"]*)"/g), ...src.matchAll(/srcset="([^"]+)"/g)]
    .flatMap((m) => (m[0].startsWith("srcset") ? m[1].split(",").map((s) => s.trim().split(" ")[0]) : [m[1]]))
    .filter((u) => u.startsWith("/") && !u.startsWith("//"));
  for (const r of refs) {
    checked++;
    if (!existsSync(resolve(r))) { bad++; console.error(`✗ ${f}: ${r}`); }
  }
  for (const id of [...src.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])) {
    checked++;
    if (!src.includes(`id="${id}"`)) { bad++; console.error(`✗ ${f}: #${id}`); }
  }
}
console.log(`${html.length} pages, ${checked} references checked, ${bad} broken.`);
process.exit(bad ? 1 : 0);
