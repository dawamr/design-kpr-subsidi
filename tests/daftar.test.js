import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DESIGNS } from "../src/lib/data/index.js";
import { FASAD } from "../src/designs/fasad.js";

/* client.js membaca import.meta.env milik Astro, jadi daftarnya diperiksa dari teks sumber. */
const client = readFileSync(new URL("../src/designs/client.js", import.meta.url), "utf8");

test("setiap desain punya denah 2D, model 3D, dan fasad sendiri", () => {
  for (const d of DESIGNS) {
    assert.match(client, new RegExp(`"${d.id}": \\{ mount2D: [\\w.]+, mount3D: [\\w.]+ \\}`), d.id);
    assert.equal(typeof FASAD[d.id], "function", d.id);
  }
});
