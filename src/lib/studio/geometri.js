const E = 1e-6;

export function tumpang(rooms) {
  const hasil = [];
  rooms.forEach((a, i) => rooms.slice(i + 1).forEach((b) => {
    if (a.x + a.w > b.x + E && b.x + b.w > a.x + E && a.y + a.d > b.y + E && b.y + b.d > a.y + E) hasil.push([a.name, b.name]);
  }));
  return hasil;
}

export function diLuar(rooms, [lebar, dalam]) {
  return rooms.filter((r) => r.x < -E || r.y < -E || r.x + r.w > lebar + E || r.y + r.d > dalam + E).map((r) => r.name);
}

/* Potongan dinding (u = sepanjang dinding, v = tinggi) di sekeliling bukaan. pos = titik tengah bukaan. */
export function potongDinding(panjang, tinggi, bukaan = []) {
  const hasil = [];
  let u = 0;
  for (const b of [...bukaan].sort((p, q) => p.pos - q.pos)) {
    const u0 = b.pos - b.lebar / 2, u1 = b.pos + b.lebar / 2, atas = b.bawah + b.tinggi;
    if (u0 > u + E) hasil.push({ u0: u, u1: u0, v0: 0, v1: tinggi });
    if (b.bawah > E) hasil.push({ u0, u1, v0: 0, v1: Math.min(b.bawah, tinggi) });
    if (atas < tinggi - E) hasil.push({ u0, u1, v0: atas, v1: tinggi });
    u = u1;
  }
  if (panjang > u + E) hasil.push({ u0: u, u1: panjang, v0: 0, v1: tinggi });
  return hasil;
}
