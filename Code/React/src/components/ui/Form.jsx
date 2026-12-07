import { useState } from "react";

// Komponen form: label, input, select, password, pesan error

export function Label({ children, ...props }) {
  return (
    <label
      className="block text-[15.5px] font-bold mb-[5px] mt-3.5 first-of-type:mt-0 text-hijau-tua"
      {...props}
    >
      {children}
    </label>
  );
}

const inputClass =
  "w-full px-3 py-2.5 border-[1.5px] border-garis rounded-[7px] text-[16.5px] bg-krem " +
  "transition-colors focus:outline-none focus:border-hijau focus:bg-white";

export function Input(props) {
  return <input className={inputClass} {...props} />;
}

// Input angka: hanya bilangan bulat (blokir . , e + -)
export function NumberInput({ onKeyDown, ...props }) {
  return (
    <input
      type="number"
      step="1"
      className={inputClass}
      onKeyDown={(e) => {
        if ([".", ",", "e", "E", "+", "-"].includes(e.key)) e.preventDefault();
        onKeyDown?.(e);
      }}
      {...props}
    />
  );
}

export function Select(props) {
  return <select className={inputClass} {...props} />;
}

// Input password dengan tombol Lihat / Sembunyikan
export function PasswordInput({ id, value, onChange, onKeyDown }) {
  const [tampil, setTampil] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={tampil ? "text" : "password"}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        className={`${inputClass} pr-28`}
      />
      <button
        type="button"
        onClick={() => setTampil(!tampil)}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-24 px-2.5 py-1.5 bg-sage-muda border border-garis rounded-md text-[13.5px] font-bold text-center cursor-pointer text-hijau-tua hover:bg-sage"
      >
        {tampil ? "Sembunyikan" : "Lihat"}
      </button>
    </div>
  );
}

export function FormHelper({ children }) {
  return <p className="text-[14.5px] text-teks-lemah mt-1">{children}</p>;
}

export function ErrorText({ children }) {
  if (!children) return null;
  return (
    <p className="text-merah bg-merah-muda rounded-[7px] px-3 py-[9px] text-[15.5px] mt-3">
      {children}
    </p>
  );
}
