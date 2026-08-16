import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

/* The single entry point of the app. Vite loads this file from index.html.

   Three things are happening, outside-in:

   StrictMode    - a development-only wrapper. It deliberately runs some code
                   twice to surface bugs (like effects that aren't safe to run
                   more than once). It disappears in the production build.

   BrowserRouter - turns the browser URL into something React can read. It has
                   to sit ABOVE every component that uses routing, which is why
                   it lives here and not inside App. "Browser" means real URLs
                   (/projects) rather than hash URLs (/#/projects).

   App           - our own component, which declares which URL renders which
                   page.

   createRoot(...).render(...) attaches all of that to the <div id="root">
   in index.html. */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
