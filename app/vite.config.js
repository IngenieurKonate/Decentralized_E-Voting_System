import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Attend la fin de l'écriture d'un fichier. Sinon, le site peut le lire vide et rester blanc
    watch: { awaitWriteFinish: { stabilityThreshold: 100, pollInterval: 20 } },
  },
});
