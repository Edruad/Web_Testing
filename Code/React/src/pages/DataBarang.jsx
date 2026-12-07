import { useState } from "react";
import {
  AksiBtn, Badge, Btn, Card, EmptyState, ErrorText, grid2, Input, Label, NumberInput,
  PageTitle, SectionTitle, Tabel, Td, Tr,
} from "../components/ui";
import { useApp } from "../context/AppContext";
import { cekAngka, hapusBarang, hitungStok, namaBarangSudahAda, tambahBarang } from "../utils";

const formKosong = { nama: "", kategori: "", satuan: "", stokMin: "" };

export default function DataBarang() {
  const { data, ubahData } = useApp();
  const [form, setForm] = useState(formKosong);
  const [error, setError] = useState("");

  const ubah = (kolom) => (e) => setForm({ ...form, [kolom]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const nama = form.nama.trim();
    if (!nama) return setError("Nama barang wajib diisi");
    if (namaBarangSudahAda(data, nama)) return setError("Nama barang sudah ada, gunakan nama lain");
    if (!form.kategori.trim()) return setError("Kategori wajib diisi");
    const salahMin = cekAngka(form.stokMin, "Stok minimum");
    if (salahMin) return setError(salahMin);
    setError("");

    ubahData((d) =>
      tambahBarang(d, {
        nama, kategori: form.kategori.trim(), satuan: form.satuan.trim(),
        stokMinimum: parseFloat(form.stokMin),
      })
    );
    setForm(formKosong);
  };

  const hapus = (id) => {
    if (!confirm("Hapus barang ini beserta riwayat batch masuknya?")) return;
    ubahData((d) => hapusBarang(d, id));
  };

  return (
    <>
      <PageTitle>Data Barang</PageTitle>
      <div className={grid2}>
        <Card as="form" onSubmit={submit} noValidate>
          <SectionTitle>Tambah Barang</SectionTitle>
          <Label htmlFor="fbNama">Nama</Label>
          <Input id="fbNama" value={form.nama} onChange={ubah("nama")} />
          <Label htmlFor="fbKategori">Kategori</Label>
          <Input id="fbKategori" value={form.kategori} onChange={ubah("kategori")} />
          <Label htmlFor="fbSatuan">Satuan</Label>
          <Input id="fbSatuan" placeholder="kg" value={form.satuan} onChange={ubah("satuan")} />
          <Label htmlFor="fbMin">Stok Minimum</Label>
          <NumberInput id="fbMin" min="0" value={form.stokMin} onChange={ubah("stokMin")} />
          <Btn type="submit">Simpan</Btn>
          <ErrorText>{error}</ErrorText>
        </Card>

        <Card>
          <SectionTitle>Daftar Barang</SectionTitle>
          {data.barang.length === 0 ? (
            <EmptyState ikon="🥕">Belum ada data barang.</EmptyState>
          ) : (
            <Tabel kolom={["Nama", "Kategori", "Satuan", "Stok", "Min", ""]}>
              {data.barang.map((b) => {
                const stok = hitungStok(data, b.id);
                return (
                  <Tr key={b.id}>
                    <Td>{b.nama}</Td>
                    <Td>{b.kategori}</Td>
                    <Td>{b.satuan}</Td>
                    <Td>{stok < b.stokMinimum ? <Badge warna="danger">{stok}</Badge> : stok}</Td>
                    <Td>{b.stokMinimum}</Td>
                    <Td><AksiBtn jenis="hapus" onClick={() => hapus(b.id)}>Hapus</AksiBtn></Td>
                  </Tr>
                );
              })}
            </Tabel>
          )}
        </Card>
      </div>
    </>
  );
}
