import { babel } from '@rollup/plugin-babel';
import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import postcss from 'rollup-plugin-postcss';

export default {
  input: 'full.js',
  output: {
    file: 'dist/smm.full.umd.min.js',
    format: 'umd',
    name: 'SimpleMindMap',
    sourcemap: false
  },
  plugins: [
    nodeResolve(),
    commonjs(),
    json(),
    postcss({
      extract: 'simpleMindMap.css',
      minimize: true,
    }),
    babel({
      babelHelpers: 'bundled',
      exclude: 'node_modules/**',
    }),
    terser(),
  ],
};
