import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],  // 👈 starting point of your package
  format: ['cjs', 'esm'],   // 👈 build for both CommonJS (Node.js require) and ESM (import/export)
  dts: true,                // 👈 generate .d.ts type declaration files
  clean: true,              // 👈 remove old build files in dist before building
  sourcemap: true,          // 👈 generate source maps (helps debugging original TS code)
  minify: true,             // 👈 compress/minify the output
  treeshake: true,          // 👈 remove unused code
  splitting: false,         // 👈 disable code splitting (you want a single file for a library)
  outDir: 'dist',           // 👈 output directory for build artifacts
});
