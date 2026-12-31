/* Fasad khusus per desain eksklusif; desain lain memakai facadeSVG umum. */
import { fasad as teduhLebar } from "./teduh-lebar/fasad.js";
import { fasad as terasLangit } from "./teras-langit/fasad.js";

import { fasad as arunaMinimalis } from "./aruna-minimalis/fasad.js";

import { fasad as kalaJapandi } from "./kala-japandi/fasad.js";

export const FASAD = { "kala-japandi": kalaJapandi, "aruna-minimalis": arunaMinimalis, "teduh-lebar": teduhLebar, "teras-langit": terasLangit };
