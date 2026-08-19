/* Brand logos come from react-icons' "Si" set (Simple Icons). Vite tree-shakes
   this, so only the eleven icons named below end up in the bundle — not the
   thousands the package contains. */
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiGithub,
} from 'react-icons/si'

/* ---------------------------------------------------------------------------
   DATA
   Both sections below are driven by these two arrays rather than hand-written
   markup. Same idea as NAV_LINKS in the Navbar: to add a school or a
   technology you edit the list, not the JSX. The rendering code never changes.
--------------------------------------------------------------------------- */

const EDUCATION = [
  {
    level: 'Primary',
    school: 'St Florence Academy',
    years: '2009 – 2016',
    type: 'school',
  },
  {
    level: 'O-Level',
    school: 'Centenial Christian Seminary',
    years: '2017 – 2020',
    type: 'school',
  },
  {
    level: 'A-Level',
    school: 'Ahmes Secondary School',
    years: '2021 – 2023',
    type: 'school',
  },
  {
    level: 'University',
    school: 'University of Dar es Salaam',
    years: '2023 – 2027',
    type: 'university',
    current: true, // drives the "Current" badge
  },
]

const SKILL_GROUPS = [
  {
    group: 'Front-end',
    skills: [
      { name: 'React', Icon: SiReact, color: 'text-[#61DAFB]' },
      { name: 'Next.js', Icon: SiNextdotjs, color: 'text-ink-900' },
      { name: 'JavaScript', Icon: SiJavascript, color: 'text-[#F7DF1E]' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: 'text-[#06B6D4]' },
      { name: 'TypeScript', Icon: SiTypescript, color: 'text-[#3178C6]' },
    ],
  },
  {
    group: 'Back-end',
    skills: [
      { name: 'Node.js', Icon: SiNodedotjs, color: 'text-[#5FA04E]' },
      { name: 'Express', Icon: SiExpress, color: 'text-ink-900' },
    ],
  },
  {
    group: 'Database',
    skills: [
      { name: 'PostgreSQL', Icon: SiPostgresql, color: 'text-[#4169E1]' },
      { name: 'MySQL', Icon: SiMysql, color: 'text-[#4479A1]' },
    ],
  },
  {
    group: 'DevOps & Tools',
    skills: [
      { name: 'Git', Icon: SiGit, color: 'text-[#F05032]' },
      { name: 'GitHub', Icon: SiGithub, color: 'text-ink-900' },
    ],
  },
]

/* ---------------------------------------------------------------------------
   PAGE
--------------------------------------------------------------------------- */

