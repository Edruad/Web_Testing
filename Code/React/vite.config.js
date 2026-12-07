import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tailwind dijalankan lewat CLI (npm run css), hasilnya src/tailwind-output.css
export default defineConfig({
  base: "./",
  plugins: [react()],
});
