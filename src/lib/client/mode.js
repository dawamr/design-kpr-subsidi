import { isMode } from "../mode.js";
import { parseState } from "../url.js";

const BASE = import.meta.env.BASE_URL;

export const getMode = () => document.documentElement.dataset.mode || "1";

/* Tulis ?mode= ke tautan internal agar mode terbawa antarhalaman. */
export function syncModeLinks(root = document) {
  const mode = getMode();
  for (const a of root.querySelectorAll("a[href]")) {
    if (!a.getAttribute("href").startsWith(BASE)) continue;
    const u = new URL(a.href);
    if (mode === "1") u.searchParams.delete("mode");
    else u.searchParams.set("mode", mode);
    a.setAttribute("href", u.pathname + u.search + u.hash);
  }
}

function apply(mode) {
  document.documentElement.dataset.mode = mode;
  for (const b of document.querySelectorAll("[data-mode-opt]"))
    b.setAttribute("aria-pressed", String(b.dataset.modeOpt === mode));
  syncModeLinks();
  document.dispatchEvent(new CustomEvent("modechange", { detail: { mode } }));
}

export function setMode(mode) {
  if (!isMode(mode) || mode === getMode()) return;
  const u = new URL(location.href);
  if (mode === "1") u.searchParams.delete("mode");
  else u.searchParams.set("mode", mode);
  history.replaceState(history.state, "", u);
  apply(mode);
}

export function initMode() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-mode-opt]");
    if (b) setMode(b.dataset.modeOpt);
  });
  apply(parseState(location.search).mode);
}
