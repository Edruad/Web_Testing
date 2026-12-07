// Tampilan saat data kosong dan baris daftar sederhana

export function EmptyState({ ikon, children }) {
  return (
    <div className="text-center px-5 py-10 bg-white border-2 border-dashed border-garis rounded-xl text-teks-lemah">
      <span className="block text-[38px] mb-2.5">{ikon}</span>
      {children}
    </div>
  );
}

export function ListRow({ children }) {
  return (
    <div className="flex justify-between items-center gap-2.5 px-1 py-[11px] border-b border-sage-muda last:border-b-0">
      {children}
    </div>
  );
}
