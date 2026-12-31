export function fmt(n) { return (Math.round(n * 100) / 100).toString().replace(".", ","); }
export function rp(n) { return "Rp" + n + " jt"; }
export function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
export function lotLabel(d) { return "36/" + d.lot[0] * d.lot[1]; }
export function frontOffset(d) { return d.lot[1] === 10 ? 3 : 4; } /* jarak muka bangunan dari jalan */
