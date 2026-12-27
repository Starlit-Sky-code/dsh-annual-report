#!/usr/bin/env node
import { build, context } from 'esbuild'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { mkdir } from 'node:fs/promises'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const watch = process.argv.includes('--watch')

const hostOptions = {
  entryPoints: [path.join(root, 'src/host/index.ts')],
  bundle: true,
  outfile: path.join(root, 'dist/index.js'),
  platform: 'node',
  format: 'esm',
  target: 'node22',
  sourcemap: false,
  packages: 'bundle',
  external: [
    'node:*',
    'fs',
    'fs/promises',
    'path',
    'os',
    'crypto',
    'url',
    'http',
    'https',
    'util',
    'stream',
    'events',
    'zlib',
  ],
  logLevel: 'info',
}

const clientOptions = {
  entryPoints: [path.join(root, 'src/client/index.tsx')],
  bundle: true,
  outfile: path.join(root, 'client.js'),
  platform: 'browser',
  format: 'cjs',
  target: ['es2020'],
  external: ['react', 'react-dom'],
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.webp': 'dataurl', '.svg': 'dataurl', '.woff2': 'dataurl' },
  minify: false,
  sourcemap: false,
  banner: {
    js: "window.__ModuleLoader__.load({ id: 'dsh-annual-report', factory(require) {\nvar module = { exports: {} }; var exports = module.exports;",
  },
  footer: {
    js: 'return module.exports;\n} });',
  },
  logLevel: 'info',
}

async function run() {
  await mkdir(path.join(root, 'dist'), { recursive: true })
  if (watch) {
    const hostCtx = await context(hostOptions)
    const clientCtx = await context(clientOptions)
    await hostCtx.watch()
    await clientCtx.watch()
    console.log('dsh-annual-report: watching src/host and src/client')
    return
  }
  await Promise.all([build(hostOptions), build(clientOptions)])
  console.log('dsh-annual-report: built dist/index.js and client.js')
}

run().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
