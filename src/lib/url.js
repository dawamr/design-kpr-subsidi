import { byId } from "./data/index.js";

export const TABS = ["overview", "2d", "3d"];

export function parseState(search) {
  const q = new URLSearchParams(search);
  const tab = q.get("tab"), ruang = q.get("ruang");
  return {
    tab: TABS.includes(tab) ? tab : "overview",
    ruang: /^\d+$/.test(ruang ?? "") ? Number(ruang) : null,
  };
}

export function designUrl(base, id, { tab, ruang } = {}) {
  const q = new URLSearchParams();
  if (tab && tab !== "overview") q.set("tab", tab);
  if (ruang != null) q.set("ruang", ruang);
  const s = q.toString();
  return base + "desain/" + id + "/" + (s ? "?" + s : "");
}

/* Tautan versi lama (#/desain/<id>/2d?ruang=…) -> URL baru; null bila bukan tautan lama. */
export function legacyUrl(base, hash) {
  if (!hash.startsWith("#/")) return null;
  const [path, query = ""] = hash.slice(2).split("?");
  const [page, id, tab] = path.split("/");
  const { ruang } = parseState(query);
  if (page === "desain" && byId(id)) return designUrl(base, id, { tab: TABS.includes(tab) ? tab : "overview", ruang });
  if (page === "aset") return base + "aset/" + (id ? "?id=" + encodeURIComponent(id) : "");
  if (page === "panduan") return base + "panduan/";
  return base;
}
