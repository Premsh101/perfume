// Fallback deploy: packs ./dist into a single Worker (files as Data modules) → ./.worker
// Use when the static-assets upload API is unavailable. Normal route is `npm run deploy`.
import { readdirSync, statSync, mkdirSync, rmSync, copyFileSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";

const SRC = "dist", OUT = ".worker";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, "files"), { recursive: true });
const files = walk(SRC).filter((f) => !f.endsWith("_headers"));
const imports = [], entries = [];
files.forEach((f, i) => {
  copyFileSync(f, join(OUT, "files", `${i}.bin`));
  imports.push(`import f${i} from "./files/${i}.bin";`);
  entries.push(`  ${JSON.stringify("/" + f.slice(SRC.length + 1).replace(/\\/g, "/"))}: [f${i}, ${JSON.stringify(TYPES[extname(f)] || "application/octet-stream")}],`);
});
writeFileSync(join(OUT, "index.js"), `${imports.join("\n")}
const FILES = {
${entries.join("\n")}
};
const SECURITY = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};
const cache = (p) => p.startsWith("/assets/") ? "public, max-age=31536000, immutable" : p.startsWith("/images/") ? "public, max-age=2592000" : "public, max-age=0, must-revalidate";
const send = (p, status = 200, head = false) => new Response(head ? null : FILES[p][0], { status, headers: { "Content-Type": FILES[p][1], "Cache-Control": status === 404 ? "no-store" : cache(p), ...SECURITY } });
export default {
  fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    const head = request.method === "HEAD";
    let p = decodeURIComponent(url.pathname);
    if (FILES[p]) return send(p, 200, head);
    if (p.endsWith("/") && FILES[p + "index.html"]) return send(p + "index.html", 200, head);
    if (FILES[p + "/index.html"]) return Response.redirect(url.origin + p + "/" + url.search, 308);
    return send("/404.html", 404, head);
  },
};
`);
writeFileSync(join(OUT, "wrangler.json"), JSON.stringify({ name: "shrinika-fragrances", main: "index.js", compatibility_date: "2026-05-15", rules: [{ type: "Data", globs: ["**/*.bin"], fallthrough: false }], workers_dev: true, routes: [{ pattern: "shrinikafragrances.com", custom_domain: true }, { pattern: "www.shrinikafragrances.com", custom_domain: true }], observability: { enabled: true } }, null, 2));
console.log(`Bundled ${files.length} files → ${OUT}/`);
