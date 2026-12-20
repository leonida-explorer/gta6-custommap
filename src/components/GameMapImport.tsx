// fork: Options menu row that imports the game's pause map (src/gameMap.ts) and removes it again.
import { createSignal, Show } from "solid-js";
import { lang } from "../i18n";
import { hasGameMap, importGameMap, removeGameMap } from "../gameMap";
import { useApp } from "../state";

const TR = lang === "tr";
export const GAME_TEXT = TR
  ? {
      title: "Oyun haritası",
      label: "Oyun",
      need: "Önce oyun haritasını içe aktar.",
      how: "1) LeonidaPedia'dan gta6-map-tiles.zip dosyasını indir (17 MB). 2) Aşağıdan o dosyayı seç.",
      page: "İndirme sayfasını aç",
      pick: "ZIP dosyasını seç",
      working: "İçe aktarılıyor… {done}/{all}",
      ok: "Cihazda ✓ ({n} parça). Gece/Gündüz yanındaki Oyun'u seç.",
      bad: "Bu dosya okunamadı. gta6-map-tiles.zip dosyasını seçtiğinden emin ol.",
      remove: "Cihazdan sil",
    }
  : {
      title: "Game map",
      label: "Game",
      need: "Import the game map first.",
      how: "1) Download gta6-map-tiles.zip from LeonidaPedia (17 MB). 2) Pick that file below.",
      page: "Open the download page",
      pick: "Choose the ZIP file",
      working: "Importing… {done}/{all}",
      ok: "On this device ✓ ({n} tiles). Pick Game next to Night/Day.",
      bad: "Couldn't read this file. Make sure it is gta6-map-tiles.zip.",
      remove: "Remove from device",
    };
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k]));

export function GameMapImport() {
  const app = useApp();
  const [have, setHave] = createSignal(false);
  const [note, setNote] = createSignal("");
  const [busy, setBusy] = createSignal(false);
  void hasGameMap().then(setHave);
  let input!: HTMLInputElement;

  const onFile = async () => {
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    setBusy(true);
    try {
      const n = await importGameMap(file, (done, all) => setNote(fill(GAME_TEXT.working, { done, all })));
      setNote(fill(GAME_TEXT.ok, { n }));
      setHave(true);
    } catch {
      setNote(GAME_TEXT.bad);
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    await removeGameMap();
    setHave(false);
    setNote("");
    if (app.state.filters.style === "game") app.setFilters({ style: "night" });
  };

  return (
    <div class="offline" id="game-map-import">
      <strong class="item offline-title">{GAME_TEXT.title}</strong>
      <Show when={!have()}>
        <p class="item offline-note">{GAME_TEXT.how}</p>
        <a class="item" href="https://leonidapedia.wiki/downloads/maps" target="_blank" rel="noopener">
          {GAME_TEXT.page} ↗
        </a>
      </Show>
      <input ref={input} type="file" accept=".zip,application/zip" hidden onChange={() => void onFile()} />
      <Show when={!busy()}>
        <button class="item" type="button" onClick={() => input.click()}>
          {GAME_TEXT.pick}
        </button>
      </Show>
      <Show when={note()}>
        <p class="item offline-note">{note()}</p>
      </Show>
      <Show when={have() && !busy()}>
        <button class="item" type="button" onClick={() => void remove()}>
          {GAME_TEXT.remove}
        </button>
      </Show>
    </div>
  );
}
