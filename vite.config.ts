import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { defineConfig } from "vite";
import viteCompression from "vite-plugin-compression";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isDev = command === "serve";
  const isProd = mode === "production";

  return {
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
      }),
      tailwindcss(),
      react(),
      VitePWA({
        injectRegister: "auto",
        registerType: "prompt",
        manifest: {
          id: "/",
          name: "Swearit Dashboard",
          short_name: "Swearit",
          start_url: "/",
          scope: "/",
          theme_color: "#0DA8C1",
          background_color: "#F1F7FF",
          description: "Dashboard for Swearit",
          orientation: "any",
          display: "standalone",
          lang: "en-GB",
          icons: [
            {
              src: "icon512_rounded.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "icon512_maskable.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
          screenshots: [
            {
              src: "logo.png",
              sizes: "512x512",
              type: "image/png",
              form_factor: "wide",
            },
            {
              src: "logo.png",
              sizes: "512x512",
              type: "image/png",
            },
          ],
        },
        workbox: {
          clientsClaim: true,
          skipWaiting: false,
          cleanupOutdatedCaches: true,
        },
        // workbox: {
        //   globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
        // },
      }),
      ...(isProd
        ? [
            viteCompression({
              algorithm: "gzip",
              threshold: 10_240,
              deleteOriginFile: false,
            }),
            viteCompression({
              algorithm: "brotliCompress",
              ext: ".br",
              threshold: 10_240,
              deleteOriginFile: false,
            }),
          ]
        : []),
    ].filter(Boolean),
    resolve: {
      alias: {
        "~": path.resolve(__dirname, "src"),
        "@": path.resolve(__dirname, "src"),
      },
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "@tanstack/react-query",
        "tailwindcss",
        "js-cookie",
        "framer-motion",
        "zustand",
        "dayjs",
        "axios",
        "react-icons",
      ],
      force: isDev,
    },
    esbuild: {
      // Remove console.log and debugger in production
      drop: isProd ? ["console", "debugger"] : [],
      // Minify more aggressively in production
      minifyIdentifiers: isProd,
      minifySyntax: isProd,
      minifyWhitespace: isProd,
    },
    build: {
      // Optimize build for production
      minify: isProd ? "esbuild" : false,
      sourcemap: isDev ? "inline" : false,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom"],
            query: ["@tanstack/react-query", "@tanstack/react-router"],
            utils: ["axios", "dayjs", "js-cookie", "zustand"],
          },
        },
      },
      // chunkSizeWarningLimit: isProd ? 1250 : 2000,
    },
    server: {
      port: 4110,
      open: true,
      hmr: {
        overlay: true,
      },
      fs: {
        strict: false,
      },
    },
    preview: {
      port: 4002,
      open: true,
    },
  };
});
