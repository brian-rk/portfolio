import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Contact from './pages/Contact.jsx'

/* App is the routing table for the whole site — the one place that answers
   "which URL shows which page?".

   Note the nesting. The outer <Route element={<MainLayout />}> has no `path`,
   so it matches everything. That makes it a LAYOUT ROUTE: every child below it
   renders *inside* MainLayout, which is how the Navbar and Footer end up on
   every page without being imported five times.

   The `:id` in "/projects/:id" is a URL parameter. Visiting /projects/7 will
   render ProjectDetail, and inside that component useParams() gives us
   { id: "7" }. That's how one component serves every project.

   The last route, path="*", is the catch-all. Without it, a typo in the URL
   renders a blank white page with no explanation. */
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

/* Small enough to live here rather than earn its own file. */
function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="text-sm font-semibold tracking-widest text-brand-600">404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink-900">
        Page not found
      </h1>
      <p className="mt-4 text-ink-600">
        That page doesn&rsquo;t exist. Try the navigation above.
      </p>
    </div>
  )
}
