// fork: with the panel closed, a pill over the map says a search is narrowing it, and clears it.
import { Show } from "solid-js";
import { lang } from "../i18n";
import { clearSearch, query, searchIds } from "../searchOnly";
import { useApp } from "../state";

export const SEARCH_TEXT =
  lang === "tr"
    ? { only: "Haritada sadece bu {n} sonuç var", clear: "Temizle", pill: "Arama: {q} ({n})", end: "Aramayı temizle" }
    : { only: "Only these {n} are on the map", clear: "Clear", pill: "Search: {q} ({n})", end: "Clear the search" };

export function SearchPill() {
  const app = useApp();
  return (
    <Show when={searchIds() && !app.state.panel.open}>
      <button type="button" class="search-pill" aria-label={SEARCH_TEXT.end} onClick={clearSearch}>
        <bdi>
          {SEARCH_TEXT.pill.replace("{n}", String(searchIds()?.size ?? 0)).replace("{q}", () => query().trim())}
        </bdi>
        <span aria-hidden="true">×</span>
      </button>
    </Show>
  );
}
