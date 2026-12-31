export function fmt(n) { return (Math.round(n * 100) / 100).toString().replace(".", ","); }
export function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
