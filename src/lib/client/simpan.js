/* State halaman (filter, pilihan katalog) yang bertahan saat pindah halaman, per tab browser. */
export function muat(kunci, bawaan, storage) {
  try {
    return { ...bawaan, ...JSON.parse((storage ?? sessionStorage).getItem(kunci)) };
  } catch {
    return { ...bawaan };
  }
}
export function simpan(kunci, nilai, storage) {
  try {
    (storage ?? sessionStorage).setItem(kunci, JSON.stringify(nilai));
  } catch {
    /* storage penuh atau ditolak: state tidak diingat */
  }
}
