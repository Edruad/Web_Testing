// ============================================
// SCRIPT.JS - Sistem Kontrol Stok PT Horti Jaya Lestari
// Isi file ini hanya LOGIKA (data, login, stok FIFO, isi baris tabel).
// Tampilan halaman (header, menu, form, tabel) ada di file .html masing-masing.
// ============================================

var DATA_KEY = "hjl_inventori_data_v2";
var SESSION_KEY = "hjl_inventori_session";

// ---------- DATA ----------
function buatDataAwal() {
  return {
    users: [
      { username: "admin", password: "admin123", nama: "Admin", peran: "admin" },
      { username: "gudang", password: "gudang123", nama: "Petugas Gudang", peran: "petugas" }
    ],
    barang: [
      { id: "b1", nama: "Selada Keriting", kategori: "Daun", satuan: "kg", stokMinimum: 20 },
      { id: "b2", nama: "Brokoli", kategori: "Bunga", satuan: "kg", stokMinimum: 15 },
      { id: "b3", nama: "Kol Bulat", kategori: "Daun", satuan: "kg", stokMinimum: 25 },
      { id: "b4", nama: "Wortel", kategori: "Umbi", satuan: "kg", stokMinimum: 30 },
      { id: "b5", nama: "Tomat", kategori: "Buah", satuan: "kg", stokMinimum: 20 }
    ],
    batchMasuk: [],   // { id, barangId, tanggal, jumlahAwal, sisa, pemasok, dicatatOleh }
    riwayatKeluar: [] // { id, barangId, jumlah, tanggal, tujuan, dicatatOleh }
  };
}

function loadData() {
  var simpanan = localStorage.getItem(DATA_KEY);
  if (simpanan) {
    try { return JSON.parse(simpanan); } catch (e) { return buatDataAwal(); }
  }
  var baru = buatDataAwal();
  simpanData(baru);
  return baru;
}

function simpanData(d) {
  localStorage.setItem(DATA_KEY, JSON.stringify(d));
}

var data = loadData();

