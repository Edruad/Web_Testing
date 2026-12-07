// Isi teks halaman landing (masalah, fitur, angka di hero)

export const masalah = [
  { ikon: "📉", judul: "Selisih Stok Fisik dan Sistem", isi: "Jumlah stok fisik di gudang sering tidak sesuai dengan data yang tercatat, akibat pencatatan yang terlambat dan terpisah antara barang masuk dan keluar." },
  { ikon: "🥀", judul: "Barang Rusak Akibat Tidak FIFO", isi: "Barang yang sudah lama tersimpan tidak diprioritaskan untuk dikeluarkan lebih dahulu, sehingga sayuran menjadi layu, busuk, dan tidak layak dikirim." },
];

export const fitur = [
  { ikon: "🔐", judul: "Login Sesuai Peran", isi: "Admin dan Petugas Gudang punya hak akses masing-masing." },
  { ikon: "📥", judul: "Pencatatan Barang Masuk", isi: "Dicatat beserta tanggal masuk untuk setiap batch." },
  { ikon: "📤", judul: "Barang Keluar Otomatis (FIFO)", isi: "Stok berkurang otomatis dari batch yang paling lama masuk." },
  { ikon: "📊", judul: "Status Stok Langsung", isi: "Dashboard menampilkan kondisi stok terkini secara real-time." },
  { ikon: "⚠️", judul: "Peringatan Stok Minimum", isi: "Notifikasi saat stok mendekati batas minimum." },
  { ikon: "📋", judul: "Laporan dan Riwayat", isi: "Rekap stok dan riwayat transaksi untuk evaluasi." },
];

export const statHero = [
  { angka: "5+", label: "Jenis Sayuran" },
  { angka: "FIFO", label: "Keluar Otomatis" },
  { angka: "24/7", label: "Pemantauan Stok" },
];
