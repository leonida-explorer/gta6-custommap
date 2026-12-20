// fork: the "Game" base map, the game's own pause map. Its tiles are not hosted here: you download
// gta6-map-tiles.zip from LeonidaPedia (https://leonidapedia.wiki/downloads/maps) and pick it in the
// Options menu. The tiles are unpacked into this site's cache on the device, and a gamemap:// protocol
// draws MapLibre's tiles from them.
//
// The pack's tiles/{z}/{x}/{y}.png (256 px, zoom 0 to 6) place a game position at zoom-0 pixel
// px = (gx + 14336) / 96, py = (13312 - gy) / 96 (its README). The map's units are x = (gx + 16384) / 32,
// y = (16384 - gy) / 32 (vite.config.ts, assets.json), so in units the pack's zoom-0 tile starts at
// (64, 96) and is 768 units wide: unit = 64 + 3 * px, 96 + 3 * py.
import { addProtocol } from "maplibre-gl";
import { OFFSET, WORLD } from "./coords";

const PREFIX = "gamemap/";
const META = `${PREFIX}meta.json`;
const MAX_Z = 6;
const UNIT_X0 = 64,
  UNIT_Y0 = 96,
  UNITS_Z0 = 768; // units one zoom-0 pack tile covers
const OUT = 512; // MapLibre tile size in px (the base source's tileSize)
const SEA = "#83b3d4"; // the pack's open water, behind tiles it doesn't have

async function scope() {
  return (await navigator.serviceWorker.ready).scope;
}
const cacheName = (sc: string) => `map:${sc}`; // the same cache as public/sw.js and src/offline.ts

let ready: boolean | undefined;
/** Whether the pack was imported on this device. */
export async function hasGameMap(): Promise<boolean> {
  if (ready !== undefined) return ready;
  if (!("caches" in window) || !("serviceWorker" in navigator)) return (ready = false);
  try {
    const sc = await scope();
    ready = !!(await (await caches.open(cacheName(sc))).match(new URL(META, sc).href));
  } catch {
    ready = false;
  }
  return ready;
}

// --- Import ----------------------------------------------------------------------------------------
type Entry = { name: string; method: number; size: number; offset: number };

/** The ZIP's file list, from its central directory (no ZIP64: the pack is small). */
function listZip(buf: ArrayBuffer): Entry[] {
  const v = new DataView(buf);
  let eocd = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--)
    if (v.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  if (eocd < 0) throw new Error("not a zip");
  const count = v.getUint16(eocd + 10, true);
  let p = v.getUint32(eocd + 16, true);
  const dec = new TextDecoder();
  const out: Entry[] = [];
  for (let n = 0; n < count; n++) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error("bad zip directory");
    const method = v.getUint16(p + 10, true),
      size = v.getUint32(p + 20, true),
      nameLen = v.getUint16(p + 28, true),
      extraLen = v.getUint16(p + 30, true),
      commentLen = v.getUint16(p + 32, true),
      offset = v.getUint32(p + 42, true);
    out.push({ name: dec.decode(new Uint8Array(buf, p + 46, nameLen)), method, size, offset });
    p += 46 + nameLen + extraLen + commentLen;
  }
  return out;
}

