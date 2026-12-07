// Label kecil berwarna (Aman, Menipis, Masuk, Keluar)

const warnaBadge = {
  oranye: "bg-oranye",
  danger: "bg-merah",
  ok: "bg-hijau-muda",
  info: "bg-biru",
};

export function Badge({ warna = "oranye", children }) {
  return (
    <span
      className={`inline-block whitespace-nowrap text-white text-[13.5px] font-bold px-2.5 py-[3px] rounded-[10px] ${warnaBadge[warna]}`}
    >
      {children}
    </span>
  );
}
