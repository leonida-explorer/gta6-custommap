// fork: the "download everything for offline use" row in the Options menu (src/offline.ts).
import { createSignal, Show } from "solid-js";
import { lang } from "../i18n";
import { download, mb, status, supported, type Status } from "../offline";

const TEXT = {
  tr: {
    title: "Çevrimdışı kullanım",
    check: "Kontrol ediliyor…",
    ready: "Hepsi cihazda ✓ ({mb} MB)",
    missing: "{mb} MB indirilecek ({n} dosya)",
    get: "Tümünü indir",
    update: "Güncellemeleri indir",
    recheck: "Güncellemeleri kontrol et",
    working: "İndiriliyor… %{p} ({done} / {all} MB)",
    stop: "Durdur",
    failed: "{n} dosya inmedi; tekrar dene.",
    offline: "İnternet yok: son durumu kontrol edemedim.",
    hint: "Wi-Fi'da indir. Bittiğinde harita internetsiz de tamamen çalışır.",
    unsupported: "Bu tarayıcı çevrimdışı indirmeyi desteklemiyor.",
  },
  en: {
    title: "Offline use",
    check: "Checking…",
    ready: "All on this device ✓ ({mb} MB)",
    missing: "{mb} MB to download ({n} files)",
    get: "Download everything",
    update: "Download updates",
    recheck: "Check for updates",
    working: "Downloading… {p}% ({done} / {all} MB)",
    stop: "Stop",
    failed: "{n} files failed; try again.",
    offline: "No connection: couldn't check for updates.",
    hint: "Use Wi-Fi. When it finishes, the whole map works with no signal.",
    unsupported: "This browser can't save the map for offline use.",
  },
};
const tx = (key: keyof (typeof TEXT)["en"], vars: Record<string, string | number> = {}) =>
  (lang === "tr" ? TEXT.tr : TEXT.en)[key].replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));

export function OfflineDownload() {
  const [info, setInfo] = createSignal<Status | undefined>();
  const [note, setNote] = createSignal("");
  const [busy, setBusy] = createSignal(false);
  const [done, setDone] = createSignal(0);
  const [all, setAll] = createSignal(0);
  let abort: AbortController | undefined;

  const refresh = async () => {
    setNote("");
    try {
      setInfo(await status());
    } catch {
      setNote(tx("offline"));
    }
  };

  const start = async () => {
    abort = new AbortController();
    setBusy(true);
    setNote("");
    try {
      const r = await download((d, a) => {
        setDone(d);
        setAll(a);
      }, abort.signal);
      if (r.failed) setNote(tx("failed", { n: r.failed }));
    } catch {
      setNote(tx("offline"));
    } finally {
      setBusy(false);
      await refresh();
    }
  };

  if (!import.meta.env.PROD) return null; // the service worker only runs in the built site
  if (!supported())
    return (
      <p class="item offline-note">
        {tx("title")}: {tx("unsupported")}
      </p>
    );
  setTimeout(() => void refresh(), 0);

  const pct = () => (all() ? Math.floor((done() / all()) * 100) : 0);
  return (
    <div class="offline">
      <strong class="item offline-title">{tx("title")}</strong>
      <Show
        when={!busy()}
        fallback={
          <>
            <p class="item offline-note">{tx("working", { p: pct(), done: mb(done()), all: mb(all()) })}</p>
            <progress class="offline-bar" max={100} value={pct()} />
            <button class="item" type="button" onClick={() => abort?.abort()}>
              {tx("stop")}
            </button>
          </>
        }
      >
        <p class="item offline-note">
          {info()
            ? info()!.missing
              ? tx("missing", { mb: Math.max(1, mb(info()!.missingBytes)), n: info()!.missing })
              : tx("ready", { mb: mb(info()!.totalBytes) })
            : tx("check")}
        </p>
        <Show when={info()?.missing}>
          <button class="item" type="button" title={tx("hint")} onClick={() => void start()}>
            {info()!.missing === info()!.total ? tx("get") : tx("update")}
          </button>
        </Show>
        <button class="item" type="button" onClick={() => void refresh()}>
          {tx("recheck")}
        </button>
      </Show>
      <Show when={note()}>
        <p class="item offline-note">{note()}</p>
      </Show>
    </div>
  );
}
