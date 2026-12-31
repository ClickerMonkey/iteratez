import terser from '@rollup/plugin-terser';
import typescript from '@rollup/plugin-typescript';

// dist/iteratez.js: a minified ES5 UMD bundle. CommonJS gets the module's exports,
// AMD the named module "iteratez", and a plain <script> the global `iteratez`.
// Typings are written separately by `tsc -p tsconfig.build.json` (npm run build:types).
export default {
  input: 'src/index.ts',
  output: {
    file: 'dist/iteratez.js',
    format: 'umd',
    name: 'iteratez',
    amd: { id: 'iteratez' },
    exports: 'named',
    sourcemap: true,
  },
  // functions.ts and Iterate.ts import each other; nothing runs at load time across that cycle.
  onwarn(warning, warn) {
    if (warning.code !== 'CIRCULAR_DEPENDENCY') warn(warning);
  },
  plugins: [
    typescript({
      tsconfig: './tsconfig.build.json',
      declaration: false,
      declarationDir: undefined,
      noEmitOnError: true,
    }),
    terser({ ecma: 5, safari10: true }),
  ],
};
