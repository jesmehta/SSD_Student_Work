// make-og-preview.mjs -- remakes og-preview.jpg, the 1200 x 630 link-preview image
// (Open Graph) for this gallery.
//
// Usage, from anywhere, with Playwright installed (npm i playwright):
//   1. serve this gallery folder, e.g.  python -m http.server 8000  (run inside ssd-emergent-tech-2026-27/)
//   2. node dev-tools/make-og-preview.mjs [url] [out]   (default url: http://localhost:8000/)
//
// It screenshots the hero at 1200 x 630 and writes og-preview.jpg next to index.html.
// Keep the result under ~300 KB (WhatsApp drops larger previews). Not published: the
// Cabinet allowlist lists og-preview.jpg but not dev-tools/.

import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const url = process.argv[2] || "http://localhost:8000/";
// Optional 2nd argument: output path (for running a copy of this script from elsewhere).
const out = process.argv[3] || path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "og-preview.jpg");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "networkidle" });
// Hide the return link: the preview should show the exhibition, not site navigation.
await page.addStyleTag({ content: ".back-link{visibility:hidden}" });
await page.waitForTimeout(800);
await page.screenshot({ path: out, type: "jpeg", quality: 82 });
await browser.close();
console.log(`wrote ${out} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
