import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
import fs from "fs";

const outDir = path.resolve(__dirname, "../dist");

// publicDir is "img", so files in public/ (robots.txt, sitemap.xml) are copied manually
function copyPublicFiles() {
  return {
    name: "copy-public-files",
    apply: "build",
    closeBundle() {
      const publicDir = path.resolve(__dirname, "public");
      for (const file of fs.readdirSync(publicDir)) {
        fs.copyFileSync(path.join(publicDir, file), path.join(outDir, file));
      }
    },
  };
}

export default defineConfig({
  plugins: [vue(), copyPublicFiles()],
  build: {
    outDir,
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
  publicDir: 'img',
});
