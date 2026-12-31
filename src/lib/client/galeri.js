import { muat, simpan } from "./simpan.js";

const $ = (id) => document.getElementById(id);
const cards = [...document.querySelectorAll("#grid .card")];

const PILIHAN = { rumah: "f-rumah", lantai: "f-lantai", lot: "f-lot", style: "f-style" };
const FILTER = { q: "f-q", ...PILIHAN };
const awal = muat("filter-galeri", { q: "", rumah: "semua", lantai: "semua", lot: "semua", style: "semua" });
for (const [k, id] of Object.entries(FILTER)) $(id).value = awal[k];

function update() {
  simpan("filter-galeri", Object.fromEntries(Object.entries(FILTER).map(([k, id]) => [k, $(id).value])));
  const q = $("f-q").value.toLowerCase();
  let n = 0;
  for (const card of cards) {
    const show = Object.entries(PILIHAN).every(([k, id]) => $(id).value === "semua" || card.dataset[k] === $(id).value) &&
      (!q || card.dataset.search.includes(q));
    card.hidden = !show;
    if (show) n++;
  }
  $("result-note").textContent = n === cards.length ? `Menampilkan semua ${n} desain.` : `Menampilkan ${n} dari ${cards.length} desain.`;
  $("grid").hidden = n === 0;
  $("empty").hidden = n > 0;
}

$("f-q").addEventListener("input", update);
for (const id of Object.values(PILIHAN)) $(id).addEventListener("change", update);
$("reset-filter").addEventListener("click", () => {
  $("f-q").value = "";
  for (const id of Object.values(PILIHAN)) $(id).value = "semua";
  update();
});
update();