// ---------- SESSION LOGIN ----------
function getSession() {
  var s = localStorage.getItem(SESSION_KEY);
  if (!s) return null;
  try { return JSON.parse(s); } catch (e) { return null; }
}
function setSession(akun) { localStorage.setItem(SESSION_KEY, JSON.stringify(akun)); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

// ---------- HAK AKSES PER PERAN ----------
var aksesPeran = {
  admin: ["dashboard", "masuk", "keluar", "barang", "laporan", "akun"],
  petugas: ["dashboard", "masuk", "keluar"]
};

function bolehAkses(session, kodeHalaman) {
  return aksesPeran[session.peran].indexOf(kodeHalaman) !== -1;
}

// Dipanggil di awal setiap halaman (selain index & login).
// Mengisi nama user, menyembunyikan menu khusus admin untuk petugas,
// memasang tombol keluar + hamburger, dan memeriksa hak akses halaman.
// Mengembalikan session, atau null kalau tidak boleh masuk.
function mulaiHalaman(kodeHalaman) {
  var session = getSession();
  if (!session) {
    window.location.href = "login.html";
    return null;
  }

  blokirDesimal();
  $("namaUser").textContent = session.nama;
  $("peranUser").textContent = labelPeran(session.peran);

  $("logoutBtn").onclick = function () {
    clearSession();
    window.location.href = "login.html";
  };
  $("btnHamburger").onclick = function () {
    $("navUtama").classList.toggle("nav-open");
  };

  // Elemen .khusus-admin hanya untuk Admin, .khusus-petugas hanya untuk Petugas Gudang
  var kelasDisembunyikan = session.peran === "admin" ? ".khusus-petugas" : ".khusus-admin";
  var daftarSembunyi = document.querySelectorAll(kelasDisembunyikan);
  for (var i = 0; i < daftarSembunyi.length; i++) daftarSembunyi[i].hidden = true;

  if (!bolehAkses(session, kodeHalaman)) {
    $("isiHalaman").hidden = true;
    $("aksesDitolak").hidden = false;
    return null;
  }
  return session;
}

// ---------- FUNGSI BANTUAN ----------
function $(id) { return document.getElementById(id); }

function buatId() {
  return "id" + Math.random().toString(36).substring(2, 9);
}

// Tanggal & jam memakai waktu lokal komputer (bukan UTC)
function dua(n) { return (n < 10 ? "0" : "") + n; }

function tanggalHariIni() {
  var d = new Date();
  return d.getFullYear() + "-" + dua(d.getMonth() + 1) + "-" + dua(d.getDate());
}

function jamSekarang() {
  var d = new Date();
  return dua(d.getHours()) + ":" + dua(d.getMinutes());
}

// Waktu lengkap sebuah transaksi, dipakai untuk mengurutkan (data lama tanpa jam dianggap 00:00)
function waktuTransaksi(x) {
  return x.tanggal + " " + (x.jam || "00:00");
}

function selisihHari(tanggalLama) {
  var satuHari = 24 * 60 * 60 * 1000;
  return Math.floor((new Date(tanggalHariIni()) - new Date(tanggalLama)) / satuHari);
}

function labelPeran(peran) {
  return peran === "admin" ? "Admin" : "Petugas Gudang";
}

// Supaya simbol / tanda kutip di data tidak merusak tampilan
function esc(teks) {
  return String(teks == null ? "" : teks)
    .replace(/&/g, "&amp;").replace(/"/g, "&quot;")
    .replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Tombol "Lihat" / "Sembunyikan" untuk kolom password
function pasangTombolLihat(idInput, idTombol) {
  $(idTombol).onclick = function () {
    var input = $(idInput);
    if (input.type === "password") {
      input.type = "text";
      this.textContent = "Sembunyikan";
    } else {
      input.type = "password";
      this.textContent = "Lihat";
    }
  };
}

function sembunyikanPassword(idInput, idTombol) {
  $(idInput).type = "password";
  $(idTombol).textContent = "Lihat";
}

// Semua angka (stok, jumlah) harus bilangan bulat, tanpa desimal
function adaDesimal(nilai) {
  var n = parseFloat(nilai);
  return !isNaN(n) && Math.floor(n) !== n;
}

// Mencegah mengetik . , e + - di kolom angka (berlaku untuk semua input angka)
function blokirDesimal() {
  document.addEventListener("keydown", function (e) {
    if (e.target.type === "number" && [".", ",", "e", "E", "+", "-"].indexOf(e.key) !== -1) {
      e.preventDefault();
    }
  });
}

// Mengembalikan pesan kesalahan kalau kolom angka kosong / negatif, atau "" kalau sudah benar
function cekAngka(nilaiTeks, namaKolom) {
  if (nilaiTeks.trim() === "" || isNaN(parseFloat(nilaiTeks))) return namaKolom + " wajib diisi";
  if (parseFloat(nilaiTeks) < 0) return namaKolom + " tidak boleh negatif";
  if (adaDesimal(nilaiTeks)) return namaKolom + " harus bilangan bulat (tanpa desimal)";
  return "";
}

function tampilError(pesan) {
  var el = $("pesanError") || $("tbError");
  el.textContent = pesan || "";
  el.hidden = !pesan;
}

// Tampilkan tabel kalau ada isi, kalau kosong tampilkan pesan "belum ada data"
function tampilTabelAtauKosong(idTabel, idKosong, adaIsi) {
  $(idTabel).hidden = !adaIsi;
  $(idKosong).hidden = adaIsi;
}

function cariBarang(barangId) {
  for (var i = 0; i < data.barang.length; i++) {
    if (data.barang[i].id === barangId) return data.barang[i];
  }
  return null;
}

// Nama barang tidak boleh kembar (huruf besar/kecil dan spasi ganda dianggap sama).
// idDiabaikan dipakai saat edit supaya barang itu tidak dibandingkan dengan dirinya sendiri.
function rapikanNama(nama) {
  return nama.trim().replace(/\s+/g, " ").toLowerCase();
}

function namaBarangSudahAda(nama, idDiabaikan) {
  var baru = rapikanNama(nama);
  for (var i = 0; i < data.barang.length; i++) {
    if (data.barang[i].id !== idDiabaikan && rapikanNama(data.barang[i].nama) === baru) return true;
  }
  return false;
}

function cariNamaBarang(barangId) {
  var b = cariBarang(barangId);
  return b ? b.nama : "-";
}

// Stok = total "sisa" dari semua batch masuk barang tersebut
function hitungStok(barangId) {
  var total = 0;
  for (var i = 0; i < data.batchMasuk.length; i++) {
    if (data.batchMasuk[i].barangId === barangId) total += data.batchMasuk[i].sisa;
  }
  return total;
}

// Stok = jumlah barang yang ada di gudang saat ini -> hitungStok().
// Stok lama (barang >= 3 hari di gudang) dipisah lewat cariBatchLama().
function cariBatchLama(ambangHari) {
  var hasil = [];
  for (var i = 0; i < data.batchMasuk.length; i++) {
    var batch = data.batchMasuk[i];
    if (batch.sisa > 0 && selisihHari(batch.tanggal) >= ambangHari) hasil.push(batch);
  }
  hasil.sort(function (a, b) { return waktuTransaksi(a).localeCompare(waktuTransaksi(b)); });
  return hasil;
}

// Mengurangi stok barang dengan aturan FIFO (batch paling lama dipakai dulu)
function kurangiStokFIFO(barangId, jumlah) {
  var batchBarangIni = [];
  for (var i = 0; i < data.batchMasuk.length; i++) {
    if (data.batchMasuk[i].barangId === barangId && data.batchMasuk[i].sisa > 0) {
      batchBarangIni.push(data.batchMasuk[i]);
    }
  }
  batchBarangIni.sort(function (a, b) { return waktuTransaksi(a).localeCompare(waktuTransaksi(b)); });

  var sisaKeluar = jumlah;
  for (var j = 0; j < batchBarangIni.length; j++) {
    if (sisaKeluar <= 0) break;
    var ambil = Math.min(batchBarangIni[j].sisa, sisaKeluar);
    batchBarangIni[j].sisa -= ambil;
    sisaKeluar -= ambil;
  }
}

// Mengubah nama, kategori, satuan, stok, dan stok minimum.
// Stok naik -> jadi batch baru "Penyesuaian Manual".
// Stok turun -> dikurangi FIFO dan dicatat di riwayat keluar.
function aturStokBarang(barangId, nama, kategori, satuan, stokBaru, stokMinimum, session) {
  var b = cariBarang(barangId);
  b.nama = nama;
  b.kategori = kategori;
  b.satuan = satuan;
  b.stokMinimum = stokMinimum;

  // Stok naik -> batch baru "Penyesuaian Manual", turun -> dikurangi FIFO
  var selisih = stokBaru - hitungStok(barangId);

  if (selisih > 0) {
    data.batchMasuk.push({
      id: buatId(), barangId: barangId, tanggal: tanggalHariIni(), jam: jamSekarang(),
      jumlahAwal: selisih, sisa: selisih,
      pemasok: "Penyesuaian Manual", dicatatOleh: session.nama
    });
  } else if (selisih < 0) {
    kurangiStokFIFO(barangId, Math.abs(selisih));
    data.riwayatKeluar.push({
      id: buatId(), barangId: barangId, jumlah: Math.abs(selisih),
      tanggal: tanggalHariIni(), jam: jamSekarang(), tujuan: "Penyesuaian Manual", dicatatOleh: session.nama
    });
  }

  delete b.koreksiTotal; // sisa dari versi sebelumnya, sudah tidak dipakai
  simpanData(data);
}

// ============================================
// HALAMAN: LOGIN (login.html)
// ============================================
function initLogin() {
  var inputUser = $("inputUser");
  var inputPass = $("inputPass");
  var kotakError = $("kotakError");

  pasangTombolLihat("inputPass", "btnLihatPass");

  function prosesLogin() {
    var username = inputUser.value.trim();
    var password = inputPass.value;
    for (var i = 0; i < data.users.length; i++) {
      if (data.users[i].username === username && data.users[i].password === password) {
        setSession(data.users[i]);
        window.location.href = "dashboard.html";
        return;
      }
    }
    kotakError.innerHTML = '<p class="error-text">Username atau password salah</p>';
  }

  $("btnLogin").onclick = prosesLogin;
  inputUser.addEventListener("keydown", function (e) { if (e.key === "Enter") prosesLogin(); });
  inputPass.addEventListener("keydown", function (e) { if (e.key === "Enter") prosesLogin(); });
}

// ============================================
// HALAMAN: DASHBOARD
// ============================================
var idBarangDiedit = null; // id barang yang sedang diedit di tabel dashboard

function initDashboard() {
  var session = mulaiHalaman("dashboard");
  if (!session) return;

  isiDashboard();
  if (session.peran !== "admin") {
    isiTabelBarangPetugas();
    return;
  }

  isiTabelBarangDashboard(session);

  $("formTambahBarangDash").onsubmit = function (e) {
    e.preventDefault();
    var nama = $("tbNama").value.trim();
    var kategori = $("tbKategori").value.trim();
    var satuan = $("tbSatuan").value.trim() || "kg";
    var stokMin = parseFloat($("tbStokMin").value);

    if (!nama) {
      tampilError("Nama barang wajib diisi");
      return;
    }
    if (namaBarangSudahAda(nama)) {
      tampilError("Nama barang sudah ada, gunakan nama lain");
      return;
    }
    if (!kategori) {
      tampilError("Kategori wajib diisi");
      return;
    }
    var salahMin = cekAngka($("tbStokMin").value, "Stok minimum");
    if (salahMin) {
      tampilError(salahMin);
      return;
    }
    tampilError("");

    var idBaru = buatId();
    data.barang.push({ id: idBaru, nama: nama, kategori: kategori, satuan: satuan, stokMinimum: stokMin });
    simpanData(data);
    this.reset();
    isiDashboard();
    isiTabelBarangDashboard(session);
  };

  // Tombol Edit / Simpan / Batal di tabel daftar barang
  $("tbodyBarangDash").onclick = function (e) {
    var aksi = e.target.getAttribute("data-aksi");
    if (!aksi) return;

    if (aksi === "edit") {
      idBarangDiedit = e.target.getAttribute("data-id");
    } else if (aksi === "batal") {
      idBarangDiedit = null;
    } else if (aksi === "simpan") {
      var id = idBarangDiedit;
      var nama = $("editNama").value.trim();
      var kategori = $("editKategori").value.trim();
      var satuan = $("editSatuan").value.trim();
      var stok = parseFloat($("editStok").value);

      if (!nama) return alert("Nama barang tidak boleh kosong");
      if (namaBarangSudahAda(nama, id)) return alert("Nama barang sudah ada, gunakan nama lain");
      if (!kategori) return alert("Kategori tidak boleh kosong");
      if (!satuan) return alert("Satuan tidak boleh kosong");
      var salahStok = cekAngka($("editStok").value, "Stok");
      if (salahStok) return alert(salahStok);
      var salahMin = cekAngka($("editMin").value, "Stok minimum");
      if (salahMin) return alert(salahMin);

      aturStokBarang(id, nama, kategori, satuan, stok, parseFloat($("editMin").value), session);
      idBarangDiedit = null;
      isiDashboard();
    }
    isiTabelBarangDashboard(session);
  };
}

// Isi kartu angka + daftar peringatan
function isiDashboard() {
  var menipis = [];
  for (var i = 0; i < data.barang.length; i++) {
    if (hitungStok(data.barang[i].id) < data.barang[i].stokMinimum) menipis.push(data.barang[i]);
  }
  var batchLama = cariBatchLama(3);

  $("statJenis").textContent = data.barang.length;
  $("statMenipis").textContent = menipis.length;
  $("statBatchLama").textContent = batchLama.length;

  var html = "";
  for (var j = 0; j < menipis.length; j++) {
    var b = menipis[j];
    html += '<div class="list-row"><span>' + esc(b.nama) + '</span>' +
            '<span class="badge">' + hitungStok(b.id) + " / min " + b.stokMinimum + " " + esc(b.satuan) + "</span></div>";
  }
  $("listMenipis").innerHTML = html;
  $("kosongMenipis").hidden = menipis.length > 0;

  html = "";
  for (var k = 0; k < batchLama.length; k++) {
    var bl = batchLama[k];
    html += '<div class="list-row"><span>' + esc(cariNamaBarang(bl.barangId)) + " - masuk " + bl.tanggal + "</span>" +
            '<span class="badge badge-danger">' + selisihHari(bl.tanggal) + " hari, sisa " + bl.sisa + "</span></div>";
  }
  $("listBatchLama").innerHTML = html;
  $("kosongBatchLama").hidden = batchLama.length > 0;
}

// Daftar barang untuk Petugas Gudang (hanya lihat, tidak bisa diubah)
function isiTabelBarangPetugas() {
  var html = "";
  for (var i = 0; i < data.barang.length; i++) {
    var b = data.barang[i];
    var stok = hitungStok(b.id);
    var status = stok < b.stokMinimum ? '<span class="badge badge-danger">Menipis</span>' : '<span class="badge badge-ok">Aman</span>';
    html += "<tr><td>" + esc(b.nama) + "</td><td>" + esc(b.kategori) + "</td><td>" + stok +
            "</td><td>" + b.stokMinimum + "</td><td>" + esc(b.satuan) + "</td><td>" + status + "</td></tr>";
  }
  $("tbodyBarangPetugas").innerHTML = html;
}

// Isi baris tabel daftar barang (baris yang diedit tampil sebagai input)
function isiTabelBarangDashboard() {
  var html = "";
  for (var i = 0; i < data.barang.length; i++) {
    var b = data.barang[i];
    if (b.id === idBarangDiedit) {
      html += "<tr>" +
        '<td><input type="text" id="editNama" value="' + esc(b.nama) + '"></td>' +
        '<td><input type="text" id="editKategori" value="' + esc(b.kategori) + '"></td>' +
        '<td><input type="number" id="editStok" min="0" step="1" value="' + hitungStok(b.id) + '"></td>' +
        '<td><input type="number" id="editMin" min="0" step="1" value="' + b.stokMinimum + '"></td>' +
        '<td><input type="text" id="editSatuan" value="' + esc(b.satuan) + '"></td>' +
        '<td><button type="button" class="btn-aksi btn-simpan" data-aksi="simpan">Simpan</button>' +
        '<button type="button" class="btn-aksi btn-batal" data-aksi="batal">Batal</button></td></tr>';
    } else {
      html += "<tr><td>" + esc(b.nama) + "</td><td>" + esc(b.kategori) + "</td><td>" + hitungStok(b.id) +
        "</td><td>" + b.stokMinimum + "</td><td>" + esc(b.satuan) + '</td><td><button type="button" class="btn-aksi btn-edit" data-aksi="edit" data-id="' +
        b.id + '">Edit</button></td></tr>';
    }
  }
  $("tbodyBarangDash").innerHTML = html;
}

// ============================================
// HALAMAN: BARANG MASUK
// ============================================
function initBarangMasuk() {
  var session = mulaiHalaman("masuk");
  if (!session) return;

  $("fmTanggal").value = tanggalHariIni();
  isiPilihanBarang("fmBarang", false);
  isiRiwayatMasuk();

  $("formMasuk").onsubmit = function (e) {
    e.preventDefault();
    var jumlah = parseFloat($("fmJumlah").value);
    if (adaDesimal($("fmJumlah").value)) {
      tampilError("Jumlah harus bilangan bulat (tanpa desimal)");
      return;
    }
    if (!jumlah || jumlah <= 0) {
      tampilError("Jumlah harus lebih dari 0");
      return;
    }
    if (!$("fmTanggal").value) {
      tampilError("Pastikan kolom tanggal terisi");
      return;
    }
    tampilError("");

    data.batchMasuk.push({
      id: buatId(), barangId: $("fmBarang").value,
      tanggal: $("fmTanggal").value, jam: jamSekarang(),
      jumlahAwal: jumlah, sisa: jumlah, dicatatOleh: session.nama
    });
    simpanData(data);

    $("fmJumlah").value = "";
    isiRiwayatMasuk();
  };
}

function isiPilihanBarang(idSelect, denganStok) {
  var html = "";
  for (var i = 0; i < data.barang.length; i++) {
    var b = data.barang[i];
    var ket = denganStok ? " - stok " + hitungStok(b.id) + " " : " (";
    html += '<option value="' + b.id + '">' + esc(b.nama) + ket + esc(b.satuan) + (denganStok ? "" : ")") + "</option>";
  }
  $(idSelect).innerHTML = html;
}

function isiRiwayatMasuk() {
  var daftar = data.batchMasuk.slice().reverse().slice(0, 8);
  var html = "";
  for (var i = 0; i < daftar.length; i++) {
    var b = daftar[i];
    html += "<tr><td>" + esc(cariNamaBarang(b.barangId)) + "</td><td>" + b.jumlahAwal + "</td><td>" + b.tanggal +
            "</td><td>" + (b.jam || "-") + "</td><td>" + esc(b.dicatatOleh || "-") + "</td></tr>";
  }
  $("tbodyMasuk").innerHTML = html;
  tampilTabelAtauKosong("tabelMasuk", "kosongMasuk", daftar.length > 0);
}

// ============================================
// HALAMAN: BARANG KELUAR (FIFO)
// ============================================
function initBarangKeluar() {
  var session = mulaiHalaman("keluar");
  if (!session) return;

  $("fkTanggal").value = tanggalHariIni();
  isiPilihanBarang("fkBarang", true);
  isiRiwayatKeluar();

  $("formKeluar").onsubmit = function (e) {
    e.preventDefault();
    var barangId = $("fkBarang").value;
    var jumlah = parseFloat($("fkJumlah").value);

    if (adaDesimal($("fkJumlah").value)) {
      tampilError("Jumlah harus bilangan bulat (tanpa desimal)");
      return;
    }
    if (!jumlah || jumlah <= 0) {
      tampilError("Jumlah harus lebih dari 0");
      return;
    }
    if (jumlah > hitungStok(barangId)) {
      tampilError("Stok tidak mencukupi untuk jumlah ini");
      return;
    }
    if (!$("fkTanggal").value) {
      tampilError("Pastikan kolom tanggal terisi");
      return;
    }
    tampilError("");

    kurangiStokFIFO(barangId, jumlah);
    data.riwayatKeluar.push({
      id: buatId(), barangId: barangId, jumlah: jumlah,
      tanggal: $("fkTanggal").value, jam: jamSekarang(),
      tujuan: $("fkTujuan").value.trim(), dicatatOleh: session.nama
    });
    simpanData(data);

    $("fkJumlah").value = "";
    $("fkTujuan").value = "";
    isiPilihanBarang("fkBarang", true);
    $("fkBarang").value = barangId;
    isiRiwayatKeluar();
  };
}

function isiRiwayatKeluar() {
  var daftar = data.riwayatKeluar.slice().reverse().slice(0, 8);
  var html = "";
  for (var i = 0; i < daftar.length; i++) {
    var k = daftar[i];
    html += "<tr><td>" + esc(cariNamaBarang(k.barangId)) + "</td><td>" + k.jumlah + "</td><td>" + k.tanggal +
            "</td><td>" + (k.jam || "-") + "</td><td>" + esc(k.tujuan || "-") + "</td><td>" + esc(k.dicatatOleh || "-") + "</td></tr>";
  }
  $("tbodyKeluar").innerHTML = html;
  tampilTabelAtauKosong("tabelKeluar", "kosongKeluar", daftar.length > 0);
}

// ============================================
// HALAMAN: DATA BARANG (khusus Admin)
// ============================================
function initDataBarang() {
  var session = mulaiHalaman("barang");
  if (!session) return;

  isiTabelDataBarang();

  $("formBarang").onsubmit = function (e) {
    e.preventDefault();
    var nama = $("fbNama").value.trim();
    if (!nama) {
      tampilError("Nama barang wajib diisi");
      return;
    }
    if (namaBarangSudahAda(nama)) {
      tampilError("Nama barang sudah ada, gunakan nama lain");
      return;
    }
    if (!$("fbKategori").value.trim()) {
      tampilError("Kategori wajib diisi");
      return;
    }
    var salahMin = cekAngka($("fbMin").value, "Stok minimum");
    if (salahMin) {
      tampilError(salahMin);
      return;
    }
    tampilError("");

    data.barang.push({
      id: buatId(), nama: nama, kategori: $("fbKategori").value.trim(),
      satuan: $("fbSatuan").value.trim() || "kg", stokMinimum: parseFloat($("fbMin").value)
    });
    simpanData(data);
    this.reset();
    isiTabelDataBarang();
  };

  $("tbodyBarang").onclick = function (e) {
    if (e.target.getAttribute("data-aksi") !== "hapusBarang") return;
    var idHapus = e.target.getAttribute("data-id");
    if (!confirm("Hapus barang ini beserta riwayat batch masuknya?")) return;
    data.barang = data.barang.filter(function (x) { return x.id !== idHapus; });
    data.batchMasuk = data.batchMasuk.filter(function (x) { return x.barangId !== idHapus; });
    simpanData(data);
    isiTabelDataBarang();
  };
}

function isiTabelDataBarang() {
  var html = "";
  for (var i = 0; i < data.barang.length; i++) {
    var b = data.barang[i];
    var stok = hitungStok(b.id);
    var tandaStok = stok < b.stokMinimum ? '<span class="badge badge-danger">' + stok + "</span>" : stok;
    html += "<tr><td>" + esc(b.nama) + "</td><td>" + esc(b.kategori) + "</td><td>" + esc(b.satuan) + "</td><td>" +
            tandaStok + "</td><td>" + b.stokMinimum + '</td><td><button type="button" class="btn-aksi btn-hapus" ' +
            'data-aksi="hapusBarang" data-id="' + b.id + '">Hapus</button></td></tr>';
  }
  $("tbodyBarang").innerHTML = html;
  tampilTabelAtauKosong("tabelBarang", "kosongBarang", data.barang.length > 0);
}

// ============================================
// HALAMAN: LAPORAN (khusus Admin)
// ============================================
function initLaporan() {
  var session = mulaiHalaman("laporan");
  if (!session) return;

  var html = "";
  for (var i = 0; i < data.barang.length; i++) {
    var b = data.barang[i];
    var stok = hitungStok(b.id);
    var status = stok < b.stokMinimum ? '<span class="badge badge-danger">Menipis</span>' : '<span class="badge badge-ok">Aman</span>';
    html += "<tr><td>" + esc(b.nama) + "</td><td>" + stok + "</td><td>" + esc(b.satuan) + "</td><td>" + status + "</td></tr>";
  }
  $("tbodyStok").innerHTML = html;

  var semua = [];
  for (var j = 0; j < data.batchMasuk.length; j++) {
    var m = data.batchMasuk[j];
    semua.push({ tanggal: m.tanggal, jam: m.jam, tipe: "Masuk", barang: cariNamaBarang(m.barangId), jumlah: m.jumlahAwal, ket: m.pemasok || "-", oleh: m.dicatatOleh || "-" });
  }
  for (var k = 0; k < data.riwayatKeluar.length; k++) {
    var r = data.riwayatKeluar[k];
    semua.push({ tanggal: r.tanggal, jam: r.jam, tipe: "Keluar", barang: cariNamaBarang(r.barangId), jumlah: r.jumlah, ket: r.tujuan || "-", oleh: r.dicatatOleh || "-" });
  }
  semua.sort(function (a, b) { return waktuTransaksi(b).localeCompare(waktuTransaksi(a)); });

  html = "";
  for (var n = 0; n < semua.length; n++) {
    var t = semua[n];
    var tanda = t.tipe === "Masuk" ? '<span class="badge badge-ok">Masuk</span>' : '<span class="badge badge-info">Keluar</span>';
    html += "<tr><td>" + t.tanggal + "</td><td>" + (t.jam || "-") + "</td><td>" + tanda + "</td><td>" + esc(t.barang) + "</td><td>" + t.jumlah +
            "</td><td>" + esc(t.ket) + "</td><td>" + esc(t.oleh) + "</td></tr>";
  }
  $("tbodyTransaksi").innerHTML = html;
  tampilTabelAtauKosong("tabelTransaksi", "kosongTransaksi", semua.length > 0);
}

// ============================================
// HALAMAN: AKUN (khusus Admin)
// ============================================
function initAkun() {
  var session = mulaiHalaman("akun");
  if (!session) return;

  isiTabelAkun();
  pasangTombolLihat("faPassword", "btnLihatPassAkun");

  $("formAkun").onsubmit = function (e) {
    e.preventDefault();
    var nama = $("faNama").value.trim();
    var username = $("faUsername").value.trim();
    var password = $("faPassword").value;

    if (!nama || !username || !password) {
      tampilError("Semua kolom wajib diisi");
      return;
    }
    for (var i = 0; i < data.users.length; i++) {
      if (data.users[i].username === username) {
        tampilError("Username sudah digunakan");
        return;
      }
    }
    tampilError("");

    data.users.push({ username: username, password: password, nama: nama, peran: $("faPeran").value });
    simpanData(data);
    this.reset();
    sembunyikanPassword("faPassword", "btnLihatPassAkun");
    isiTabelAkun();
  };

  $("tbodyAkun").onclick = function (e) {
    if (e.target.getAttribute("data-aksi") !== "hapusUser") return;
    var usernameHapus = e.target.getAttribute("data-user");
    if (!confirm("Hapus akun " + usernameHapus + "?")) return;
    data.users = data.users.filter(function (x) { return x.username !== usernameHapus; });
    simpanData(data);
    isiTabelAkun();
  };
}

function isiTabelAkun() {
  var jumlahAdmin = data.users.filter(function (x) { return x.peran === "admin"; }).length;
  var html = "";
  for (var i = 0; i < data.users.length; i++) {
    var u = data.users[i];
    var tandaPeran = u.peran === "admin" ? '<span class="badge">Admin</span>' : '<span class="badge badge-ok">Petugas Gudang</span>';
    var adminTerakhir = u.peran === "admin" && jumlahAdmin <= 1;
    var tombol = adminTerakhir ? "" : '<button type="button" class="btn-aksi btn-hapus" data-aksi="hapusUser" data-user="' + esc(u.username) + '">Hapus</button>';
    html += "<tr><td>" + esc(u.nama) + "</td><td>" + esc(u.username) + "</td><td>" + tandaPeran + "</td><td>" + tombol + "</td></tr>";
  }
  $("tbodyAkun").innerHTML = html;
}
