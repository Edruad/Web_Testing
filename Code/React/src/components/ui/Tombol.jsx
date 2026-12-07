// Tombol besar (Simpan, Masuk) dan tombol kecil di tabel (Edit, Hapus)

const warnaBtn = {
  hijau: "bg-hijau-tua hover:bg-hijau",
  oranye: "bg-oranye hover:bg-oranye-tua",
};

// Dipakai untuk <button> maupun <Link> supaya tampilannya sama
export function btnClass(warna = "hijau", besar = false) {
  return (
    "mt-4 inline-block text-white border-0 rounded-lg cursor-pointer font-bold no-underline " +
    "transition hover:-translate-y-px " +
    (besar ? "px-7 py-3.5 text-[17.5px] " : "px-[22px] py-[11px] text-[16.5px] ") +
    warnaBtn[warna]
  );
}

export function Btn({ warna, besar, className = "", ...props }) {
  return <button className={`${btnClass(warna, besar)} ${className}`} {...props} />;
}

const warnaAksi = {
  edit: "bg-sage text-hijau-tua hover:bg-hijau-muda hover:text-white",
  simpan: "bg-hijau-tua text-white hover:bg-hijau",
  hapus: "bg-merah-muda text-merah hover:bg-merah hover:text-white",
  batal: "bg-krem text-teks-lemah border border-garis hover:bg-garis",
};

// Tombol kecil di dalam tabel (Edit / Simpan / Hapus / Batal)
export function AksiBtn({ jenis, ...props }) {
  return (
    <button
      type="button"
      className={`inline-block cursor-pointer text-[14.5px] font-bold px-3 py-[7px] rounded-md my-0.5 mr-1 transition hover:-translate-y-px ${warnaAksi[jenis]}`}
      {...props}
    />
  );
}
