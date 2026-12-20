// fork: sub-filters for the Standout vehicles category: by vehicle type and by in-game set. The data has
// neither field, so the type is read from the model name (and a few set names that are one type only)
// and the set from the description's "Set: ..." fact. New vehicles from an upstream sync get sorted the
// same way; a model this list doesn't know counts as a car.
import { createSignal } from "solid-js";

export const VEHICLE_KIND = "vehicle"; // standout vehicles (blue pins)
export const REQUEST_KIND = "vehicle-request"; // vehicle requests (yellow pins)
export const SPAWN_KIND = "vehicle-spawn"; // vehicle spawns (green pins)
/** The Vehicles group's categories, in the order they are listed. */
export const VEHICLE_KINDS = [REQUEST_KIND, VEHICLE_KIND, SPAWN_KIND];
export const VEHICLES_GROUP = "Vehicles";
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
// Kept per device, like the rest of the map's view. Keys: "<kind>|t:<type>" and "<kind>|s:<set>".
const STORE = "fork.vehicleSubs2";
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
  const h = current;
  if (!h.size || !VEHICLE_KINDS.includes(it.kind)) return true;
  const v = vehicleInfo(it);
  return !h.has(`${it.kind}|t:${v.t}`) && !h.has(`${it.kind}|s:${v.s}`);
}

// --- The Vehicles group ------------------------------------------------------------------------------
type Cats = {
  groups: string[];
  kinds: {
    key: string;
    name: string;
    group: string;
    colour: string;
    icon: string;
    pinnable: boolean;
    completion?: boolean;
  }[];
};

/**
 * Moves the vehicle categories into their own group, before Other, as three categories by pin colour:
 * vehicle requests (yellow), standout vehicles (blue) and vehicle spawns (green). Upstream keeps them in one
 * Collectibles category and colours each pin by its id; the data files stay untouched.
 */
export function splitVehicles(cats: Cats, locations: { id: string; kind: string }[], lang: string) {
  const tr = lang === "tr";
  const base = cats.kinds.find((k) => k.key === VEHICLE_KIND);
  if (!base || cats.kinds.some((k) => k.key === REQUEST_KIND)) return;
  // The pin colour comes from the id: vehicle-request-* yellow, standout-vehicle-* blue, vehicle-spawn-* green.
  for (const it of locations)
    if (it.kind === VEHICLE_KIND)
      it.kind = it.id.startsWith("vehicle-request")
        ? REQUEST_KIND
        : it.id.startsWith("vehicle-spawn")
          ? SPAWN_KIND
          : VEHICLE_KIND;
  const other = cats.groups.indexOf("Other");
  cats.groups.splice(other < 0 ? cats.groups.length : other, 0, VEHICLES_GROUP);
  const made = [
    {
      ...base,
      key: REQUEST_KIND,
      name: tr ? "Sarı · Araç teslimatları" : "Yellow · Vehicle requests",
      colour: "#ffd166",
      completion: false,
    },
    { ...base, name: tr ? "Mavi · Özel araçlar" : "Blue · Standout vehicles", colour: "#4cc9f0" },
    {
      ...base,
      key: SPAWN_KIND,
      name: tr ? "Yeşil · Araç noktaları" : "Green · Vehicle spots",
      colour: "#52b788",
      completion: false,
    },
  ].map((k) => ({ ...k, group: VEHICLES_GROUP }));
  cats.kinds.splice(cats.kinds.indexOf(base), 1, ...made);
}
