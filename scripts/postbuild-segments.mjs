/**
 * Runs automatically after `npm run build`.
 *
 * Next.js 16's static export writes per-route prefetch data as nested files
 * (out/cv/__next.cv/__PAGE__.txt), but the client router requests them as one
 * dot-joined filename (out/cv/__next.cv.__PAGE__.txt). On a plain static host
 * that request 404s, logging console errors on every link prefetch.
 * This copies each nested file to the name the client asks for.
 */
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name.startsWith("__next.")) flatten(full, dir);
      else walk(full);
    }
  }
}

/** Copies every file under a `__next.*` folder to `<parent>/<folder>.<sub>.<path>`. */
function flatten(segmentDir, parent) {
  for (const name of readdirSync(segmentDir)) {
    const full = join(segmentDir, name);
    if (statSync(full).isDirectory()) {
      flatten(full, parent);
      continue;
    }
    const flatName = relative(parent, full).split(sep).join(".");
    copyFileSync(full, join(parent, flatName));
    copied += 1;
  }
}

walk(OUT);
console.log(`postbuild: mirrored ${copied} route segment file(s) for static hosting.`);
