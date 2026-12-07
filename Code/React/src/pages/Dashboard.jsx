import { useState } from "react";
import {
  AksiBtn, Badge, Btn, Card, EmptyState, ErrorText, grid2, grid3, Input, Label, ListRow,
  NumberInput, SectionTitle, Tabel, TabelInput, Td, Tr, FormHelper, PageTitle,
} from "../components/ui";
import { useApp } from "../context/AppContext";
import {
  aturStokBarang, cariBatchLama, cariNamaBarang, cekAngka, hitungStok,
  namaBarangSudahAda, selisihHari, tambahBarang,
} from "../utils";

function KartuStat({ ikon, label, angka, warna = "border-t-hijau" }) {
  return (
    <Card className={`flex items-center gap-3.5 border-t-[3px] ${warna} transition hover:-translate-y-0.5 hover:shadow-kartu-hover`}>
      <span className="text-3xl shrink-0">{ikon}</span>
      <div>
        <div className="text-[15.5px] text-teks-lemah">{label}</div>
        <div className="text-[34px] font-bold mt-0.5 text-hijau-tua">{angka}</div>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { data, session } = useApp();
  const admin = session.peran === "admin";

  const menipis = data.barang.filter((b) => hitungStok(data, b.id) < b.stokMinimum);
  const batchLama = cariBatchLama(data, 3);

  return (
    <>
      <PageTitle>Dashboard</PageTitle>

      <div className={grid3}>
        <KartuStat ikon="🥬" label="Jenis Barang" angka={data.barang.length} />
        <KartuStat ikon="⚠️" label="Stok Mendekati Minimum" angka={menipis.length} warna="border-t-oranye" />
        <KartuStat ikon="⏳" label="Batch Perlu Diprioritaskan" angka={batchLama.length} warna="border-t-merah" />
      </div>

      <div className={grid2}>
        <Card>
          <SectionTitle>Peringatan Stok Minimum</SectionTitle>
          {menipis.length === 0 ? (
            <EmptyState ikon="✅">Semua stok di atas batas minimum.</EmptyState>
          ) : (
            menipis.map((b) => (
              <ListRow key={b.id}>
                <span>{b.nama}</span>
                <Badge>{hitungStok(data, b.id)} / min {b.stokMinimum} {b.satuan}</Badge>
              </ListRow>
            ))
          )}
        </Card>

        <Card>
          <SectionTitle>Prioritas Keluar (Stok Lama &ge;3 hari di Gudang)</SectionTitle>
          {batchLama.length === 0 ? (
            <EmptyState ikon="📦">Tidak ada batch yang tertahan lama.</EmptyState>
          ) : (
            batchLama.map((bl) => (
              <ListRow key={bl.id}>
                <span>{cariNamaBarang(data, bl.barangId)} - masuk {bl.tanggal}</span>
                <Badge warna="danger">{selisihHari(bl.tanggal)} hari, sisa {bl.sisa}</Badge>
              </ListRow>
            ))
          )}
        </Card>
      </div>

      {admin ? (
        <div className="grid grid-cols-[2.3fr_1fr] max-[900px]:grid-cols-1 gap-5 items-start mt-[25px]">
          <TabelBarangAdmin />
          <FormTambahBarang />
        </div>
      ) : (
        <Card className="mt-[25px]">
          <SectionTitle>Daftar Barang</SectionTitle>
          <Tabel kolom={["Nama Barang", "Kategori", "Stok", "Stok Minimum", "Satuan", "Status"]}>
            {data.barang.map((b) => {
              const stok = hitungStok(data, b.id);
              return (
                <Tr key={b.id}>
                  <Td>{b.nama}</Td>
                  <Td>{b.kategori}</Td>
                  <Td>{stok}</Td>
                  <Td>{b.stokMinimum}</Td>
                  <Td>{b.satuan}</Td>
                  <Td>
                    {stok < b.stokMinimum ? <Badge warna="danger">Menipis</Badge> : <Badge warna="ok">Aman</Badge>}
                  </Td>
                </Tr>
              );
            })}
          </Tabel>
        </Card>
      )}
    </>
  );
}

// Daftar barang untuk Admin: bisa Edit / Simpan / Batal langsung di tabel
function TabelBarangAdmin() {
  const { data, session, ubahData } = useApp();
  const [idDiedit, setIdDiedit] = useState(null);
  const [draft, setDraft] = useState({});

  const mulaiEdit = (b) => {
    setIdDiedit(b.id);
    setDraft({
      nama: b.nama, kategori: b.kategori, stok: String(hitungStok(data, b.id)),
      min: String(b.stokMinimum), satuan: b.satuan,
    });
  };

  const ubah = (kolom) => (e) => setDraft({ ...draft, [kolom]: e.target.value });

  const simpan = () => {
    const nama = draft.nama.trim();
    const kategori = draft.kategori.trim();
    const satuan = draft.satuan.trim();

    if (!nama) return alert("Nama barang tidak boleh kosong");
    if (namaBarangSudahAda(data, nama, idDiedit)) return alert("Nama barang sudah ada, gunakan nama lain");
    if (!kategori) return alert("Kategori tidak boleh kosong");
    if (!satuan) return alert("Satuan tidak boleh kosong");
    const salahStok = cekAngka(draft.stok, "Stok");
    if (salahStok) return alert(salahStok);
    const salahMin = cekAngka(draft.min, "Stok minimum");
    if (salahMin) return alert(salahMin);

    ubahData((d) =>
      aturStokBarang(
        d, idDiedit,
        { nama, kategori, satuan, stokBaru: parseFloat(draft.stok), stokMinimum: parseFloat(draft.min) },
        session
      )
    );
    setIdDiedit(null);
  };

  return (
    <Card>
      <SectionTitle>Daftar Barang</SectionTitle>
      <FormHelper>
        Klik Edit untuk ubah nama, kategori, stok, stok minimum, dan satuan. Stok = barang yang ada di gudang saat ini.
      </FormHelper>
      <Tabel kolom={["Nama Barang", "Kategori", "Stok", "Stok Minimum", "Satuan", ""]}>
        {data.barang.map((b) =>
          b.id === idDiedit ? (
            <Tr key={b.id}>
              <Td><TabelInput value={draft.nama} onChange={ubah("nama")} /></Td>
              <Td><TabelInput value={draft.kategori} onChange={ubah("kategori")} /></Td>
              <Td><TabelInput angka min="0" value={draft.stok} onChange={ubah("stok")} /></Td>
              <Td><TabelInput angka min="0" value={draft.min} onChange={ubah("min")} /></Td>
              <Td><TabelInput value={draft.satuan} onChange={ubah("satuan")} /></Td>
              <Td>
                <AksiBtn jenis="simpan" onClick={simpan}>Simpan</AksiBtn>
                <AksiBtn jenis="batal" onClick={() => setIdDiedit(null)}>Batal</AksiBtn>
              </Td>
            </Tr>
          ) : (
            <Tr key={b.id}>
              <Td>{b.nama}</Td>
              <Td>{b.kategori}</Td>
              <Td>{hitungStok(data, b.id)}</Td>
              <Td>{b.stokMinimum}</Td>
              <Td>{b.satuan}</Td>
              <Td><AksiBtn jenis="edit" onClick={() => mulaiEdit(b)}>Edit</AksiBtn></Td>
            </Tr>
          )
        )}
      </Tabel>
    </Card>
  );
}

const formKosong = { nama: "", kategori: "", satuan: "", stokMin: "" };

function FormTambahBarang() {
  const { data, ubahData } = useApp();
  const [form, setForm] = useState(formKosong);
  const [error, setError] = useState("");

  const ubah = (kolom) => (e) => setForm({ ...form, [kolom]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const nama = form.nama.trim();
    const kategori = form.kategori.trim();

    if (!nama) return setError("Nama barang wajib diisi");
    if (namaBarangSudahAda(data, nama)) return setError("Nama barang sudah ada, gunakan nama lain");
    if (!kategori) return setError("Kategori wajib diisi");
    const salahMin = cekAngka(form.stokMin, "Stok minimum");
    if (salahMin) return setError(salahMin);
    setError("");

    ubahData((d) =>
      tambahBarang(d, { nama, kategori, satuan: form.satuan.trim(), stokMinimum: parseFloat(form.stokMin) })
    );
    setForm(formKosong);
  };

  return (
    <Card as="form" onSubmit={submit} noValidate>
      <SectionTitle>Tambah Barang Baru</SectionTitle>
      <Label htmlFor="tbNama">Nama Barang</Label>
      <Input id="tbNama" placeholder="contoh: Bayam" value={form.nama} onChange={ubah("nama")} />
      <Label htmlFor="tbKategori">Kategori</Label>
      <Input id="tbKategori" placeholder="contoh: Daun" value={form.kategori} onChange={ubah("kategori")} />
      <Label htmlFor="tbSatuan">Satuan</Label>
      <Input id="tbSatuan" placeholder="kg" value={form.satuan} onChange={ubah("satuan")} />
      <Label htmlFor="tbStokMin">Stok Minimum</Label>
      <NumberInput id="tbStokMin" min="0" placeholder="contoh: 20" value={form.stokMin} onChange={ubah("stokMin")} />
      <Btn type="submit">🥬 Tambah Barang</Btn>
      <ErrorText>{error}</ErrorText>
    </Card>
  );
}
