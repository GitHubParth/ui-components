import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import dts from 'vite-plugin-dts'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = import.meta.dirname

/** Ships the theme file as written: Tailwind compiles it in the consumer's own build. */
const emitStyles = (): Plugin => ({
  name: 'emit-styles',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'styles.css', source: readFileSync(resolve(root, 'src/styles.css'), 'utf8') })
  },
})

// `vite` (dev) and `vite build --mode docs` serve the documentation site.
// Plain `vite build` emits the library.
export default defineConfig(({ command, mode }) => {
  const isLibrary = command === 'build' && mode !== 'docs'

  return {
    // Relative URLs, so the docs can be hosted under any path.
    base: mode === 'docs' ? './' : '/',
    plugins: [
      react(),
      tailwindcss(),
      isLibrary && emitStyles(),
      isLibrary &&
        dts({
          tsconfigPath: './tsconfig.app.json',
          include: ['src/index.ts', 'src/formik.ts', 'src/components/**/*'],
        }),
    ],
    resolve: {
      alias: [
        { find: /^@thepadhiar\/ui-components$/, replacement: resolve(root, 'src/index.ts') },
        { find: /^@thepadhiar\/ui-components\/formik$/, replacement: resolve(root, 'src/formik.ts') },
      ],
    },
    publicDir: isLibrary ? false : 'public',
    build: isLibrary
      ? {
          lib: {
            // Two entries: only `formik` may import the optional formik package.
            entry: { index: resolve(root, 'src/index.ts'), formik: resolve(root, 'src/formik.ts') },
            formats: ['es', 'cjs'],
          },
          rollupOptions: {
            external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react', 'formik', 'tailwind-merge'],
            // The components use state and effects, so React Server Components need this marker.
            output: { banner: "'use client';" },
          },
          sourcemap: true,
        }
      : { outDir: 'docs-dist' },
  }
})
