/* Penggambar 2D dan 3D khusus per desain eksklusif. */
import * as teduhDenah from "../lib/studio/denah-satu.js";
import * as teduhModel from "./teduh-lebar/model.js";
import * as terasDenah from "./teras-langit/denah.js";
import * as terasModel from "./teras-langit/model.js";

import * as arunaModel from "./aruna-minimalis/model.js";
import * as kalaModel from "./kala-japandi/model.js";
import * as senjaModel from "./senja-tropis/model.js";
import * as batuModel from "./batu-industrial/model.js";
import * as lumiModel from "./lumi-skandinavia/model.js";
import * as larasModel from "./laras-klasik/model.js";
import { mount2D as denahSatu } from "../lib/studio/denah-satu.js";

export const KHUSUS = {
  "laras-klasik": { mount2D: denahSatu, mount3D: larasModel.mount3D },
  "lumi-skandinavia": { mount2D: denahSatu, mount3D: lumiModel.mount3D },
  "batu-industrial": { mount2D: denahSatu, mount3D: batuModel.mount3D },
  "senja-tropis": { mount2D: denahSatu, mount3D: senjaModel.mount3D },
  "kala-japandi": { mount2D: denahSatu, mount3D: kalaModel.mount3D },
  "aruna-minimalis": { mount2D: denahSatu, mount3D: arunaModel.mount3D },
  "teduh-lebar": { mount2D: teduhDenah.mount2D, mount3D: teduhModel.mount3D },
  "teras-langit": { mount2D: terasDenah.mount2D, mount3D: terasModel.mount3D },
};
