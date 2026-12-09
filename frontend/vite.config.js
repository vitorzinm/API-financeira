import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/autenticacao": "http://localhost:3000",
      "/movimentacoes": "http://localhost:3000",
      "/usuarios": "http://localhost:3000",
    },
  },
});
