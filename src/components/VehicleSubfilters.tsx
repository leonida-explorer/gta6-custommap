// fork: under the Standout vehicles row, chips that show or hide vehicles by type and by in-game set
// (src/vehicleTypes.ts). Tap a chip to switch it; "Only" leaves just that one. The choice is kept per device.
import { For, Show } from "solid-js";
import { useApp } from "../state";
import { lang } from "../i18n";
import { hidden, NO_SET, setHiddenKeys, vehicleInfo, VEHICLE_KIND, VTYPES, type VType } from "../vehicleTypes";

const TR = lang === "tr";
const TYPE_NAME: Record<VType, string> = TR
  ? { car: "Araba", moto: "Motosiklet", bicycle: "Bisiklet", boat: "Tekne", air: "Hava aracı", other: "Diğer" }
  : { car: "Cars", moto: "Motorcycles", bicycle: "Bicycles", boat: "Boats", air: "Aircraft", other: "Other" };
const TX = TR
  ? {
      title: "Alt filtreler",
      type: "Tür",
      set: "Set",
      noSet: "Sette değil",
      all: "Tümü",
      none: "Hiçbiri",
      only: "sadece",
    }
  : { title: "Sub-filters", type: "Type", set: "Set", noSet: "No set", all: "All", none: "None", only: "only" };

export function VehicleSubfilters() {
  const app = useApp();
  const vehicles = app.data.items.filter((it) => it.kind === VEHICLE_KIND);
  const typeCount = (t: VType) => vehicles.filter((it) => vehicleInfo(it).t === t);
  const setNames = [...new Set(vehicles.map((it) => vehicleInfo(it).s).filter((s) => s !== NO_SET))].sort();
  const sets = [...setNames, NO_SET];
  const setItems = (s: string) => vehicles.filter((it) => vehicleInfo(it).s === s);
  const typeKeys = VTYPES.filter((t) => typeCount(t).length).map((t) => `t:${t}`);
  const setKeys = sets.map((s) => `s:${s}`);

  const apply = (keys: Iterable<string>) => {
    setHiddenKeys(keys);
    // Ask the map to draw its pins again; the vehicle category is switched on if it was off.
    if (!app.state.filters.kinds.has(VEHICLE_KIND)) app.showKinds([VEHICLE_KIND], true);
    app.map()?.foundChanged();
  };
  const toggle = (key: string) => {
    const next = new Set(hidden());
    if (next.has(key)) next.delete(key);
    else next.add(key);
    apply(next);
  };
  /** Hides every other chip in the same row (types or sets), keeping the other row as it is. */
  const only = (key: string, row: string[]) =>
    apply([...[...hidden()].filter((k) => !row.includes(k)), ...row.filter((k) => k !== key)]);
  const showRow = (row: string[], on: boolean) =>
    apply(on ? [...hidden()].filter((k) => !row.includes(k)) : [...new Set([...hidden(), ...row])]);

  const found = (list: { id: string }[]) => list.filter((it) => app.state.found.has(it.id)).length;

  const Chip = (p: { k: string; label: string; list: { id: string }[]; row: string[] }) => (
    <span class={hidden().has(p.k) ? "vchip off" : "vchip"}>
      <button
        type="button"
        class="vchip-main"
        aria-pressed={hidden().has(p.k) ? "false" : "true"}
        onClick={() => toggle(p.k)}
      >
        {p.label} <small>{`${found(p.list)}/${p.list.length}`}</small>
      </button>
      <button type="button" class="vchip-only" title={`${p.label}: ${TX.only}`} onClick={() => only(p.k, p.row)}>
        ◎
      </button>
    </span>
  );

  return (
    <details class="vsub">
      <summary>
        {TX.title}
        <Show when={hidden().size}>
          <em>{hidden().size}</em>
        </Show>
      </summary>
      <div class="vsub-head">
        <strong>{TX.type}</strong>
        <button type="button" onClick={() => showRow(typeKeys, true)}>
          {TX.all}
        </button>
        <button type="button" onClick={() => showRow(typeKeys, false)}>
          {TX.none}
        </button>
      </div>
      <div class="vchips">
        <For each={VTYPES.filter((t) => typeCount(t).length)}>
          {(t) => <Chip k={`t:${t}`} label={TYPE_NAME[t]} list={typeCount(t)} row={typeKeys} />}
        </For>
      </div>
      <div class="vsub-head">
        <strong>{TX.set}</strong>
        <button type="button" onClick={() => showRow(setKeys, true)}>
          {TX.all}
        </button>
        <button type="button" onClick={() => showRow(setKeys, false)}>
          {TX.none}
        </button>
      </div>
      <div class="vchips">
        <For each={sets}>
          {(s) => <Chip k={`s:${s}`} label={s === NO_SET ? TX.noSet : s} list={setItems(s)} row={setKeys} />}
        </For>
      </div>
    </details>
  );
}
