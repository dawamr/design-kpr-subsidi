import { MODES, unitCount } from "../mode.js";
import { getMode } from "./mode.js";
import { muat, simpan } from "./simpan.js";

const $ = (id) => document.getElementById(id);
const cards = [...document.querySelectorAll("#grid .card")];

const FILTER = { q: "f-q", lot: "f-lot", style: "f-style", budget: "f-budget" };
const awal = muat("filter-galeri", { q: "", lot: "semua", style: "semua", budget: "semua" });
for (const [k, id] of Object.entries(FILTER)) $(id).value = awal[k];

function update() {
  simpan("filter-galeri", Object.fromEntries(Object.entries(FILTER).map(([k, id]) => [k, $(id).value])));
  const mode = getMode(), c = unitCount(mode);
  const q = $("f-q").value.toLowerCase(), lot = $("f-lot").value, style = $("f-style").value, budget = $("f-budget").value;
  $("f-budget-suffix").textContent = c === 2 ? " gabungan" : "";
  const o = $("f-budget").options;
  o[1].textContent = `Hemat (di bawah ±Rp${35 * c} jt)`;
  o[2].textContent = `Menengah (±Rp${35 * c}–${60 * c} jt)`;
  o[3].textContent = `Premium (di atas ±Rp${60 * c} jt)`;
  let n = 0;
  for (const card of cards) {
    const show = (lot === "semua" || card.dataset.lot === lot) &&
      (style === "semua" || card.dataset.style === style) &&
      (budget === "semua" || card.getAttribute("data-bucket-" + mode) === budget) &&
      (!q || card.dataset.search.includes(q));
    card.hidden = !show;
    if (show) n++;
  }
  $("result-note").textContent = (n === cards.length ? `Menampilkan semua ${n} desain` : `Menampilkan ${n} dari ${cards.length} desain`) +
    ` · konfigurasi ${MODES[mode].label}.`;
  $("grid").hidden = n === 0;
  $("empty").hidden = n > 0;
}

$("f-q").addEventListener("input", update);
for (const id of ["f-lot", "f-style", "f-budget"]) $(id).addEventListener("change", update);
$("reset-filter").addEventListener("click", () => {
  $("f-q").value = "";
  for (const id of ["f-lot", "f-style", "f-budget"]) $(id).value = "semua";
  update();
});
document.addEventListener("modechange", update);
update();
