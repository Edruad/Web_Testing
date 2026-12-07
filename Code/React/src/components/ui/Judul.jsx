// Judul halaman dan judul bagian di dalam kartu

export function PageTitle({ children }) {
  return (
    <h2 className="mt-0 mb-[18px] text-hijau-tua text-[26px] pb-3 border-b border-garis font-bold">
      {children}
    </h2>
  );
}

export function SectionTitle({ as: Tag = "p", className = "", children }) {
  return (
    <Tag className={`font-bold text-[16.5px] mb-2.5 text-hijau-tua uppercase tracking-[0.03em] ${className}`}>
      {children}
    </Tag>
  );
}
