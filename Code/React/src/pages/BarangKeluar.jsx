import { useState } from "react";
import {
  Btn, Card, EmptyState, ErrorText, FormHelper, grid2, Input, Label, NumberInput,
  PageTitle, SectionTitle, Select, Tabel, Td, Tr,
} from "../components/ui";
import { useApp } from "../context/AppContext";
import { adaDesimal, catatBarangKeluar, cariNamaBarang, hitungStok, tanggalHariIni } from "../utils";

export default function BarangKeluar() {
  const { data, session, ubahData } = useApp();
  const [barangId, setBarangId] = useState(data.barang[0]?.id ?? "");
  const [jumlah, setJumlah] = useState("");
  const [tanggal, setTanggal] = useState(tanggalHariIni());
  const [tujuan, setTujuan] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (adaDesimal(jumlah)) return setError("Jumlah harus bilangan bulat (tanpa desimal)");
    const n = parseFloat(jumlah);
    if (!n || n <= 0) return setError("Jumlah harus lebih dari 0");
    if (n > hitungStok(data, barangId)) return setError("Stok tidak mencukupi untuk jumlah ini");
    if (!tanggal) return setError("Pastikan kolom tanggal terisi");
    setError("");

    ubahData((d) => catatBarangKeluar(d, { barangId, jumlah: n, tanggal, tujuan }, session));
    setJumlah("");
    setTujuan("");
  };

  const riwayat = data.riwayatKeluar.slice().reverse().slice(0, 8);

  return (
    <>
      <PageTitle>Catat Barang Keluar</PageTitle>
      <div className={grid2}>
        <Card as="form" onSubmit={submit} noValidate>
          <Label htmlFor="fkBarang">Barang</Label>
          <Select id="fkBarang" value={barangId} onChange={(e) => setBarangId(e.target.value)}>
            {data.barang.map((b) => (
              <option key={b.id} value={b.id}>{b.nama} - stok {hitungStok(data, b.id)} {b.satuan}</option>
            ))}
          </Select>
          <Label htmlFor="fkJumlah">Jumlah Keluar</Label>
          <NumberInput id="fkJumlah" min="1" value={jumlah} onChange={(e) => setJumlah(e.target.value)} />
          <Label htmlFor="fkTanggal">Tanggal</Label>
          <Input id="fkTanggal" type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
          <FormHelper>Jam dicatat otomatis sesuai jam perangkat saat disimpan.</FormHelper>
          <Label htmlFor="fkTujuan">Tujuan</Label>
          <Input id="fkTujuan" placeholder="Supermarket A" value={tujuan} onChange={(e) => setTujuan(e.target.value)} />
          <Btn type="submit" warna="oranye">📤 Keluarkan (FIFO otomatis)</Btn>
          <ErrorText>{error}</ErrorText>
        </Card>

        <Card>
          <SectionTitle>Riwayat Keluar Terbaru</SectionTitle>
          {riwayat.length === 0 ? (
            <EmptyState ikon="📭">Belum ada riwayat barang keluar.</EmptyState>
          ) : (
            <Tabel kolom={["Barang", "Jumlah", "Tanggal", "Jam", "Tujuan", "Dicatat Oleh"]}>
              {riwayat.map((k) => (
                <Tr key={k.id}>
                  <Td>{cariNamaBarang(data, k.barangId)}</Td>
                  <Td>{k.jumlah}</Td>
                  <Td>{k.tanggal}</Td>
                  <Td>{k.jam || "-"}</Td>
                  <Td>{k.tujuan || "-"}</Td>
                  <Td>{k.dicatatOleh || "-"}</Td>
                </Tr>
              ))}
            </Tabel>
          )}
        </Card>
      </div>
    </>
  );
}
