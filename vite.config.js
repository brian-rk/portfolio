import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Two plugins, that's the whole build config.
//   react()      -> compiles JSX and enables Fast Refresh (edit a file, browser updates
//                   without a full reload and without losing component state)
//   tailwindcss() -> scans your .jsx files for class names and generates only the CSS
//                   you actually used. This is Tailwind v4, which is configured through
//                   the CSS file (src/index.css), not a tailwind.config.js.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
