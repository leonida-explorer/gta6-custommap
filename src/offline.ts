// fork: downloads the whole site into the service worker's cache, so the map works with no signal
// everywhere, not only in the areas already viewed. The build writes offline-files.json (vite.config.ts,
// offlineList): every file with its size and a content hash. A file is fetched again only when its hash
// changed, so "check for updates" downloads just what a data sync replaced.
//
// Requests carry an x-offline header, which public/sw.js lets through to the network untouched; the
// response is then stored under the plain URL, where the service worker looks for it.

export type Entry = [path: string, size: number, hash: string];
export type OfflineList = { total: number; files: Entry[] };
export type Status = { missing: number; missingBytes: number; total: number; totalBytes: number };

const LIST = "offline-files.json";
const HASHES = "offline-hashes.json"; // path → hash of what is in the cache now
const HEADER = { "x-offline": "1" };
const PARALLEL = 8;

async function scope() {
  const reg = await navigator.serviceWorker.ready;
  return reg.scope;
}
const cacheName = (sc: string) => `map:${sc}`; // the same name as in public/sw.js
const urlOf = (sc: string, path: string) => new URL(path === "index.html" ? "./" : path, sc).href;

export const supported = () => typeof window !== "undefined" && "serviceWorker" in navigator && "caches" in window;

/** The newest list from the network, else the copy saved with the last download. */
async function loadList(sc: string): Promise<OfflineList> {
  const cache = await caches.open(cacheName(sc));
  const url = urlOf(sc, LIST);
  if (!navigator.onLine) {
    const hit = await cache.match(url);
    if (hit) return (await hit.json()) as OfflineList;
  }
  try {
    const res = await fetch(url, { headers: HEADER, cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    await cache.put(url, res.clone());
    return (await res.json()) as OfflineList;
  } catch (err) {
    const hit = await cache.match(url);
    if (hit) return (await hit.json()) as OfflineList;
    throw err;
  }
}

async function loadHashes(sc: string): Promise<Record<string, string>> {
  const hit = await (await caches.open(cacheName(sc))).match(urlOf(sc, HASHES));
  return hit ? ((await hit.json()) as Record<string, string>) : {};
}

async function saveHashes(sc: string, hashes: Record<string, string>) {
  const cache = await caches.open(cacheName(sc));
  await cache.put(
    urlOf(sc, HASHES),
    new Response(JSON.stringify(hashes), { headers: { "content-type": "application/json" } }),
  );
}

/** How much of the site is not in the cache yet, or is older than the site. */
export async function status(): Promise<Status> {
  const sc = await scope();
  const [list, hashes] = await Promise.all([loadList(sc), loadHashes(sc)]);
  const todo = list.files.filter(([p, , h]) => hashes[p] !== h);
  return {
    missing: todo.length,
    missingBytes: todo.reduce((n, [, s]) => n + s, 0),
    total: list.files.length,
    totalBytes: list.total,
  };
}

/**
 * Fetches every file that is missing or changed. Progress is reported in bytes; what finished is kept
 * even if the page closes, so running it again carries on where it stopped.
 */
export async function download(onProgress: (doneBytes: number, totalBytes: number) => void, signal?: AbortSignal) {
  // Ask the browser not to clear this site's storage when space runs low (Chrome, Edge, Firefox;
  // Safari keeps a Home Screen app's storage anyway).
  void navigator.storage?.persist?.().catch(() => false);
  const sc = await scope();
  const [list, hashes] = await Promise.all([loadList(sc), loadHashes(sc)]);
  const cache = await caches.open(cacheName(sc));
  const todo = list.files.filter(([p, , h]) => hashes[p] !== h);
  const totalBytes = todo.reduce((n, [, s]) => n + s, 0);
  let doneBytes = 0;
  let sinceSave = 0;
  let next = 0;
  let failed = 0;
  onProgress(0, totalBytes);

  const worker = async () => {
    while (next < todo.length && !signal?.aborted) {
      const [path, size, hash] = todo[next++];
      const url = urlOf(sc, path);
      try {
        const res = await fetch(url, { headers: HEADER, cache: "no-store", signal });
        if (!res.ok) throw new Error(`${res.status} ${path}`);
        await cache.put(url, res);
        hashes[path] = hash;
        if (++sinceSave >= 300) {
          sinceSave = 0;
          await saveHashes(sc, hashes);
        }
      } catch {
        if (signal?.aborted) return;
        failed++;
      }
      doneBytes += size;
      onProgress(doneBytes, totalBytes);
    }
  };
  try {
    await Promise.all(Array.from({ length: PARALLEL }, worker));
  } finally {
    await saveHashes(sc, hashes);
  }
  return { failed };
}

export const mb = (bytes: number) => Math.max(0, Math.round(bytes / 1048576));
