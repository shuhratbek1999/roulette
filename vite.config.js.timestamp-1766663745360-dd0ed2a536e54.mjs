// vite.config.js
import { defineConfig } from "file:///C:/Users/user/Desktop/Roulette/node_modules/vite/dist/node/index.js";
import react from "file:///C:/Users/user/Desktop/Roulette/node_modules/@vitejs/plugin-react/dist/index.mjs";
import tailwindcss from "file:///C:/Users/user/Desktop/Roulette/node_modules/@tailwindcss/vite/dist/index.mjs";
import path from "path";
var __vite_injected_original_dirname = "C:\\Users\\user\\Desktop\\Roulette";
var vite_config_default = defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__vite_injected_original_dirname, "./src")
    }
  }
});
export {
  vite_config_default as default
};

