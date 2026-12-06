import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/jcef.ts',
      formats: ['iife'],
      name: 'CaseHubStepViewer',
      fileName: () => 'jcef-bundle.js',
    },
    outDir: 'dist',
    emptyOutDir: false,
    rollupOptions: {
      external: [/^node:/],
      output: {
        inlineDynamicImports: true,
        globals: {
          'node:fs': '{}',
          'node:path': '{}',
        },
      },
    },
  },
  esbuild: {
    target: 'es2022',
    tsconfigRaw: {
      compilerOptions: {
        experimentalDecorators: true,
        useDefineForClassFields: false,
      },
    },
  },
});
