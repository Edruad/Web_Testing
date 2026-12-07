import { useState } from "react";
import {
  AksiBtn, Badge, Btn, Card, ErrorText, grid2, Input, Label, PageTitle, PasswordInput,
  SectionTitle, Select, Tabel, Td, Tr,
} from "../components/ui";
import { useApp } from "../context/AppContext";
import { hapusAkun, tambahAkun } from "../utils";

const formKosong = { nama: "", username: "", password: "", peran: "petugas" };

export default function Akun() {
  const { data, ubahData } = useApp();
  const [form, setForm] = useState(formKosong);
  const [error, setError] = useState("");

  const ubah = (kolom) => (e) => setForm({ ...form, [kolom]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const nama = form.nama.trim();
    const username = form.username.trim();

    if (!nama || !username || !form.password) return setError("Semua kolom wajib diisi");
    if (data.users.some((u) => u.username === username)) return setError("Username sudah digunakan");
    setError("");

    ubahData((d) => tambahAkun(d, { username, password: form.password, nama, peran: form.peran }));
    setForm(formKosong);
  };

  const hapus = (username) => {
    if (!confirm("Hapus akun " + username + "?")) return;
    ubahData((d) => hapusAkun(d, username));
  };

  const jumlahAdmin = data.users.filter((u) => u.peran === "admin").length;

  return (
    <>
      <PageTitle>Manajemen Akun dan Hak Akses</PageTitle>
      <div className={grid2}>
        <Card as="form" onSubmit={submit}>
          <SectionTitle>Tambah Akun</SectionTitle>
          <Label htmlFor="faNama">Nama</Label>
          <Input id="faNama" value={form.nama} onChange={ubah("nama")} />
          <Label htmlFor="faUsername">Username</Label>
          <Input id="faUsername" value={form.username} onChange={ubah("username")} />
          <Label htmlFor="faPassword">Password</Label>
          <PasswordInput id="faPassword" value={form.password} onChange={ubah("password")} />
          <Label htmlFor="faPeran">Peran</Label>
          <Select id="faPeran" value={form.peran} onChange={ubah("peran")}>
            <option value="petugas">Petugas Gudang</option>
            <option value="admin">Admin</option>
          </Select>
          <Btn type="submit">Simpan</Btn>
          <ErrorText>{error}</ErrorText>
        </Card>

        <Card>
          <Tabel kolom={["Nama", "Username", "Peran", ""]}>
            {data.users.map((u) => {
              const adminTerakhir = u.peran === "admin" && jumlahAdmin <= 1;
              return (
                <Tr key={u.username}>
                  <Td>{u.nama}</Td>
                  <Td>{u.username}</Td>
                  <Td>
                    {u.peran === "admin" ? <Badge>Admin</Badge> : <Badge warna="ok">Petugas Gudang</Badge>}
                  </Td>
                  <Td>
                    {!adminTerakhir && <AksiBtn jenis="hapus" onClick={() => hapus(u.username)}>Hapus</AksiBtn>}
                  </Td>
                </Tr>
              );
            })}
          </Tabel>
        </Card>
      </div>
    </>
  );
}
