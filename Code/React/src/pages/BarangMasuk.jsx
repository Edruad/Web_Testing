import { useState } from "react";
import {
  Btn, Card, EmptyState, ErrorText, FormHelper, grid2, Input, Label, NumberInput,
  PageTitle, SectionTitle, Select, Tabel, Td, Tr,
} from "../components/ui";
import { useApp } from "../context/AppContext";
import { adaDesimal, catatBarangMasuk, cariNamaBarang, tanggalHariIni } from "../utils";

export default function BarangMasuk() {
  const { data, session, ubahData } = useApp();
  const [barangId, setBarangId] = useState(data.barang[0]?.id ?? "");
  const [jumlah, setJumlah] = useState("");
  const [tanggal, setTanggal] = useState(tanggalHariIni());
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (adaDesimal(jumlah)) return setError("Jumlah harus bilangan bulat (tanpa desimal)");
    const n = parseFloat(jumlah);
    if (!n || n <= 0) return setError("Jumlah harus lebih dari 0");
    if (!tanggal) return setError("Pastikan kolom tanggal terisi");
    setError("");

    ubahData((d) => catatBarangMasuk(d, { barangId, jumlah: n, tanggal }, session));
    setJumlah("");
  };

  const riwayat = data.batchMasuk.slice().reverse().slice(0, 8);

  return (
    <>
      <PageTitle>Catat Barang Masuk</PageTitle>
      <div className={grid2}>
        <Card as="form" onSubmit={submit} noValidate>
          <Label htmlFor="fmBarang">Barang</Label>
          <Select id="fmBarang" value={barangId} onChange={(e) => setBarangId(e.target.value)}>
            {data.barang.map((b) => (
              <option key={b.id} value={b.id}>{b.nama} ({b.satuan})</option>
            ))}
          </Select>
          <Label htmlFor="fmJumlah">Jumlah</Label>
          <NumberInput id="fmJumlah" min="1" value={jumlah} onChange={(e) => setJumlah(e.target.value)} />
          <Label htmlFor="fmTanggal">Tanggal Masuk</Label>
          <Input id="fmTanggal" type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
          <FormHelper>Jam dicatat otomatis sesuai jam perangkat saat disimpan.</FormHelper>
          <Btn type="submit">📥 Simpan</Btn>
          <ErrorText>{error}</ErrorText>
        </Card>

        <Card>
          <SectionTitle>Riwayat Masuk Terbaru</SectionTitle>
          {riwayat.length === 0 ? (
            <EmptyState ikon="📭">Belum ada riwayat barang masuk.</EmptyState>
          ) : (
            <Tabel kolom={["Barang", "Jumlah", "Tanggal", "Jam", "Dicatat Oleh"]}>
              {riwayat.map((b) => (
                <Tr key={b.id}>
                  <Td>{cariNamaBarang(data, b.barangId)}</Td>
                  <Td>{b.jumlahAwal}</Td>
                  <Td>{b.tanggal}</Td>
                  <Td>{b.jam || "-"}</Td>
                  <Td>{b.dicatatOleh || "-"}</Td>
                </Tr>
              ))}
            </Tabel>
          )}
        </Card>
      </div>
    </>
  );
}
