import { Link } from 'react-router-dom'
import heroImage from '../assets/images/hero.jpeg'

export default function Home() {
  return (

    <section className="bg-linear-to-b from-white to-brand-50/60">
      {/* The two-column grid. On phones it's one column (text, then image);
          `lg:grid-cols-2` splits it side-by-side from 1024px up.
          `items-stretch` makes both columns the same height, which is what
          lets the left column push its paragraph down to align with the
          bottom of the image. */}
      <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* ---------------- Left column: the pitch ---------------- */}
        {/* `justify-between` pins the heading to the top and the
            paragraph+button group to the bottom of the column. That vertical
            split is what gives the reference design its confident, airy feel
            — the big empty middle is deliberate, not a mistake. */}
        <div className="flex flex-col justify-between gap-12">
          
          <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            Building thoughtful software,{' '}
            {/* The accent phrase. A <span> is used rather than a separate
                element so it flows inline and wraps naturally with the rest
                of the sentence. */}
            <span className="text-brand-600">every day</span>
          </h1>

          <div className="max-w-md">
            {/* TODO: replace with your own two-line summary. Keep it short —
                the hero paragraph is a hook, not a biography. The full story
                belongs on the About page. */}
            <p className="text-sm leading-relaxed text-ink-500">
              I design and build web applications end to end, from the
              interface down to the database. Currently open to internships,
              freelance work, and interesting collaborations.
            </p>

            <Link
              to="/projects"
              className="mt-8 inline-block rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
            >
              Explore my work
            </Link>
          </div>
        </div>

        {/* ---------------- Right column: the image ---------------- */}
        {/* Fixed heights (not an aspect ratio) so the card is a predictable
            size on every screen, and so the left column has something
            definite to stretch against. */}
        <div className="h-80 sm:h-104 lg:h-136">
          {/* Ternary: real image if you've provided one, placeholder if not.
              Both branches fill the same box, so swapping them changes
              nothing about the layout. */}
          {heroImage ? (
            <img
              src={heroImage}
              
              alt="Portrait of Brian Richard"
              /* object-cover crops the image to fill the box without
                 squashing it — the same behaviour as a CSS background-size:
                 cover. Without it, a portrait photo in a wide box gets
                 stretched. */
              className="h-full w-full rounded-3xl object-cover shadow-xl shadow-ink-900/10"
            />
          ) : (
            <ImagePlaceholder />
          )}
        </div>
      </div>
    </section>
  )
}


function ImagePlaceholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-ink-200 bg-ink-50 text-center">
      <svg
        className="h-10 w-10 text-ink-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <p className="mt-4 text-sm font-medium text-ink-500"> image here</p>
      <p className="mt-1 px-6 text-xs text-ink-400">
        Adding to src/assets/images/hero.jpeg will replace this placeholder.
      </p>
    </div>
  )
}
