// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import path from "path";

// export default defineConfig({
//   plugins: [react()],
//   base: "/",
//   server: {
//     host: "0.0.0.0",
//     port: 5000,
//     allowedHosts: ["localhost", ".replit.dev", ".repl.co"],
//   },
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//       "@assets": path.resolve(__dirname, "./attached_assets"),
//     },
//   },
// });

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react()],
  // esbuild: {
  //   loader: 'jsx',
  //   include: /src\/.*\.[jt]sx?$/,
  //   exclude: []
  // },
  // optimizeDeps: {
  //   esbuildOptions: {
  //     loader: {
  //       '.js': 'jsx',
  //       '.ts': 'tsx'
  //     }
  //   }
  // },
  build: {
    sourcemap: false,
  },
});
