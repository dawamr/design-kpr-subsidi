/* Fasad tiap desain, menurut id. */
import { fasad as arunaMinimalis } from "./aruna-minimalis/fasad.js";
import { fasad as kalaJapandi } from "./kala-japandi/fasad.js";
import { fasad as senjaTropis } from "./senja-tropis/fasad.js";
import { fasad as batuIndustrial } from "./batu-industrial/fasad.js";
import { fasad as lumiSkandinavia } from "./lumi-skandinavia/fasad.js";
import { fasad as larasKlasik } from "./laras-klasik/fasad.js";
import { fasad as teduhLebar } from "./teduh-lebar/fasad.js";
import { fasad as terasLangit } from "./teras-langit/fasad.js";

export const FASAD = {
  "aruna-minimalis": arunaMinimalis,
  "kala-japandi": kalaJapandi,
  "senja-tropis": senjaTropis,
  "batu-industrial": batuIndustrial,
  "lumi-skandinavia": lumiSkandinavia,
  "laras-klasik": larasKlasik,
  "teduh-lebar": teduhLebar,
  "teras-langit": terasLangit,
};
