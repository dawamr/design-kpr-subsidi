/* Tangga U dalam kotak w x d: naik ke belakang di lajur kiri, bordes di belakang,
   lalu kembali ke depan di lajur kanan. z = tinggi permukaan pijakan. */
export function anakTangga({ x, y, w, d, tinggi, jumlah }) {
  const n = Math.floor((jumlah - 1) / 2), lajur = w / 2 - 0.05, bordes = Math.min(0.85, d / 3);
  const injak = (d - bordes) / Math.max(n, jumlah - 1 - n);
  const z = (i) => +((tinggi * (i + 1)) / jumlah).toFixed(4);
  const hasil = [];
  for (let i = 0; i < n; i++) hasil.push({ x, y: y + d - bordes - (n - i) * injak, w: lajur, d: injak, z: z(i) });
  hasil.push({ x, y: y + d - bordes, w, d: bordes, z: z(n) });
  for (let i = n + 1; i < jumlah; i++)
    hasil.push({ x: x + w - lajur, y: y + d - bordes - (i - n) * injak, w: lajur, d: injak, z: z(i) });
  return hasil;
}
