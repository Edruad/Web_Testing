// Aksi yang MENGUBAH data (dipanggil lewat ubahData di AppContext)
import { buatId, jamSekarang, tanggalHariIni, waktuTransaksi } from "./format";
import { cariBarang, hitungStok } from "./stok";


// Mengurangi stok barang dengan aturan FIFO (batch paling lama dipakai dulu)
export function kurangiStokFIFO(data, barangId, jumlah) {
  const batchBarangIni = data.batchMasuk
    .filter((b) => b.barangId === barangId && b.sisa > 0)
    .sort((a, b) => waktuTransaksi(a).localeCompare(waktuTransaksi(b)));

  let sisaKeluar = jumlah;
  for (const batch of batchBarangIni) {
    if (sisaKeluar <= 0) break;
    const ambil = Math.min(batch.sisa, sisaKeluar);
    batch.sisa -= ambil;
    sisaKeluar -= ambil;
  }
}

// Mengubah nama, kategori, satuan, stok, dan stok minimum.
// Stok naik -> jadi batch baru "Penyesuaian Manual".
// Stok turun -> dikurangi FIFO dan dicatat di riwayat keluar.
export function aturStokBarang(data, barangId, { nama, kategori, satuan, stokBaru, stokMinimum }, session) {
  const b = cariBarang(data, barangId);
  b.nama = nama;
  b.kategori = kategori;
  b.satuan = satuan;
  b.stokMinimum = stokMinimum;

  const selisih = stokBaru - hitungStok(data, barangId);

  if (selisih > 0) {
    data.batchMasuk.push({
      id: buatId(), barangId, tanggal: tanggalHariIni(), jam: jamSekarang(),
      jumlahAwal: selisih, sisa: selisih,
      pemasok: "Penyesuaian Manual", dicatatOleh: session.nama,
    });
  } else if (selisih < 0) {
    kurangiStokFIFO(data, barangId, Math.abs(selisih));
    data.riwayatKeluar.push({
      id: buatId(), barangId, jumlah: Math.abs(selisih),
      tanggal: tanggalHariIni(), jam: jamSekarang(),
      tujuan: "Penyesuaian Manual", dicatatOleh: session.nama,
    });
  }

  delete b.koreksiTotal; // sisa dari versi lama, sudah tidak dipakai
}

export function tambahBarang(data, { nama, kategori, satuan, stokMinimum }) {
  data.barang.push({ id: buatId(), nama, kategori, satuan: satuan || "kg", stokMinimum });
}

export function hapusBarang(data, barangId) {
  data.barang = data.barang.filter((x) => x.id !== barangId);
  data.batchMasuk = data.batchMasuk.filter((x) => x.barangId !== barangId);
}

export function catatBarangMasuk(data, { barangId, jumlah, tanggal }, session) {
  data.batchMasuk.push({
    id: buatId(), barangId, tanggal, jam: jamSekarang(),
    jumlahAwal: jumlah, sisa: jumlah, dicatatOleh: session.nama,
  });
}

export function catatBarangKeluar(data, { barangId, jumlah, tanggal, tujuan }, session) {
  kurangiStokFIFO(data, barangId, jumlah);
  data.riwayatKeluar.push({
    id: buatId(), barangId, jumlah, tanggal, jam: jamSekarang(),
    tujuan: tujuan.trim(), dicatatOleh: session.nama,
  });
}

export function tambahAkun(data, akun) {
  data.users.push(akun);
}

export function hapusAkun(data, username) {
  data.users = data.users.filter((x) => x.username !== username);
}
