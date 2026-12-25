import { defineConfig } from "vite";
import fs from "node:fs";
export default defineConfig({
  base: "./",
  build: {
    chunkSizeWarningLimit: 800,
    copyPublicDir: false,
    rollupOptions: { output: { format: "iife" } },
  },
  plugins: [
    {
      name: "offline-entry",
      apply: "build",
      closeBundle() {
        fs.copyFileSync("public/hero.webp", "dist/hero.webp");
        fs.copyFileSync("public/piano.js", "dist/piano.js");
        fs.copyFileSync("public/favicon.svg", "dist/favicon.svg");
        let html = fs.readFileSync("dist/index.html", "utf8");
        html = html
          .replace(
            /<script type="module" crossorigin src="\.\/(.*?)"><\/script>/,
            (_, path) => '<script defer src="./' + path + '"></script>',
          )
          .replace('src="/piano.js"', 'src="./piano.js"')
          .replace('rel="stylesheet" crossorigin', 'rel="stylesheet"');
        fs.writeFileSync("dist/index.html", html);
      },
    },
  ],
});
