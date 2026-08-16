import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

/* The shell that every page renders inside.

   <Outlet /> is the hole in the middle. React Router looks at the current URL,
   finds the matching child route from App.jsx, and renders that page component
   right there. Navbar and Footer sit outside the hole, so they persist across
   navigation and never remount.

   The flex column + `flex-1` on <main> is a sticky-footer layout: on a short
   page (like a 404) <main> stretches to fill the leftover space, so the footer
   is pushed to the bottom of the viewport instead of floating mid-screen. */
export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink-700 antialiased">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      
      <div className="border-t border-ink-200 px-6 py-6 text-sm text-ink-500">
        <div class="py-6 border-t border-ink-800/70">
         <div class="flex flex-col items-center justify-between gap-3 text-xs text-ink-500 md:flex-row">
          <p>© 2026 Brian Richard. All rights reserved.</p>
           <p>Designer · Engineer · Developer</p>
          </div>
        </div>
      </div>
    </div>
  )
}
