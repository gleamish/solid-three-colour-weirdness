// import topLevelAwait from "vite-plugin-top-level-await"
// import devtools from "solid-devtools/vite"
// import tailwindcss from "@tailwindcss/vite"
import solidPlugin from "vite-plugin-solid"
// import solidSvg from "vite-plugin-solid-svg"
// import glsl from "vite-plugin-glsl"
import deno from "@deno/vite-plugin"
// import wasm from "vite-plugin-wasm"
import { defineConfig } from "vite"
import * as path from "@std/path"

export default defineConfig({
  plugins: [
    deno(),
    // glsl(),
    // @ts-ignore the wasm plugin is definitely callable!
    // wasm(),
    // devtools({
    //   /* features options - all disabled by default */
    //   autoname: true, // e.g. enable autoname
    //   locator: {
    //     targetIDE: "vscode",
    //     key: "Ctrl",
    //     jsxLocation: true,
    //     componentLocation: true,
    //   },
    // }),
    solidPlugin(),
    // solidSvg(),
    // tailwindcss(),
  ],
  // publicDir: "../assets",
  server: {
    port: 5173,
    fs: {
      // Allow serving files from one level up to the project root
      // this is how we access ./assets and how we can bundle workspace members
      allow: [".."],
    },
  },
  build: {
    target: "es2022",
  },
  resolve: {
    alias: {
      three: path.resolve(import.meta.dirname, "../node_modules/three"),
    },
  },
  optimizeDeps: {
    // include: ["@codemirror/state", "@codemirror/view", "*.wasm"],
    exclude: ["three"],
    rollupOptions: {
      jsx: "preserve",
    },
  },
})
