// fork: small interface helpers that need script, kept out of upstream files.

// The category tab row scrolls sideways: a mouse wheel scrolls it too, and a tab that is picked while
// partly hidden slides fully into view.
document.addEventListener(
  "wheel",
  (e) => {
    const row = (e.target as Element | null)?.closest?.(".tabs");
    if (!(row instanceof HTMLElement) || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    if (row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft += e.deltaY;
    e.preventDefault();
  },
  { passive: false },
);
document.addEventListener("click", (e) => {
  const tab = (e.target as Element | null)?.closest?.('.tabs [role="tab"]');
  if (tab) tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
});

// A scrollbar the row always shows, whatever the device (iPad and phones only show theirs while the row
// moves): a thin bar along its bottom edge, drawn as a background so it stays put while the tabs scroll.
function track(row: HTMLElement) {
  const update = () => {
    const ratio = row.clientWidth / row.scrollWidth;
    row.classList.toggle("fork-scrolls", ratio < 0.999);
    row.style.setProperty("--fork-thumb-w", `${(ratio * 100).toFixed(2)}%`);
    const room = row.scrollWidth - row.clientWidth;
    row.style.setProperty("--fork-thumb-x", `${room > 0 ? ((row.scrollLeft / room) * 100).toFixed(2) : 0}%`);
  };
  row.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(row);
  update();
}
const seen = new WeakSet<Element>();
new MutationObserver(() => {
  for (const row of document.querySelectorAll<HTMLElement>(".tabs"))
    if (!seen.has(row)) {
      seen.add(row);
      track(row);
    }
}).observe(document.documentElement, { childList: true, subtree: true });
