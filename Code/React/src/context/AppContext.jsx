import { createContext, useCallback, useContext, useRef, useState } from "react";
import { clearSession, getSession, loadData, setSession, simpanData } from "../utils";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [data, setData] = useState(loadData);
  const [session, setSessionState] = useState(getSession);
  const dataRef = useRef(data);

  // Ubah data: salin dulu, jalankan fungsi perubahan, simpan ke localStorage, lalu render ulang
  const ubahData = useCallback((fungsiUbah) => {
    const baru = structuredClone(dataRef.current);
    fungsiUbah(baru);
    dataRef.current = baru;
    simpanData(baru);
    setData(baru);
  }, []);

  // Return true kalau login berhasil
  const login = useCallback((username, password) => {
    const user = dataRef.current.users.find(
      (u) => u.username === username && u.password === password
    );
    if (!user) return false;
    const akun = { username: user.username, nama: user.nama, peran: user.peran };
    setSession(akun);
    setSessionState(akun);
    return true;
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setSessionState(null);
  }, []);

  return (
    <AppContext.Provider value={{ data, session, ubahData, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
