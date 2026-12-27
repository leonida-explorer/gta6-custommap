// fork: while the panel's search box has text, the map shows only what it found, whatever categories,
// district or vehicle chips are set. Clearing the box brings the map back as it was. The text lives here
// rather than in the Search component so the pill over the map can clear it when the panel is closed.
import { createSignal } from "solid-js";
import { has, normalize, rank, type Entry, type Searchable } from "./search";

export const [query, setQueryText] = createSignal("");

// The signal is for the interface; the plain copy is what the map reads while drawing, since a Solid 2
// signal shows a new value only after the current update settles (as in vehicleTypes.ts).
let current: Set<string> | undefined;
const [ids, setIds] = createSignal<Set<string> | undefined>(undefined);
export { ids as searchIds };
export const activeSearch = () => current;

let redraw: (fit: string[]) => void = () => {};
/** The map view says here how to draw the pins again and bring the given locations into view. */
export const onSearchChange = (fn: typeof redraw) => {
  redraw = fn;
};

function apply(next: Set<string> | undefined) {
  if (!next && !current) return;
  current = next;
  setIds(next);
  redraw(next ? [...next] : []);
}

let timer: ReturnType<typeof setTimeout> | undefined;
let pending: (() => Set<string> | undefined) | undefined;
/** Sets the text and, once typing pauses, narrows the map to `find()`; undefined shows the map as usual. */
export function setSearch(text: string, find: () => Set<string> | undefined) {
  setQueryText(text);
  clearTimeout(timer);
  pending = find;
  timer = setTimeout(flushSearch, 300);
}
/** Applies a search still waiting for typing to pause, for a result picked straight away. */
export function flushSearch() {
  clearTimeout(timer);
  const find = pending;
  pending = undefined;
  if (find) apply(find());
}
export function clearSearch() {
  clearTimeout(timer);
  pending = undefined;
  setQueryText("");
  apply(undefined);
}

/**
 * Every location a search is about, best first. Names and category names count before anything else:
 * "infernus" gives the Infernuses, not the places whose notes mention one, and "saat" gives the watches.
 * Only when no name matches do districts, real-life places and descriptions count, then small typos.
 */
export function findOnly<T extends Searchable>(index: Entry<T>[], raw: string, categories: (kind: string) => string) {
  const q = normalize(raw);
  const words = q.split(" ").filter(Boolean);
  if (q.length < 2 || !words.length) return undefined;
  const kinds = new Map<string, boolean>();
  const inKind = (kind: string) => {
    let hit = kinds.get(kind);
    if (hit === undefined) {
      const parts = normalize(categories(kind)).split(" ");
      kinds.set(kind, (hit = words.every((w) => parts.some((p) => p.startsWith(w)))));
    }
    return hit;
  };
  // "garaj" or "garage" also finds the garages without the word in their name (Domestic Timbers)
  const isType = (it: T) => [it.type, it.l10n?.type].some((x) => x && normalize(x) === q);
  const near = new Map(words.map((w) => [w, new Map<string, boolean>()]));
  const tries: [boolean, (e: Entry<T>) => boolean][] = [
    [false, (e) => words.every((w) => e.name.includes(w)) || inKind(e.it.kind) || isType(e.it)],
    [false, (e) => words.every((w) => e.text.includes(w))],
    [true, (e) => words.every((w) => has(e.name, w, true, near.get(w)))],
    [true, (e) => words.every((w) => has(e.text, w, true, near.get(w)))],
  ];
  for (const [fuzzy, test] of tries) {
    const hits = index.filter(test);
    if (!hits.length) continue;
    const scored = hits.map((e) => ({ e, r: rank(e.name, q, words, fuzzy) }));
    scored.sort((a, b) => a.r - b.r || a.e.name.length - b.e.name.length);
    return { items: scored.map((s) => s.e.it), fuzzy };
  }
  return { items: [] as T[], fuzzy: false };
}
