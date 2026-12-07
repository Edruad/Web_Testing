import { Link } from "react-router-dom";
import { IlustrasiKebun, IlustrasiKeranjang } from "../components/Ilustrasi";
import { btnClass, Card, grid2, grid3 } from "../components/ui";
import { fitur, masalah, statHero } from "../data/landing";


// Kartu landing: naik sedikit saat di-hover
function KartuLanding({ className = "", children }) {
  return (
    <Card
      className={`transition hover:-translate-y-[3px] hover:shadow-kartu-hover hover:border-hijau ${className}`}
    >
      {children}
    </Card>
  );
}

const teksKartu = "mb-2 last:mb-0 text-[17px] leading-[1.55] text-teks-lemah";
const judulKartu = "mb-2 font-bold text-hijau-tua text-lg";

function JudulBagian({ children }) {
  return (
    <h3 className="font-bold text-[16.5px] mb-2.5 text-hijau-tua uppercase tracking-[0.03em]">
      {children}
    </h3>
  );
}

const bagian = "py-11 border-t border-sage first:border-t-0";

export default function Landing() {
  return (
    <>
      <header className="bg-hijau-tua text-white px-[25px] py-4 flex justify-between items-center sticky top-0 z-10 shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="flex items-center gap-3">
          <span className="text-[31.5px] leading-none">🥬</span>
          <div>
            <h1 className="m-0 text-[22.5px] font-bold">Horti Jaya Lestari</h1>
            <p className="mt-0.5 text-[14.5px] opacity-75">Kontrol Stok Gudang Sayuran</p>
          </div>
        </div>
        <Link to="/login" className={`${btnClass()} !mt-0`}>Masuk</Link>
      </header>

      <section className="px-5 pt-16 pb-[54px] text-white bg-[linear-gradient(160deg,#2f4f3a_0%,#3e6b4d_55%,#c2742e_160%)]">
        <div className="max-w-[1020px] mx-auto flex items-center justify-between gap-10 text-left max-[860px]:flex-col max-[860px]:text-center">
          <div className="flex-[1_1_420px] text-left max-[860px]:text-center">
            <span className="inline-block bg-white/15 border border-white/35 rounded-[20px] px-4 py-1.5 text-[15.5px] font-bold mb-5">
              🌱 Sistem Inventory Control
            </span>
            <h2 className="text-4xl max-sm:text-[25.5px] leading-[1.3] mb-4 font-bold">
              Stok Sayuran Selalu Akurat,<br />Barang Selalu Segar
            </h2>
            <p className="max-w-[560px] mb-7 max-[860px]:mx-auto leading-[1.65] opacity-90 text-lg">
              Mencatat keluar masuk barang secara langsung, menjaga kesesuaian stok fisik dengan data sistem, serta memastikan barang yang lebih lama tersimpan diprioritaskan keluar lebih dahulu.
            </p>
            <Link to="/login" className={btnClass("oranye", true)}>
              Masuk ke Sistem &rarr;
            </Link>

            <div className="flex justify-start max-[860px]:justify-center gap-11 max-sm:gap-[26px] mt-[42px] pt-8 border-t border-white/20 flex-wrap">
              {statHero.map((s) => (
                <div key={s.label} className="min-w-[90px]">
                  <div className="text-[26px] font-bold">{s.angka}</div>
                  <div className="text-[14.5px] opacity-85 mt-[3px]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-[0_0_300px] max-w-[300px] max-[860px]:flex-none max-[860px]:max-w-[220px]">
            <IlustrasiKeranjang className="w-full h-auto drop-shadow-[0_14px_20px_rgba(0,0,0,0.2)]" />
          </div>
        </div>
      </section>

      <main className="max-w-[1020px] mx-auto px-[25px] max-sm:px-4">
        <section className={bagian}>
          <JudulBagian>Tentang PT Horti Jaya Lestari</JudulBagian>
          <KartuLanding className="flex items-start gap-[18px]">
            <IlustrasiKebun className="size-[100px] shrink-0" role="img" aria-label="Ilustrasi perkebunan sayur" />
            <p className={teksKartu}>
              PT Horti Jaya Lestari merupakan perusahaan yang bergerak di bidang budidaya dan distribusi sayuran dataran tinggi yang berasal dari kawasan Berastagi, Sumatera Utara. Perusahaan ini menjalankan seluruh rangkaian proses secara terintegrasi, mulai dari penanaman benih, panen, pengangkutan, pemrosesan, pengemasan, hingga pengiriman kepada pelanggan, termasuk gerai supermarket besar.
            </p>
          </KartuLanding>
        </section>

        <section className={bagian}>
          <JudulBagian>Masalah yang Diselesaikan</JudulBagian>
          <div className={grid2}>
            {masalah.map((m) => (
              <KartuLanding key={m.judul} className="border-t-[3px] border-t-merah">
                <span className="block text-[31.5px] mb-2.5">{m.ikon}</span>
                <p className={judulKartu}>{m.judul}</p>
                <p className={teksKartu}>{m.isi}</p>
              </KartuLanding>
            ))}
          </div>
        </section>

        <section className={bagian}>
          <JudulBagian>Fitur Utama Sistem</JudulBagian>
          <div className={grid3}>
            {fitur.map((f) => (
              <KartuLanding key={f.judul} className="text-center border-t-[3px] border-t-hijau">
                <span className="block text-[34px] mb-3">{f.ikon}</span>
                <p className={judulKartu}>{f.judul}</p>
                <p className={teksKartu}>{f.isi}</p>
              </KartuLanding>
            ))}
          </div>
        </section>
      </main>

      <footer className="text-center text-[14.5px] text-teks-lemah px-[15px] pt-[26px] pb-9 border-t border-sage">
        <p>PT Horti Jaya Lestari &middot; Sistem Kontrol Stok Gudang</p>
      </footer>
    </>
  );
}
