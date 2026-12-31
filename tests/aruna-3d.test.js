import test from "node:test";
import assert from "node:assert/strict";
import { ujiUkuranAsli } from "./ukur.js";
import d from "../src/designs/aruna-minimalis/data.js";
import { fasad } from "../src/designs/aruna-minimalis/fasad.js";

ujiUkuranAsli(test, d, [
  ["dapur", [1.95, 5.0], 0.6], ["kamar mandi", [0.75, 4.55], 0.55], ["kamar utama", [3.5, 2.4], 0.6],
  ["kamar anak", [3.6, 3.55], 0.6], ["depan lemari utama", [5.2, 2.05], 0.5], ["shower", [1.1, 5.4], 0.45],
]);

test("Aruna: fasad sama dengan model (atap tidak menjorok ke samping, posisi pohon)", () => {
  const svg = fasad(d);
  assert.match(svg, /points="86,122 200,58 314,122"/);
  assert.match(svg, new RegExp(`data-pohon="${d.pohon}"`));
});
