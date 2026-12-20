import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, relative, sep } from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import solid from "@solidjs/vite-plugin";

import { REPO_URL, SITE_URL } from "./scripts/site.ts";

// Credits link to the repo; link previews need the absolute site address, so index.html gets it as %SITE_URL%.

const siteUrl = (): Plugin => ({
  name: "site-url",
  transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", SITE_URL),
});

/** Names in public/<dir>, with `ext` stripped; without `ext`, every entry as is. */
const list = (dir: string, ext = "") =>
  readdirSync(`public/${dir}`)
    .filter((f) => !f.startsWith(".") && f.endsWith(ext))
    .map((f) => (ext ? f.slice(0, -ext.length) : f))
    .sort();

// Everything in public/ is served as-is. assets.json is the index to it: one URL that lists
// every hosted file, so other sites and tools can find the data without reading this repo.
const assetIndex = (): Plugin => ({
  name: "asset-index",
  apply: "build",
  generateBundle() {
    const index = {
      name: "Open GTA 6 Map",
      source: REPO_URL,
      license: `CC BY 4.0, credit "Open GTA 6 Map" with a link to ${REPO_URL}. Lucide icons in icons/*.svg are ISC.`,
      note: "Paths are relative to this file. Map units: x = (gx + 16384) / 32, y = (16384 - gy) / 32.",
      data: Object.fromEntries(list("data", ".json").map((n) => [n, `data/${n}.json`])),
      tiles: {
        styles: list("tiles"),
        url: "tiles/{style}/{z}/{z},{y},{x}.webp",
        tileSize: 256,
        minZoom: 0,
        maxZoom: 5,
        crs: "Leaflet CRS.Simple, 1024 units square at zoom 0, latitude = -y",
      },
      pins: {
        url: "icons/pins/{type}.webp",
        types: JSON.parse(readFileSync("public/icons/pins/index.json", "utf8")) as string[],
      },
      icons: { url: "icons/{kind}.svg", kinds: list("icons", ".svg") },
      screenshots: list("screenshots").map((f) => `screenshots/${f}`),
      // Written after this by scripts/export-mobile.ts; docs/mobile.md explains them.
      mobile: {
        styles: list("tiles").map((s) => `mobile/style-${s}.json`),
        version: "mobile/version.json",
        geojson: "mobile/geojson/{kind}.geojson",
        pmtiles: list("tiles").map((s) => `${REPO_URL}/releases/download/tiles/leonida-${s}.pmtiles`),
      },
    };
    this.emitFile({ type: "asset", fileName: "assets.json", source: JSON.stringify(index, null, 2) + "\n" });
  },
});

// fork: lists every built file with its size and a content hash in dist/offline-files.json, for the
// "download everything for offline" button (src/offline.ts). Runs last, after public/ is copied.
const offlineList = (): Plugin => ({
  name: "offline-list",
  apply: "build",
  closeBundle: {
    order: "post",
    handler() {
      const out = "dist";
      const skip = new Set(["sw.js", "offline-files.json", "CNAME", ".nojekyll"]);
      const files: [string, number, string][] = [];
      const walk = (dir: string) => {
        for (const name of readdirSync(dir).sort()) {
          const full = join(dir, name);
          const st = statSync(full);
          if (st.isDirectory()) walk(full);
          else {
            const rel = relative(out, full).split(sep).join("/");
            if (skip.has(rel) || rel.startsWith("pr-preview/")) continue;
            const hash = createHash("sha1").update(readFileSync(full)).digest("base64url").slice(0, 12);
            files.push([rel, st.size, hash]);
          }
        }
      };
      walk(out);
      const total = files.reduce((n, f) => n + f[1], 0);
      writeFileSync(join(out, "offline-files.json"), JSON.stringify({ total, files }));
    },
  },
});

// base './' keeps every URL relative, so one build works at the Pages root and under pr-preview/pr-<n>/.
export default defineConfig({
  base: "./",
  define: { __REPO_URL__: JSON.stringify(REPO_URL) },
  plugins: [solid(), assetIndex(), siteUrl(), offlineList()],
  build: { target: "es2022" },
  test: { include: ["src/**/*.test.ts", "scripts/**/*.test.ts"] },
});
