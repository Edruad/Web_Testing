import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Card, Btn, ErrorText, Input, Label, PasswordInput } from "../components/ui";
import { useApp } from "../context/AppContext";

export default function Login() {
  const { session, login } = useApp();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Sudah login -> langsung ke dashboard
  if (session) return <Navigate to="/dashboard" replace />;

  const prosesLogin = () => {
    if (login(username.trim(), password)) {
      navigate("/dashboard");
    } else {
      setError("Username atau password salah");
    }
  };

  const enterLogin = (e) => {
    if (e.key === "Enter") prosesLogin();
  };

  return (
    <div className="bg-login relative min-h-screen flex items-center justify-center p-5 max-sm:flex-col max-sm:justify-start max-sm:pt-24">
      <Link
        to="/"
        className="absolute top-[22px] left-6 max-sm:top-4 max-sm:left-4 inline-flex items-center gap-1.5 text-white no-underline text-[17px] max-sm:text-base font-bold px-3.5 py-2 max-sm:px-3 max-sm:py-[7px] rounded-lg bg-white/10 border border-white/30 transition-colors hover:bg-white/20"
      >
        &larr; Kembali ke beranda
      </Link>

      <div className="w-full max-w-[370px]">
        <span className="block text-center text-[50px] mb-2">🥬</span>
        <h2 className="text-center text-white text-[24.5px] font-bold">Horti Jaya Lestari</h2>
        <p className="text-center text-[15.5px] text-white opacity-85 mt-1 mb-6">Sistem Kontrol Stok Gudang</p>

        <Card className="rounded-2xl shadow-[0_14px_34px_rgba(0,0,0,0.2)] border-0">
          {error && <ErrorText>{error}</ErrorText>}
          <Label htmlFor="inputUser">Username</Label>
          <Input
            id="inputUser"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={enterLogin}
          />
          <Label htmlFor="inputPass">Password</Label>
          <PasswordInput
            id="inputPass"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={enterLogin}
          />
          <Btn type="button" className="w-full" onClick={prosesLogin}>
            Masuk
          </Btn>
          <p className="text-sm text-teks-lemah mt-[18px] text-center leading-[1.6] pt-3.5 border-t border-dashed border-garis">
            Demo akun:<br />Admin: admin / admin123<br />Petugas Gudang: gudang / gudang123
          </p>
        </Card>
      </div>
    </div>
  );
}
