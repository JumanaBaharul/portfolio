import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
// JS and CSS are inlined. Serve the PDF and images alongside index.html.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
})
