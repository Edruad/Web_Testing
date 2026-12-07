import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { bolehAkses } from "../utils";
import Layout from "./Layout";
import { Badge } from "./ui";

// Pembungkus halaman setelah login: cek sudah login + cek hak akses per peran
export default function Halaman({ kode, children }) {
  const { session } = useApp();

  if (!session) return <Navigate to="/login" replace />;

  return (
    <Layout>
      {bolehAkses(session, kode) ? (
        children
      ) : (
        <div className="bg-white border border-garis rounded-xl p-9 text-center">
          <p>
            <span className="inline-block">
              <Badge warna="danger">Akses Ditolak</Badge>
            </span>
          </p>
          <p className="mt-3 text-teks-lemah">Halaman ini hanya dapat diakses oleh Admin.</p>
        </div>
      )}
    </Layout>
  );
}
