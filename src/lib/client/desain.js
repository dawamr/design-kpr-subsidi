import { byId } from "../data/index.js";
import { fmt } from "../format.js";
import { ruangan, luasBangunan, tipe } from "../rumah.js";
import { parseState } from "../url.js";
import { toast } from "./toast.js";
import { mount2D } from "./denah-2d.js";
import { mount3D } from "./model-3d.js";
import { KHUSUS } from "../../designs/client.js";

const root = document.getElementById("desain");
const d = byId(root.dataset.id);
const panels = [...root.querySelectorAll("[data-panel]")];
const khusus = KHUSUS[d.id];
const mounts = { "2d": khusus?.mount2D ?? mount2D, "3d": khusus?.mount3D ?? mount3D };
let cleanup = null;

function show() {
  const { tab, ruang } = parseState(location.search);
  if (cleanup) { cleanup(); cleanup = null; }
  for (const p of panels) p.hidden = p.dataset.panel !== tab;
  for (const a of root.querySelectorAll(".tabs [data-tab]")) {
    const active = a.dataset.tab === tab;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  const panel = panels.find((p) => p.dataset.panel === tab);
  if (mounts[tab]) cleanup = mounts[tab](panel, d, { ruang });
}

function go(url) {
  history.pushState(null, "", url);
  window.scrollTo({ top: 0, behavior: "instant" });
  show();
}

root.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const room = e.target.closest("[data-room]");
  if (room) {
    const u = new URL(location.href);
    u.searchParams.set("tab", "2d");
    u.searchParams.set("ruang", room.dataset.room);
    go(u);
    return;
  }
  const a = e.target.closest("a[data-tab-link]");
  if (a) { e.preventDefault(); go(a.href); }
});

document.getElementById("copy-summary").addEventListener("click", () => {
  const rooms = ruangan(d).map((r) => `- ${r.name}: ${fmt(r.w)}×${fmt(r.d)} m (${fmt(r.w * r.d)} m²)`).join("\n");
  const text = `${d.name} (${d.style}) — tipe ${tipe(d)}, lahan ${d.lot[0]}×${d.lot[1]} m, bangunan ${luasBangunan(d)} m²\nRuangan:\n${rooms}` +
    "\nCatatan: referensi inspirasi, bukan gambar kerja konstruksi.";
  if (!navigator.clipboard?.writeText) return toast("Clipboard tidak tersedia di browser ini.");
  navigator.clipboard.writeText(text).then(
    () => toast("Ringkasan tersalin — siap ditempel ke chat/catatan."),
    () => toast("Gagal menyalin otomatis di browser ini."));
});

window.addEventListener("popstate", show);
show();
