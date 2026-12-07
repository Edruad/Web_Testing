// Data contoh saat aplikasi pertama kali dibuka (akun demo + 5 jenis sayuran)

export function buatDataAwal() {
  return {
    users: [
      { username: "admin", password: "admin123", nama: "Admin", peran: "admin" },
      { username: "gudang", password: "gudang123", nama: "Petugas Gudang", peran: "petugas" },
    ],
    barang: [
      { id: "b1", nama: "Selada Keriting", kategori: "Daun", satuan: "kg", stokMinimum: 20 },
      { id: "b2", nama: "Brokoli", kategori: "Bunga", satuan: "kg", stokMinimum: 15 },
      { id: "b3", nama: "Kol Bulat", kategori: "Daun", satuan: "kg", stokMinimum: 25 },
      { id: "b4", nama: "Wortel", kategori: "Umbi", satuan: "kg", stokMinimum: 30 },
      { id: "b5", nama: "Tomat", kategori: "Buah", satuan: "kg", stokMinimum: 20 },
    ],
    batchMasuk: [], // { id, barangId, tanggal, jam, jumlahAwal, sisa, pemasok, dicatatOleh }
    riwayatKeluar: [], // { id, barangId, jumlah, tanggal, jam, tujuan, dicatatOleh }
  };
}
