// vite.config.ts

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      // Esta configuración permite al servidor de Vite acceder a todos los archivos
      // en la carpeta del proyecto, solucionando el error 403 Forbidden.
      allow: ["."],
    },
  },
});
