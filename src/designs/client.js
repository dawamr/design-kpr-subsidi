/* Penggambar 2D dan 3D khusus per desain eksklusif. */
import * as teduhDenah from "../lib/studio/denah-satu.js";
import * as teduhModel from "./teduh-lebar/model.js";
import * as terasDenah from "./teras-langit/denah.js";
import * as terasModel from "./teras-langit/model.js";

export const KHUSUS = {
  "teduh-lebar": { mount2D: teduhDenah.mount2D, mount3D: teduhModel.mount3D },
  "teras-langit": { mount2D: terasDenah.mount2D, mount3D: terasModel.mount3D },
};
