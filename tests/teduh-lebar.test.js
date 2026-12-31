import test from "node:test";
import assert from "node:assert/strict";
import { byId } from "../src/lib/data/index.js";
import { tipe, bedCount, roomCount, jumlahRumah, jumlahLantai } from "../src/lib/rumah.js";

test("Teduh Lebar: 2 rumah jadi satu, 1 lantai, 3 kamar tidur, 2 kamar mandi", () => {
  const d = byId("teduh-lebar");
  assert.equal(tipe(d), "72/120");
  assert.equal(jumlahRumah(d), 2);
  assert.equal(jumlahLantai(d), 1);
  assert.equal(bedCount(d), 3);
  assert.equal(roomCount(d, "bath"), 2);
});
