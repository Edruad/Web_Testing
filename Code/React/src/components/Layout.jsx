import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { menu } from "../data/menu";
import { bolehAkses, labelPeran } from "../utils";


// Header + menu navigasi + isi halaman (untuk semua halaman setelah login)
export default function Layout({ children }) {
  const { session, logout } = useApp();
  const navigate = useNavigate();
  const lokasi = useLocation();
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  // Tutup menu hamburger setiap pindah halaman
  useEffect(() => setMenuTerbuka(false), [lokasi.pathname]);

  const keluar = () => {
    logout();
    navigate("/login");
  };

  const kelasLink = ({ isActive }) =>
    "inline-flex items-center gap-1.5 px-4 py-3 text-base font-medium no-underline whitespace-nowrap " +
    "text-teks border-b-[3px] transition-colors hover:bg-hijau/10 " +
    "max-md:w-full max-md:border-b max-md:border-l-[3px] max-md:py-[13px] " +
    (isActive
      ? "border-b-oranye font-bold text-hijau-tua max-md:border-b-garis max-md:border-l-oranye max-md:bg-white"
      : "border-b-transparent max-md:border-b-garis max-md:border-l-transparent");

  return (
    <>
      <header className="bg-hijau-tua text-white px-[22px] max-sm:px-[15px] py-3 flex justify-between items-center sticky top-0 z-20 shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="flex items-center gap-2.5">
          <span className="text-[29px] leading-none">🥬</span>
          <div>
            <h1 className="m-0 text-xl tracking-[0.01em] font-bold">Horti Jaya Lestari</h1>
            <p className="mt-0.5 text-[13.5px] opacity-75">Kontrol Stok Gudang Sayuran</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[15.5px] font-bold">{session.nama}</div>
            <div className="inline-block bg-oranye text-white text-xs font-bold px-[9px] py-0.5 rounded-[10px] mt-[3px] tracking-[0.02em]">
              {labelPeran(session.peran)}
            </div>
          </div>
          <button
            type="button"
            aria-label="Buka menu"
            onClick={() => setMenuTerbuka(!menuTerbuka)}
            className="hidden max-md:flex flex-col justify-center gap-[5px] size-8 bg-white/10 border-0 rounded-md cursor-pointer p-0"
          >
            <span className="block h-0.5 w-[18px] mx-auto bg-white rounded-sm" />
            <span className="block h-0.5 w-[18px] mx-auto bg-white rounded-sm" />
            <span className="block h-0.5 w-[18px] mx-auto bg-white rounded-sm" />
          </button>
        </div>
      </header>

      <nav
        className={
          "bg-sage items-center overflow-x-auto px-[15px] sticky top-[81px] z-[15] border-b border-garis " +
          "max-md:top-0 max-md:flex-col max-md:items-stretch max-md:shadow-[0_6px_12px_rgba(0,0,0,0.08)] " +
          (menuTerbuka ? "flex" : "flex max-md:hidden")
        }
      >
        {menu
          .filter((m) => bolehAkses(session, m.kode))
          .map((m) => (
            <NavLink key={m.to} to={m.to} className={kelasLink}>
              {m.label}
            </NavLink>
          ))}
        <button
          type="button"
          onClick={keluar}
          className="inline-flex items-center gap-1.5 px-4 py-3 text-base font-bold text-merah whitespace-nowrap cursor-pointer bg-transparent border-0 border-b-[3px] border-b-transparent ml-auto hover:bg-merah-muda max-md:ml-0 max-md:w-full max-md:border-b max-md:border-b-garis max-md:border-l-[3px] max-md:border-l-transparent max-md:py-[13px]"
        >
          🚪 Keluar
        </button>
      </nav>

      <main className="max-w-[1180px] mx-auto px-[22px] pt-6 pb-[50px] max-sm:px-3.5 max-sm:pt-[18px] max-sm:pb-10">
        {children}
      </main>
    </>
  );
}
