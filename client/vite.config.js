import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const isProduction = env.VITE_APP_ENV === "production";

  return {

    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],

    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },

    build: {
      target: "esnext",
      minify: isProduction ? "terser" : false,

      terserOptions: {
        compress: {
          drop_debugger: true,
          drop_console: isProduction,
          passes: 2,
        },
        mangle: true,
        format: {
          comments: false,
        },
      },

      assetsDir: "chunks",

      rolldownOptions: {
        output: {
          entryFileNames: `chunks/[hash:21]-${Date.now()}.js`,
          chunkFileNames: "chunks/[hash:21].js",
          assetFileNames: "chunks/[hash:21].[ext]",
        },
      },
    },
  };
});
