import arunaMinimalis from "../../designs/aruna-minimalis/data.js";
import kalaJapandi from "../../designs/kala-japandi/data.js";
import senjaTropis from "../../designs/senja-tropis/data.js";
import batuIndustrial from "../../designs/batu-industrial/data.js";
import lumiSkandinavia from "../../designs/lumi-skandinavia/data.js";
import larasKlasik from "../../designs/laras-klasik/data.js";
import teduhLebar from "../../designs/teduh-lebar/data.js";
import terasLangit from "../../designs/teras-langit/data.js";

export const DESIGNS = [arunaMinimalis, kalaJapandi, senjaTropis, batuIndustrial, lumiSkandinavia, larasKlasik, teduhLebar, terasLangit];
export const byId = (id) => DESIGNS.find((d) => d.id === id) ?? null;
