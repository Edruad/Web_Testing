// Simpan & baca data dari localStorage.
// Key sama dengan versi HTML lama, jadi data lama tetap kebaca.
import { buatDataAwal } from "../data/dataAwal";

export const DATA_KEY = "hjl_inventori_data_v2";
export const SESSION_KEY = "hjl_inventori_session";

export function simpanData(d) {
  localStorage.setItem(DATA_KEY, JSON.stringify(d));
}

export function loadData() {
  const simpanan = localStorage.getItem(DATA_KEY);
  if (simpanan) {
    try {
      return JSON.parse(simpanan);
    } catch {
      return buatDataAwal();
    }
  }
  const baru = buatDataAwal();
  simpanData(baru);
  return baru;
}

// ---------- SESSION LOGIN ----------
export function getSession() {
  const s = localStorage.getItem(SESSION_KEY);
  if (!s) return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}
export function setSession(akun) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(akun));
}
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
