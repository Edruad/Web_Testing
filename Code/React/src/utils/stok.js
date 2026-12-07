import { selisihHari, waktuTransaksi } from "./format";

// Hitung stok & cari barang/batch

export function cariBarang(data, barangId) {
  return data.barang.find((b) => b.id === barangId) || null;
}

export function cariNamaBarang(data, barangId) {
  const b = cariBarang(data, barangId);
  return b ? b.nama : "-";
}

// Nama barang tidak boleh kembar (huruf besar/kecil dan spasi ganda dianggap sama).
// idDiabaikan dipakai saat edit supaya barang itu tidak dibandingkan dengan dirinya sendiri.
const rapikanNama = (nama) => nama.trim().replace(/\s+/g, " ").toLowerCase();

export function namaBarangSudahAda(data, nama, idDiabaikan) {
  const baru = rapikanNama(nama);
  return data.barang.some((b) => b.id !== idDiabaikan && rapikanNama(b.nama) === baru);
}

// Stok = total "sisa" dari semua batch masuk barang tersebut
export function hitungStok(data, barangId) {
  return data.batchMasuk
    .filter((b) => b.barangId === barangId)
    .reduce((total, b) => total + b.sisa, 0);
}

// Batch yang masih ada sisanya dan sudah >= ambangHari di gudang (paling lama di atas)
export function cariBatchLama(data, ambangHari) {
  return data.batchMasuk
    .filter((b) => b.sisa > 0 && selisihHari(b.tanggal) >= ambangHari)
    .sort((a, b) => waktuTransaksi(a).localeCompare(waktuTransaksi(b)));
}
