# Horti Jaya Lestari - Sistem Kontrol Stok (versi React + Tailwind)

## Jalankan
```
npm install
npm run dev
```
`npm run dev` menjalankan Tailwind (mode watch) dan Vite bersamaan.
Build produksi: `npm run build` (hasil di folder `dist`).

## Tailwind CSS (CLI, config di CSS - tanpa tailwind.config.js)
- `src/input.css` : input Tailwind (`@import "tailwindcss"`) + tema warna di blok `@theme`
- `src/tailwind-output.css` : hasil generate, jangan diedit manual. Buat ulang dengan `npm run css`
- `src/style.css` : CSS biasa (body dan latar halaman login)

## Akun demo
- Admin: admin / admin123
- Petugas Gudang: gudang / gudang123

## Struktur
```
src/
  components/   Layout, Halaman (cek login & akses), Ilustrasi
    ui/         komponen kecil: Card, Form, Tombol, Badge, Tabel, ...
  context/      AppContext (state data + login)
  data/         dataAwal, menu, isi landing
  pages/        Landing, Login, Dashboard, BarangMasuk, BarangKeluar, DataBarang, Laporan, Akun
  utils/        storage, akses, format, validasi, stok (hitung), aksi (ubah data)
```
Versi HTML biasa ada di folder Code/, Css/, Js/ (satu tingkat di atas folder ini).
