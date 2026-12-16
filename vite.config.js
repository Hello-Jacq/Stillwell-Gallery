import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Keep browser requests on our origin. public/_redirects does this on Netlify.
const proxy = {
  '^/museum-search(\\?|$)': {
    target: 'https://openaccess-api.clevelandart.org',
    changeOrigin: true,
    rewrite: (path) => path.replace('/museum-search', '/api/artworks/'),
  },
}
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: { proxy },
  preview: { proxy },
})
