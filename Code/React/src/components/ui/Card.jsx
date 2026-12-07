// Kotak putih dasar yang dipakai hampir di semua halaman

export function Card({ className = "", as: Tag = "div", ...props }) {
  return (
    <Tag
      className={`bg-white border border-garis rounded-xl p-[18px] shadow-kartu ${className}`}
      {...props}
    />
  );
}
