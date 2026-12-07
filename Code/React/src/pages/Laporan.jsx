import { Badge, Card, EmptyState, PageTitle, SectionTitle, Tabel, Td, Tr } from "../components/ui";
import { useApp } from "../context/AppContext";
import { cariNamaBarang, hitungStok, waktuTransaksi } from "../utils";

export default function Laporan() {
  const { data } = useApp();

  // Gabungan barang masuk + keluar, terbaru di atas
  const semua = [
    ...data.batchMasuk.map((m) => ({
      id: m.id, tanggal: m.tanggal, jam: m.jam, tipe: "Masuk",
      barang: cariNamaBarang(data, m.barangId), jumlah: m.jumlahAwal,
      ket: m.pemasok || "-", oleh: m.dicatatOleh || "-",
    })),
    ...data.riwayatKeluar.map((r) => ({
      id: r.id, tanggal: r.tanggal, jam: r.jam, tipe: "Keluar",
      barang: cariNamaBarang(data, r.barangId), jumlah: r.jumlah,
      ket: r.tujuan || "-", oleh: r.dicatatOleh || "-",
    })),
  ].sort((a, b) => waktuTransaksi(b).localeCompare(waktuTransaksi(a)));

  return (
    <>
      <PageTitle>Laporan Stok dan Riwayat Transaksi</PageTitle>

      <Card className="mb-[22px]">
        <SectionTitle>Ringkasan Stok Saat Ini</SectionTitle>
        <Tabel kolom={["Barang", "Stok", "Satuan", "Status"]}>
          {data.barang.map((b) => {
            const stok = hitungStok(data, b.id);
            return (
              <Tr key={b.id}>
                <Td>{b.nama}</Td>
                <Td>{stok}</Td>
                <Td>{b.satuan}</Td>
                <Td>
                  {stok < b.stokMinimum ? <Badge warna="danger">Menipis</Badge> : <Badge warna="ok">Aman</Badge>}
                </Td>
              </Tr>
            );
          })}
        </Tabel>
      </Card>

      <Card>
        <SectionTitle>Riwayat Transaksi</SectionTitle>
        {semua.length === 0 ? (
          <EmptyState ikon="🧾">Belum ada transaksi.</EmptyState>
        ) : (
          <Tabel kolom={["Tanggal", "Jam", "Tipe", "Barang", "Jumlah", "Keterangan", "Dicatat Oleh"]}>
            {semua.map((t) => (
              <Tr key={t.tipe + t.id}>
                <Td>{t.tanggal}</Td>
                <Td>{t.jam || "-"}</Td>
                <Td>{t.tipe === "Masuk" ? <Badge warna="ok">Masuk</Badge> : <Badge warna="info">Keluar</Badge>}</Td>
                <Td>{t.barang}</Td>
                <Td>{t.jumlah}</Td>
                <Td>{t.ket}</Td>
                <Td>{t.oleh}</Td>
              </Tr>
            ))}
          </Tabel>
        )}
      </Card>
    </>
  );
}
