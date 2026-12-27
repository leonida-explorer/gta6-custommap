import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { GARAGE_NOTES } from "./garageNotes";

const all = JSON.parse(readFileSync("public/data/locations.json", "utf8")) as {
  id: string;
  name: string;
  type?: string;
}[];

test("every note belongs to a pin of that name", () => {
  for (const [id, n] of Object.entries(GARAGE_NOTES)) expect(all.find((x) => x.id === id)?.name, id).toBe(n.name);
});
