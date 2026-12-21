import { readFileSync } from 'node:fs'
import commonjs from '@rollup/plugin-commonjs'
import { nodeResolve } from '@rollup/plugin-node-resolve'
import { format } from 'prettier'

// Ajv's standalone validator includes small runtime helpers from both packages.
const notices = ['ajv', 'ajv-formats']
  .map((name) => `/*! ${name}\n${readFileSync(`node_modules/${name}/LICENSE`, 'utf8').trim()}\n*/`)
  .join('\n')

export default {
  input: 'build/report.js',
  output: { file: 'dist/index.js', format: 'es', banner: notices },
  plugins: [
    nodeResolve(),
    commonjs(),
    {
      name: 'format-bundle',
      async renderChunk(code) {
        return { code: await format(code, { parser: 'babel' }), map: null }
      },
    },
  ],
  onwarn(warning, warn) {
    if (warning.code === 'UNRESOLVED_IMPORT') throw new Error(warning.message)
    warn(warning)
  },
}
