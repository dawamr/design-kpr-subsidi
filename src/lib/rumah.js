/* Helper yang berlaku untuk desain lama (rooms) maupun desain eksklusif (lantai[].rooms). */
export const ruangan = (d) => d.lantai?.flatMap((l) => l.rooms) ?? d.rooms;
export const jumlahRumah = (d) => d.rumah ?? 1;
export const jumlahLantai = (d) => d.lantai?.length ?? 1;
export const luasBangunan = (d) => Math.round(ruangan(d).reduce((n, r) => n + r.w * r.d, 0));
export const tipe = (d) => luasBangunan(d) + "/" + d.lot[0] * d.lot[1];
export function roomCount(d, type) { return ruangan(d).filter((r) => r.type === type).length; }
export function bedCount(d) { return roomCount(d, "bed1") + roomCount(d, "bed2"); }
