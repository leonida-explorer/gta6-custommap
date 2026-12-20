// fork: sub-filters for the Standout vehicles category: by vehicle type and by in-game set. The data has
// neither field, so the type is read from the model name (and a few set names that are one type only)
// and the set from the description's "Set: ..." fact. New vehicles from an upstream sync get sorted the
// same way; a model this list doesn't know counts as a car.
import { createSignal } from "solid-js";

export const VEHICLE_KIND = "vehicle";
export type VType = "car" | "moto" | "bicycle" | "boat" | "air" | "other";
export const VTYPES: VType[] = ["car", "moto", "bicycle", "boat", "air", "other"];
export const NO_SET = "";

// Checked in this order; the first that matches wins. Words are whole words in the lower-case name.
const RULES: [VType, RegExp][] = [
  [
    "air",
    /\b(helicopter|helicopters|seaplanes?|plane|planes|biplane|fighter jets?|supervolito|volatus|maverick|shamal|valkyrie|swift|buzzard|duster|mallard|millard|nimbus|mammatus|dodo|crake|sea sparrow|300-h|iron mule)\b/,
  ],
  [
    "boat",
    /\b(boat|speedboat|airboat|jet ski|seashark|squalo|kayak|cargo ship|bombora|s23|fathom|seacab|tao|dibnah|cb69|clarion|torlan|lure predator|l35p|l20s)\b/,
  ],
  ["bicycle", /\b(bmx|bicycle|scorcher|erode|aerobike|cruiser|crusher|lombike)\b/],
  [
    "moto",
    /\b(motorcycle|sovereign|cliffhanger|nightblade|zombie bobber|avarus|enduro|double-t|sanchez|manchez|sfb ?1000|carbon rs|carbos rs|fcr|frc|lectro|esskey|alvino|aphid|bf400|bati|akuma|hakuchou|pcj|faggio)\b/,
  ],
  [
    "other",
    /\b(caddy|boomazoom|street blazer|trail blazer|atv|utv|tanks?|bulldozer|excavator|telehandler|airtug|furrow|wastelander|waste lander)\b/,
  ],
];
// A set that holds one type only; used when the name alone says nothing.
const SET_TYPE: Record<string, VType> = { "Race Bikes": "moto", Chopper: "moto", "Pedal Power": "bicycle" };

/** "Set: Retro; ..." → "Retro"; no set → "". */
export const setOf = (description = "") => /^Set: ([^;]+)/.exec(description)?.[1].trim() ?? NO_SET;

export function typeOf(name: string, description = ""): VType {
  const n = name.toLowerCase();
  for (const [type, re] of RULES) if (re.test(n)) return type;
  return SET_TYPE[setOf(description)] ?? "car";
}

// --- What is hidden ----------------------------------------------------------------------------------
// Kept per device, like the rest of the map's view. Keys: "t:<type>" and "s:<set>".
const STORE = "fork.vehicleSubs";
const load = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? "[]") as string[];
  } catch {
    return [];
  }
};
// The signal drives the chips; the plain copy is what the map reads while drawing, since a Solid 2
// signal shows a new value only after the current update settles.
let current = new Set(load());
const [hidden, setHidden] = createSignal<Set<string>>(current);
export { hidden };

export function setHiddenKeys(keys: Iterable<string>) {
  const next = new Set(keys);
  current = next;
  setHidden(next);
  try {
    localStorage.setItem(STORE, JSON.stringify([...next]));
  } catch {
    /* private mode: lasts until reload */
  }
}

const cache = new Map<string, { t: VType; s: string }>();
export function vehicleInfo(it: { id: string; name: string; description?: string }) {
  let v = cache.get(it.id);
  if (!v) cache.set(it.id, (v = { t: typeOf(it.name, it.description), s: setOf(it.description) }));
  return v;
}

/** False for a standout vehicle whose type or set is switched off; true for everything else. */
export function subVisible(it: { id: string; kind: string; name: string; description?: string }) {
  if (it.kind !== VEHICLE_KIND) return true;
  const h = current;
  if (!h.size) return true;
  const v = vehicleInfo(it);
  return !h.has(`t:${v.t}`) && !h.has(`s:${v.s}`);
}
