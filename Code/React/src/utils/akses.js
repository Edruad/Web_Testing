// Hak akses halaman per peran

export const aksesPeran = {
  admin: ["dashboard", "masuk", "keluar", "barang", "laporan", "akun"],
  petugas: ["dashboard", "masuk", "keluar"],
};

export function bolehAkses(session, kodeHalaman) {
  return (aksesPeran[session.peran] || []).includes(kodeHalaman);
}

export function labelPeran(peran) {
  return peran === "admin" ? "Admin" : "Petugas Gudang";
}