async function readEntry(buf: ArrayBuffer, e: Entry): Promise<Blob> {
  const v = new DataView(buf);
  const start = e.offset + 30 + v.getUint16(e.offset + 26, true) + v.getUint16(e.offset + 28, true);
  const raw = new Blob([new Uint8Array(buf, start, e.size)]);
  if (e.method === 0) return raw;
  if (e.method !== 8) throw new Error(`unsupported compression ${e.method}`);
  return new Response(raw.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob();
}

/** Unpacks gta6-map-tiles.zip into the cache. Returns how many tiles were stored. */
export async function importGameMap(file: File, onProgress: (done: number, total: number) => void) {
  const buf = await file.arrayBuffer();
  const tiles = listZip(buf).filter((e) => /(^|\/)tiles\/\d+\/\d+\/\d+\.png$/.test(e.name));
  if (!tiles.length) throw new Error("no tiles");
  const sc = await scope();
  const cache = await caches.open(cacheName(sc));
  void navigator.storage?.persist?.().catch(() => false);
  let done = 0;
  onProgress(0, tiles.length);
  const queue = [...tiles];
  const worker = async () => {
    for (let e = queue.shift(); e; e = queue.shift()) {
      const m = /tiles\/(\d+)\/(\d+)\/(\d+)\.png$/.exec(e.name)!;
      const png = await readEntry(buf, e);
      await cache.put(
        new URL(`${PREFIX}${m[1]}/${m[2]}/${m[3]}.png`, sc).href,
        new Response(png, { headers: { "content-type": "image/png" } }),
      );
      onProgress(++done, tiles.length);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  await cache.put(new URL(META, sc).href, new Response(JSON.stringify({ tiles: done, imported: Date.now() })));
  ready = true;
  return done;
}

/** Removes the imported tiles from this device. */
export async function removeGameMap() {
  const sc = await scope();
  const cache = await caches.open(cacheName(sc));
  const base = new URL(PREFIX, sc).href;
  for (const req of await cache.keys()) if (req.url.startsWith(base)) await cache.delete(req);
  ready = false;
}

// --- Drawing -----------------------------------------------------------------------------------------
const bitmaps = new Map<string, Promise<ImageBitmap | null>>(); // a small cache of decoded pack tiles
let base: string | undefined;

function packTile(z: number, x: number, y: number): Promise<ImageBitmap | null> {
  const key = `${z}/${x}/${y}`;
  let hit = bitmaps.get(key);
  if (hit) {
    bitmaps.delete(key); // move to the end: most recently used
    bitmaps.set(key, hit);
    return hit;
  }
  hit = (async () => {
    base ??= new URL(PREFIX, await scope()).href;
    const res = await caches.match(`${base}${key}.png`);
    return res ? createImageBitmap(await res.blob()) : null;
  })().catch(() => null);
  bitmaps.set(key, hit);
  if (bitmaps.size > 300) {
    const oldest = bitmaps.keys().next().value!;
    void bitmaps.get(oldest)?.then((b) => b?.close());
    bitmaps.delete(oldest);
  }
  return hit;
}

/** Draws MapLibre tile z/x/y (OUT px, Web Mercator over WORLD units) from the pack's tiles. */
async function drawTile(z: number, x: number, y: number): Promise<ArrayBuffer> {
  const span = WORLD / 2 ** z; // units this tile covers
  const u0 = x * span - OFFSET,
    v0 = y * span - OFFSET;
  // The coarsest pack level with at least one pack pixel per output pixel.
  const g = Math.min(MAX_Z, Math.max(0, Math.ceil(Math.log2((UNITS_Z0 * OUT) / (256 * span)))));
  const scale = (256 * 2 ** g) / UNITS_Z0; // pack px per unit at level g
  const sx0 = (u0 - UNIT_X0) * scale,
    sy0 = (v0 - UNIT_Y0) * scale,
    sw = span * scale; // source px the tile covers
  const k = OUT / sw;
  const canvas = new OffscreenCanvas(OUT, OUT);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = SEA;
  ctx.fillRect(0, 0, OUT, OUT);
  ctx.imageSmoothingQuality = "high";
  const n = 2 ** g;
  const draws: Promise<void>[] = [];
  for (let tx = Math.floor(sx0 / 256); tx <= Math.floor((sx0 + sw - 1e-6) / 256); tx++)
    for (let ty = Math.floor(sy0 / 256); ty <= Math.floor((sy0 + sw - 1e-6) / 256); ty++) {
      if (tx < 0 || ty < 0 || tx >= n || ty >= n) continue;
      draws.push(
        packTile(g, tx, ty).then((img) => {
          // Half a pixel of overlap hides seams between neighbours when scaled.
          if (img) ctx.drawImage(img, (tx * 256 - sx0) * k - 0.5, (ty * 256 - sy0) * k - 0.5, 256 * k + 1, 256 * k + 1);
        }),
      );
    }
  await Promise.all(draws);
  return (await canvas.convertToBlob({ type: "image/png" })).arrayBuffer();
}

addProtocol("gamemap", async (params) => {
  const m = /^gamemap:\/\/(\d+)\/(\d+)\/(\d+)/.exec(params.url);
  if (!m) throw new Error(`bad tile ${params.url}`);
  return { data: await drawTile(+m[1], +m[2], +m[3]) };
});

export const GAME_TILE_URL = "gamemap://{z}/{x}/{y}";
