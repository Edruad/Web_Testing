import { NumberInput } from "./Form";

// Tabel + baris + sel + input untuk mode edit

export function Tabel({ kolom, children, className = "" }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full min-w-[520px] border-collapse text-base">
        <thead>
          <tr className="bg-hijau-tua">
            {kolom.map((k, i) => (
              <th
                key={i}
                className="text-white text-left px-2.5 py-[11px] text-sm font-bold uppercase tracking-[0.03em] first:pl-3.5"
              >
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Tr({ children }) {
  return <tr className="even:bg-sage-muda hover:bg-oranye-muda">{children}</tr>;
}

export function Td({ children }) {
  return (
    <td className="text-left px-2.5 py-2.5 border-b border-sage-muda align-middle first:pl-3.5">
      {children}
    </td>
  );
}

// Input di dalam sel tabel (mode edit)
const tabelInputClass =
  "w-full px-[9px] py-2 border-[1.5px] border-hijau rounded-md text-[15.5px] bg-white";
export function TabelInput({ angka, ...props }) {
  return angka ? (
    <NumberInput className={`${tabelInputClass} min-w-[72px]`} {...props} />
  ) : (
    <input type="text" className={`${tabelInputClass} min-w-[120px]`} {...props} />
  );
}
