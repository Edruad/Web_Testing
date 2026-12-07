// Daftar menu navigasi. `kode` dipakai untuk cek hak akses per peran

export const menu = [
  { to: "/dashboard", kode: "dashboard", label: "📊 Dashboard" },
  { to: "/barang-masuk", kode: "masuk", label: "📥 Barang Masuk" },
  { to: "/barang-keluar", kode: "keluar", label: "📤 Barang Keluar" },
  { to: "/data-barang", kode: "barang", label: "🥕 Data Barang" },
  { to: "/laporan", kode: "laporan", label: "📋 Laporan" },
  { to: "/akun", kode: "akun", label: "👤 Akun" },
];
