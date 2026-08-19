/* Icons from react-icons' "Fi" set — Feather Icons (feathericons.com).
   Feather is a consistent outline set drawn on a 24px grid with a uniform
   stroke, which sits better with a monochrome design than solid brand marks.
   Note that Feather includes GitHub and LinkedIn, so all five icons here come
   from the same family and share the same visual weight. */
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin } from 'react-icons/fi'

/* ---------------------------------------------------------------------------
   DATA
   Same pattern as NAV_LINKS and SKILL_GROUPS: describe the content as data,
   then render it with one loop. Adding a sixth contact method means adding one
   object here — the JSX never changes.

   Each entry carries:
     label    - the small caption above the value
     value    - what the visitor reads
     href     - where it goes, or omitted if it isn't a link (Location)
     external - true for links that leave the site, which need extra attributes
--------------------------------------------------------------------------- */
const CONTACT_METHODS = [
  {
    label: 'Email',
    value: 'kimwagabrian@gmail.com',
    // `mailto:` opens the visitor's email app with your address filled in.
    href: 'mailto:kimwagabrian@gmail.com',
    Icon: FiMail,
  },
  {
    label: 'Phone',
    // Spaced out for readability; the href keeps the unspaced form.
    value: '+255 678 394 168',
    // `tel:` makes this tappable on a phone — one tap starts the call.
    href: 'tel:+255678394168',
    Icon: FiPhone,
  },
  {
    label: 'LinkedIn',
    // Showing the handle rather than the full URL — the raw link is long
    // enough to wrap awkwardly inside a card.
    value: 'brian-kimwaga',
    href: 'https://www.linkedin.com/in/brian-kimwaga-788261293',
    Icon: FiLinkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/brian-rk',
    href: 'https://github.com/brian-rk',
    Icon: FiGithub,
    external: true,
  },
  {
    label: 'Location',
    value: 'Dar es Salaam, Tanzania',
    // No href — this is information, not a destination.
    Icon: FiMapPin,
  },
]

export default function Contact() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* ---- Heading ---- */}
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
            Get in touch
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-500">
            Whether it&apos;s an internship, freelance work or just a question
            about something I&apos;ve built — any of these will reach me.
          </p>
        </div>

        {/* ---- The grid of contact cards ----
            `auto-rows-fr` is what actually guarantees equal-size cards. Without
            it, each row is only as tall as its own tallest card, so a row
            containing a two-line value would be taller than the next row.
            `fr` forces every row to share the height equally, and `h-full` on
            each card makes it fill the cell it's given. */}
        <div className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACT_METHODS.map((method) => (
            <ContactCard key={method.label} {...method} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------------------
   A single card
--------------------------------------------------------------------------- */

function ContactCard({ label, value, href, Icon, external }) {
  // Everything inside the card is identical whether or not it's a link, so
  // build it once and wrap it differently below.
  const content = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-wider text-ink-400">
          {label}
        </span>
        {/* `break-words` stops a long value from spilling out of the card;
            `min-w-0` on the parent is what lets it wrap at all, since flex
            children refuse to shrink below their content width by default. */}
        <span className="mt-1 block break-words text-sm font-medium text-ink-900">
          {value}
        </span>
      </span>
    </>
  )

  const classes =
    'group flex h-full items-center gap-4 rounded-2xl border border-ink-200 bg-white p-5 transition-colors'

  // Location has no href, so it renders as a plain div. Making it a link with
  // href="#" would be worse than useless: screen readers would announce it as
  // a link, and clicking it would jump the page to the top.
  if (!href) {
    return <div className={classes}>{content}</div>
  }

  return (
    <a
      href={href}
      /* External links open in a new tab. `rel="noopener noreferrer"` is a
         security measure: without `noopener`, the page you open gets a
         reference back to yours via window.opener and can redirect it
         somewhere malicious. mailto: and tel: stay in the same tab — they
         hand off to another app rather than navigating anywhere. */
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${classes} hover:border-ink-400 hover:bg-ink-50`}
    >
      {content}
    </a>
  )
}
