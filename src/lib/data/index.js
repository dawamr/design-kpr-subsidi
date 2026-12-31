import arunaMinimalis from "./aruna-minimalis.js";
import kalaJapandi from "./kala-japandi.js";
import senjaTropis from "./senja-tropis.js";
import batuIndustrial from "./batu-industrial.js";
import lumiSkandinavia from "./lumi-skandinavia.js";
import larasKlasik from "./laras-klasik.js";
import teduhLebar from "../../designs/teduh-lebar/data.js";

export const DESIGNS = [arunaMinimalis, kalaJapandi, senjaTropis, batuIndustrial, lumiSkandinavia, larasKlasik, teduhLebar];
export const byId = (id) => DESIGNS.find((d) => d.id === id) ?? null;
