import test from "node:test";
import assert from "node:assert/strict";
import { muat, simpan } from "../src/lib/client/simpan.js";

const palsu = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; };
const awal = { q: "", lot: "semua" };

test("state yang disimpan dipulihkan", () => {
  const s = palsu();
  simpan("f", { q: "japandi", lot: "36/72" }, s);
  assert.deepEqual(muat("f", awal, s), { q: "japandi", lot: "36/72" });
});
test("tanpa simpanan, isi rusak, atau storage ditolak: pakai bawaan", () => {
  const s = palsu();
  assert.deepEqual(muat("f", awal, s), awal);
  s.setItem("f", "{rusak");
  assert.deepEqual(muat("f", awal, s), awal);
  const tolak = { getItem() { throw new Error("ditolak"); }, setItem() { throw new Error("ditolak"); } };
  assert.deepEqual(muat("f", awal, tolak), awal);
  assert.doesNotThrow(() => simpan("f", awal, tolak));
});
