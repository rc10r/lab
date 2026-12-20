import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Everything — code, styles, model weights — in one index.html.
export default defineConfig({ base: './', plugins: [viteSingleFile()] })
