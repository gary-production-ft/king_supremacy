import { defineConfig, type PluginOption } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { visualizer } from 'rollup-plugin-visualizer';
import { fileURLToPath, URL } from 'node:url';

const analyzeBundle = process.env['ANALYZE'] === 'true';

const plugins: PluginOption[] = [react(), tailwindcss()];

if (analyzeBundle) {
  plugins.push(
    visualizer({
      filename: 'docs/qa/bundle-stats.html',
      gzipSize: true,
      brotliSize: true,
      open: false,
    }) as PluginOption,
  );
}

export default defineConfig({
  plugins,
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) {
            return 'three-vendor';
          }
          if (id.includes('node_modules/gsap')) {
            return 'gsap-vendor';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'motion-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
