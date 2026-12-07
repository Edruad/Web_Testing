// Fungsi bantuan: id, tanggal, jam (waktu lokal)

export function buatId() {
  return "id" + Math.random().toString(36).substring(2, 9);
}

// Tanggal & jam memakai waktu lokal komputer (bukan UTC)
const dua = (n) => (n < 10 ? "0" : "") + n;

export function tanggalHariIni() {
  const d = new Date();
  return d.getFullYear() + "-" + dua(d.getMonth() + 1) + "-" + dua(d.getDate());
}

export function jamSekarang() {
  const d = new Date();
  return dua(d.getHours()) + ":" + dua(d.getMinutes());
}

// Waktu lengkap sebuah transaksi, dipakai untuk mengurutkan (data lama tanpa jam dianggap 00:00)
export function waktuTransaksi(x) {
  return x.tanggal + " " + (x.jam || "00:00");
}

export function selisihHari(tanggalLama) {
  const satuHari = 24 * 60 * 60 * 1000;
  return Math.floor((new Date(tanggalHariIni()) - new Date(tanggalLama)) / satuHari);
}
