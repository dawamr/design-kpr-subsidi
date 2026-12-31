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

/* Garis dinding dari tepi semua ruangan; tepi yang segaris dan bersambung digabung. */
export function garisDinding(rooms) {
  const garis = new Map();
  const tambah = (datar, di, dari, ke) => {
    const k = (datar ? "h" : "v") + di.toFixed(2);
    if (!garis.has(k)) garis.set(k, { datar, di: +di.toFixed(2), ruas: [] });
    garis.get(k).ruas.push([+dari.toFixed(2), +ke.toFixed(2)]);
  };
  for (const r of rooms) {
    tambah(true, r.y, r.x, r.x + r.w);
    tambah(true, r.y + r.d, r.x, r.x + r.w);
    tambah(false, r.x, r.y, r.y + r.d);
    tambah(false, r.x + r.w, r.y, r.y + r.d);
  }
  return [...garis.values()].flatMap(({ datar, di, ruas }) => {
    const gabung = [];
    for (const [a, b] of ruas.sort((p, q) => p[0] - q[0])) {
      const akhir = gabung.at(-1);
      if (akhir && a <= akhir[1] + E) akhir[1] = Math.max(akhir[1], b);
      else gabung.push([a, b]);
    }
    return gabung.map(([dari, ke]) => ({ datar, di, dari, ke }));
  });
}

/* Pecah satu garis dinding di tepi taman dalam. luar = dinding keliling atau dinding yang menghadap taman. */
export function pecahDinding({ datar, di, dari, ke }, taman, [lebar, dalam]) {
  const keliling = Math.abs(di) < E || Math.abs(di - (datar ? dalam : lebar)) < E;
  const tepi = taman.filter((t) => Math.abs(di - (datar ? t.y : t.x)) < E || Math.abs(di - (datar ? t.y + t.d : t.x + t.w)) < E)
    .map((t) => (datar ? [t.x, t.x + t.w] : [t.y, t.y + t.d]));
  const titik = [...new Set([dari, ke, ...tepi.flat().filter((u) => u > dari + E && u < ke - E)])].sort((a, b) => a - b);
  return titik.slice(1).map((b, i) => {
    const a = titik[i];
    return { datar, di, dari: a, ke: b, luar: keliling || tepi.some(([p, q]) => a >= p - E && b <= q + E) };
  });
}
