import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

/* The site's main navigation.

   Defining the links as data instead of hand-writing four <NavLink> blocks
   means the desktop bar and the mobile menu render from the SAME list. Add a
   page here once and it appears in both — no chance of them drifting apart.

   `end: true` on Home matters. By default a NavLink is "active" when the URL
   *starts with* its `to`, and every URL starts with "/", so Home would light
   up on every page. `end` forces an exact match.

   Projects deliberately does NOT have `end`, because we want the Projects link
   to stay highlighted while you're on /projects/7 (a project detail page). */
const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  // One piece of state: is the mobile dropdown open? `false` on first render.
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // useLocation() re-renders this component whenever the URL changes.
  const { pathname } = useLocation()

  /* Close the mobile menu on navigation.

     Without this, tapping "About" on a phone navigates but leaves the menu
     covering the page you just opened. The dependency array [pathname] means
     "run this only when the path actually changes". */
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    /* `sticky top-0` pins the bar as you scroll. `z-50` stacks it above page
       content so sections scroll underneath rather than over it.

       `bg-white/80 backdrop-blur-md` is the frosted-glass effect: 80% opaque
       white, with whatever is behind it blurred. It's what stops a pinned bar
       from looking like a heavy solid slab on a light page. */
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/80 backdrop-blur-md">
      {/* `relative` here is required — it's the positioning anchor for the
          absolutely-centred link group below. */}
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex h-20 max-w-6xl items-center justify-between px-6"
      >
        {/* ---- Brand / logo (left) ---- */}
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          {/* TODO: swap this mark for your logo once it's in
              src/assets/images/ — import it and use an <img> here. */}
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="m9 8-4 4 4 4" />
              <path d="m15 8 4 4-4 4" />
            </svg>
          </span>
          
          <span className="text-lg font-bold tracking-tight text-ink-900">
            Brian Richard
          </span>
        </Link>

        {/* ---- Desktop links (visually centred) ----
            To centre these on the PAGE rather than in the leftover space
            between logo and buttons, we take them out of the flex flow:
            `absolute left-1/2` puts their left edge at the midpoint, then
            `-translate-x-1/2` shifts them back by half their own width.
            That's the standard centring trick, and it keeps the links dead
            centre no matter how wide your name or buttons get.

            `hidden md:flex` = invisible on phones, visible from 768px up.
            This is Tailwind's mobile-first pattern: the unprefixed class is
            the small-screen default, prefixed classes override it above. */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              /* NavLink can take a FUNCTION for className instead of a string.
                 React Router calls it with { isActive }, so the current page's
                 link styles itself. This is the one thing NavLink does that a
                 plain Link doesn't. */
              className={({ isActive }) =>
                [
                  'text-sm transition-colors',
                  isActive
                    ? 'font-semibold text-brand-600'
                    : 'font-medium text-ink-500 hover:text-ink-900',
                ].join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* ---- Right-hand actions (desktop) ---- */}
        <div className="hidden items-center gap-5 md:flex">
          {/* Resume is a plain <a>, not a Link. Link is for in-app routes that
              React Router handles; this points at a real file in /public and
              needs a genuine browser request. */}
          <a
            href="/resume.pdf"
            download
            className="text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
          >
            Resume
          </a>
          <Link
            to="/contact"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/30 transition-colors hover:bg-brand-700"
          >
            Get in touch
          </Link>
        </div>

        {/* ---- Hamburger button (mobile only) ----
            aria-expanded and aria-controls tell screen readers that this
            button opens the panel below and whether it's currently open. */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="-mr-2 rounded-lg p-2 text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 md:hidden"
        >
          {/* Two icons, one shown at a time: X when open, bars when closed. */}
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* ---- Mobile dropdown panel ----
          `isMenuOpen && (...)` is conditional rendering: when isMenuOpen is
          false the whole expression is false and React renders nothing at all.
          The panel isn't hidden with CSS — it isn't in the DOM. */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-ink-100 bg-white md:hidden"
        >
          <div className="space-y-1 px-6 py-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  [
                    'block rounded-lg px-3 py-2.5 text-base transition-colors',
                    isActive
                      ? 'bg-brand-50 font-semibold text-brand-600'
                      : 'font-medium text-ink-600 hover:bg-ink-50 hover:text-ink-900',
                  ].join(' ')
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="flex items-center gap-3 pt-3">
              <a
                href="/resume.pdf"
                download
                className="flex-1 rounded-full border border-ink-200 px-4 py-2.5 text-center text-sm font-semibold text-ink-700"
              >
                Resume
              </a>
              <Link
                to="/contact"
                className="flex-1 rounded-full bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
