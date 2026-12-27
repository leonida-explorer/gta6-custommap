import { expect, test } from "vitest";
import { buildIndex, normalize } from "./search";
import { findOnly } from "./searchOnly";

const cat = (k: string) => ({ watch: "Lüks saatler", vehicle: "Özel araçlar", fish: "Balık tutma" })[k] ?? k;
const index = buildIndex(
  [
    { id: "a", kind: "vehicle", name: "Pegassi Infernus" },
    { id: "b", kind: "vehicle", name: "Grotti Cheetah", description: "Next to an Infernus" },
    { id: "c", kind: "watch", name: "Crowex Ambassador" },
    { id: "d", kind: "fish", name: "Lake spot", district: "Hamlet" },
    { id: "g", kind: "safehouse", name: "Domestic Timbers", type: "Garage", l10n: { type: "Garaj" } },
  ],
  cat,
);
const ids = (q: string) => findOnly(index, q, cat)?.items.map((i) => i.id);

test("a name beats a mention in a description", () => expect(ids("infernus")).toEqual(["a"]));
test("a category name finds the whole category", () => expect(ids("saat")).toEqual(["c"]));
test("falls back to district and other text", () => expect(ids("hamlet")).toEqual(["d"]));
test("allows a typo when nothing matches", () => expect(ids("crowxe")).toEqual(["c"]));
test("nothing found is an empty list, no query is undefined", () => {
  expect(ids("zzzzzz")).toEqual([]);
  expect(ids(" ")).toBeUndefined();
});
test("Turkish dotless i matches i", () => {
  expect(normalize("Balık")).toBe("balik");
  expect(ids("balik")).toEqual(["d"]);
});

test("a type finds everything of that type", () => {
  expect(ids("garaj")).toEqual(["g"]);
  expect(ids("garage")).toEqual(["g"]);
});
