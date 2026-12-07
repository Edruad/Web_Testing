import { Navigate, Route, Routes } from "react-router-dom";
import Halaman from "./components/Halaman";
import Akun from "./pages/Akun";
import BarangKeluar from "./pages/BarangKeluar";
import BarangMasuk from "./pages/BarangMasuk";
import Dashboard from "./pages/Dashboard";
import DataBarang from "./pages/DataBarang";
import Landing from "./pages/Landing";
import Laporan from "./pages/Laporan";
import Login from "./pages/Login";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Halaman kode="dashboard"><Dashboard /></Halaman>} />
      <Route path="/barang-masuk" element={<Halaman kode="masuk"><BarangMasuk /></Halaman>} />
      <Route path="/barang-keluar" element={<Halaman kode="keluar"><BarangKeluar /></Halaman>} />
      <Route path="/data-barang" element={<Halaman kode="barang"><DataBarang /></Halaman>} />
      <Route path="/laporan" element={<Halaman kode="laporan"><Laporan /></Halaman>} />
      <Route path="/akun" element={<Halaman kode="akun"><Akun /></Halaman>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
