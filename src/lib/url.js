import { isMode } from "./mode.js";
import { byId } from "./data/index.js";

export const TABS = ["overview", "2d", "3d"];

export function parseState(search) {
  const q = new URLSearchParams(search);
  const mode = q.get("mode"), tab = q.get("tab"), ruang = q.get("ruang");
  return {
    mode: isMode(mode) ? mode : "1",
    tab: TABS.includes(tab) ? tab : "overview",
    ruang: /^\d+$/.test(ruang ?? "") ? Number(ruang) : null,
  };
}

export function designUrl(base, id, { tab, mode, ruang } = {}) {
  const q = new URLSearchParams();
  if (tab && tab !== "overview") q.set("tab", tab);
  if (mode && mode !== "1") q.set("mode", mode);
  if (ruang != null) q.set("ruang", ruang);
  const s = q.toString();
  return base + "desain/" + id + "/" + (s ? "?" + s : "");
}

/* Tautan versi lama (#/desain/<id>/2d?mode=…) -> URL baru; null bila bukan tautan lama. */
export function legacyUrl(base, hash) {
  if (!hash.startsWith("#/")) return null;
  const [path, query = ""] = hash.slice(2).split("?");
  const [page, id, tab] = path.split("/");
  const { mode, ruang } = parseState(query);
  const withMode = (url) => (mode === "1" ? url : url + (url.includes("?") ? "&" : "?") + "mode=" + mode);
  if (page === "desain" && byId(id)) return designUrl(base, id, { tab: TABS.includes(tab) ? tab : "overview", mode, ruang });
  if (page === "aset") return withMode(base + "aset/" + (id ? "?id=" + encodeURIComponent(id) : ""));
  if (page === "panduan") return withMode(base + "panduan/");
  return withMode(base);
}
