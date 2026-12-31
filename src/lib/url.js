import { isMode } from "./mode.js";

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
