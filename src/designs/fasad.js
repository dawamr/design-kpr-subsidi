/* Fasad khusus per desain eksklusif; desain lain memakai facadeSVG umum. */
import { fasad as teduhLebar } from "./teduh-lebar/fasad.js";
import { fasad as terasLangit } from "./teras-langit/fasad.js";

import { fasad as arunaMinimalis } from "./aruna-minimalis/fasad.js";

export const FASAD = { "aruna-minimalis": arunaMinimalis, "teduh-lebar": teduhLebar, "teras-langit": terasLangit };