export default function About() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* ---- Intro ----
            Capped at max-w-3xl and centred. Long lines are genuinely harder to
            read — around 65-75 characters per line is the comfortable range,
            which is what this width gives you. */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Inverted from the hero: here the important half is the phrase in
              the span, so the lead-in "I'm a" is the part that drops back to
              grey and the emphasis stays black. Same technique, opposite way
              round — contrast by weight rather than by hue. */}
          <h1 className="text-4xl font-bold tracking-tight text-ink-400">
            I&apos;m a{' '}
            <span className="text-ink-900">passionate full-stack developer</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-ink-500">
            Currently studying Computer Engineering &amp; IT at the University
            of Dar es Salaam (UDSM) with 6 months of experience in building web
            applications. I am currently working on learning machine learning
            &amp; AI and its applications to modern software solutions, with the
            goal of becoming a well-rounded Computer Engineer capable of
            designing, building, and securing technology from the user interface
            to the underlying infrastructure. I love turning complex problems
            into simple, beautiful, and intuitive solutions — and when I&apos;m
            not coding, you&apos;ll find me exploring new technologies,
            contributing to open-source projects, or sharing my knowledge
            through technical writing.
          </p>
        </div>

       
        <h2 className="mt-20 text-center text-3xl font-bold tracking-tight text-brand-600">
          EDUCATION AND SKILLS
        </h2>

        {/* ---- The two columns ----
            One column on phones, side by side from 1024px up. `items-start`
            stops the shorter card being stretched to match the taller one, so
            each card ends where its own content ends. */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <Education />
          <Skills />
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------------------
   EDUCATION — a vertical timeline
--------------------------------------------------------------------------- */

function Education() {
  return (
    <div className="rounded-3xl border border-ink-200 bg-white p-7 sm:p-9">
      <h3 className="text-xl font-bold tracking-tight text-ink-900">
        Education
      </h3>

      {/* <ol> rather than <div>: this is an ordered sequence and the order
          carries meaning. Screen readers announce it as a numbered list. */}
      <ol className="mt-7">
        {EDUCATION.map((item, index) => {
          // The final entry must not draw a connector line beneath its icon,
          // or the timeline dangles off the bottom of the card.
          const isLast = index === EDUCATION.length - 1

          return (
            <li key={item.school} className="flex gap-4">
              {/* Left rail: the icon, plus the line joining it to the next
                  entry. `flex-1` makes that line stretch to whatever height
                  the text beside it needs, so the timeline stays connected
                  even when a school name wraps onto two lines. */}
              <div className="flex flex-col items-center">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  {item.type === 'university' ? (
                    <UniversityIcon />
                  ) : (
                    <SchoolIcon />
                  )}
                </span>
                {!isLast && <span className="mt-2 w-px flex-1 bg-ink-200" />}
              </div>

              {/* Right: the details. The bottom padding sits here rather than
                  on the <li> so that the connector line spans the gap between
                  entries too. */}
              <div className={isLast ? 'pt-1.5' : 'pb-8 pt-1.5'}>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-semibold text-ink-900">
                    {item.level}
                  </h4>
                  {item.current && (
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 text-base text-ink-700">{item.school}</p>
                <p className="mt-1 text-sm text-ink-400">{item.years}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ---------------------------------------------------------------------------
   SKILLS — grouped chips
--------------------------------------------------------------------------- */

function Skills() {
  return (
    <div className="rounded-3xl border border-ink-200 bg-white p-7 sm:p-9">
      <h3 className="text-xl font-bold tracking-tight text-ink-900">Skills</h3>

      <div className="mt-7 space-y-8">
        {SKILL_GROUPS.map((group) => (
          <div key={group.group}>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-400">
              {group.group}
            </h4>

            {/* flex-wrap lets the chips flow onto as many rows as they need,
                so this keeps working on its own as you add technologies. */}
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {group.skills.map(({ name, Icon, color }) => (
                /* `Icon` is capitalised deliberately. JSX treats a lowercase
                   name as a plain HTML tag, so <icon /> would render a literal
                   <icon> element. Capitalised means "this is a component". */
                <li
                  key={name}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3.5 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-ink-300 hover:bg-ink-50"
                >
                  <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------------------
   ICONS
   Hand-drawn inline SVGs — no package needed for these two. `currentColor`
   means they inherit their parent's text colour, so the icon recolours
   automatically if you restyle the tile behind it.
--------------------------------------------------------------------------- */

function SchoolIcon() {
  return (
    /* A two-tone icon, drawn to match the reference artwork.

       The trick that makes it two-tone without hard-coding a second colour:
       every filled shape uses `fill="currentColor"` with `fillOpacity={0.15}`,
       while the outlines use the same currentColor at full strength. The pale
       fill is therefore *derived* from the stroke colour rather than
       fixed — so restyling the tile (say, to green) recolours both tones
       together and they stay in harmony automatically. */
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Flagpole and flag on top of the tower */}
      <path d="M12 1.2v3.4" fill="none" />
      <path d="M12.2 1.5h3.1v2h-3.1z" />

      {/* Left wing — slanted roof, then the wall below it */}
      <path d="M8.8 12.6H0.9l2.4-2.8h5.5z" fillOpacity={0.15} />
      <path d="M1.7 12.6h7.1v8.9H1.7z" fillOpacity={0.15} />

      {/* Right wing — mirror image of the left */}
      <path d="M15.2 12.6h7.9l-2.4-2.8h-5.5z" fillOpacity={0.15} />
      <path d="M22.3 12.6h-7.1v8.9h7.1z" fillOpacity={0.15} />

      {/* Central tower — pitched roof, then the wall */}
      <path d="M12 4.4 17.7 10H6.3z" fillOpacity={0.15} />
      <path d="M8.8 10h6.4v11.5H8.8z" fillOpacity={0.15} />

      {/* Arched doorway */}
      <path d="M10.3 21.5v-3.9a1.7 1.7 0 0 1 3.4 0v3.9" fill="none" />

      {/* Window slats on each wing */}
      <path
        d="M3.6 15.1h3.3M3.6 17.8h3.3M17.1 15.1h3.3M17.1 17.8h3.3"
        fill="none"
        strokeWidth="1.5"
      />

      {/* Ground line */}
      <path d="M0.6 21.5h22.8" fill="none" />
    </svg>
  )
}

function UniversityIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {/* Graduation cap: mortarboard, head band, tassel */}
      <path d="m12 3 10 5-10 5L2 8l10-5Z" />
      <path d="M6 10.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5.5" />
      <path d="M22 8v5" />
    </svg>
  )
}
