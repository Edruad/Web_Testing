// Validasi angka: harus bilangan bulat, tidak negatif

// Semua angka (stok, jumlah) harus bilangan bulat, tanpa desimal
export function adaDesimal(nilai) {
  const n = parseFloat(nilai);
  return !isNaN(n) && Math.floor(n) !== n;
}

// Pesan kesalahan kalau kolom angka kosong / negatif / desimal, atau "" kalau sudah benar
export function cekAngka(nilaiTeks, namaKolom) {
  const teks = String(nilaiTeks);
  if (teks.trim() === "" || isNaN(parseFloat(teks))) return namaKolom + " wajib diisi";
  if (parseFloat(teks) < 0) return namaKolom + " tidak boleh negatif";
  if (adaDesimal(teks)) return namaKolom + " harus bilangan bulat (tanpa desimal)";
  return "";
}
