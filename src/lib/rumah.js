export function roomCount(d, type) { return d.rooms.filter((r) => r.type === type).length; }
export function bedCount(d) { return roomCount(d, "bed1") + roomCount(d, "bed2"); }
