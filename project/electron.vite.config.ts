import { defineConfig } from 'electron-vite'
import { productName } from './package.json'

export default defineConfig({
  main: {},
  renderer: {
    build: { minify: true },
    plugins: [{
      // Vite emits the worker before it knows whether ExcelTools survives tree shaking.
      name: 'omit-unused-excel-worker',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        const chunks = Object.values(bundle).filter(file => file.type === 'chunk')
        for (const [id, file] of Object.entries(bundle)) {
          if (file.type !== 'asset' || !/^assets\/excel\.worker-[\w-]+\.js$/.test(id)) continue
          if (!file.originalFileNames.some(path => /(?:^|\/)(?:library|kitavilo-ui)\/dist\/assets\/excel\.worker-[\w-]+\.js$/.test(path))) continue
          const filename = id.slice(id.lastIndexOf('/') + 1)
          if (chunks.length && chunks.every(chunk => chunk.viteMetadata && !chunk.viteMetadata.importedAssets.has(id)
            && !chunk.code.includes(filename))) delete bundle[id]
        }
      }
    }],
    define: { __APP_TITLE__: JSON.stringify(productName) },
    resolve: { dedupe: ['react', 'react-dom'] }
  }
})
