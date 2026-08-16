# Portfolio

A multi-page personal portfolio site — built to showcase projects, support
freelance enquiries, and act as a job-hunting shopfront.

Built with React and Vite on the front end, and Supabase (Postgres) as the
backend. There is **no custom server**: the React app talks directly to
Supabase's auto-generated API, and security is enforced by Postgres Row Level
Security policies rather than application code.

---

## Tech stack

| Layer      | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | React 19 (JavaScript, `.jsx`)           |
| Build tool | Vite 8                                  |
| Routing    | React Router 7 (declarative mode)       |
| Styling    | Tailwind CSS 4                          |
| Backend    | Supabase — Postgres + auto-generated API |
| Hosting    | Vercel (planned)                        |

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20 or newer
- npm (ships with Node)

### Setup

```bash
git clone https://github.com/brian-rk/portfolio.git
cd portfolio
npm install
```

### Environment variables

The app needs Supabase credentials to run. These live in `.env.local`, which is
**gitignored and never committed** — so it will not be present after a fresh
clone. You have to create it yourself on each machine you work on.

Copy the template:

```bash
cp .env.example .env.local     # macOS / Linux
copy .env.example .env.local   # Windows
```

Then fill in the two values from your Supabase dashboard
(**Project Settings → API**):

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

> **Why the `VITE_` prefix?** Vite only exposes variables beginning with `VITE_`
> to browser code. That prefix is a deliberate opt-in, and it means the value
> **will** be visible in the shipped JavaScript bundle. That is fine for these
> two: the anon key is a public key by design, and Row Level Security is what
> actually protects the data. **Never** put a `service_role` key here.

### Run it

```bash
npm run dev
```

Then open the URL it prints (usually <http://localhost:5173>).

---

## Available scripts

| Command           | What it does                                           |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Start the dev server with hot reload                   |
| `npm run build`   | Produce an optimised production build in `dist/`       |
| `npm run preview` | Serve the production build locally, to check it works  |

---

## Project structure

```
portfolio/
├── public/                 # Served as-is: favicon, resume.pdf
├── src/
│   ├── assets/images/      # Images imported by components
│   ├── components/         # Reusable UI pieces
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProjectCard.jsx
│   │   └── ContactForm.jsx
│   ├── pages/              # One component per route
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetail.jsx
│   │   └── Contact.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx  # Shared shell: Navbar + Footer around every page
│   ├── lib/
│   │   └── supabaseClient.js   # The single shared Supabase client
│   ├── services/           # The only place that talks to the database
│   │   ├── projectsService.js
│   │   └── contactService.js
│   ├── App.jsx             # Route table: which URL renders which page
│   └── main.jsx            # Entry point
├── .env.example            # Documents required env vars (committed)
├── .env.local              # Real credentials (NOT committed)
└── vite.config.js
```

---

## Architecture

### How data flows

```
Page component  →  services/*.js  →  supabaseClient  →  Supabase Postgres
```

Two rules keep this clean:

1. **Pages never import Supabase directly.** They call a service function. If
   the database schema changes, only `services/` needs editing — no page does.
2. **Every service function returns `{ data, error }` and never throws.** The
   caller always gets an object it can inspect, so a failed network request
   renders a friendly message instead of a blank white screen.

### Security

There is no backend server to enforce permissions, so **Row Level Security
policies in Postgres are the security model**, not an optional extra:

| Table              | Public access from the browser |
| ------------------ | ------------------------------ |
| `projects`         | `SELECT` only                  |
| `contact_messages` | `INSERT` only                  |

Nobody can read `contact_messages` from the client — not even the person who
submitted it. Project content is managed by hand through the Supabase Studio
table editor; the site has no admin UI and no authentication by design.

### Styling

Tailwind utility classes only. `src/index.css` is the single CSS file and
contains **no hand-written rules** — just the Tailwind import and the design
tokens (colour scales and font stack) inside `@theme`. Changing the
`--color-brand-*` scale there restyles the entire site.

---

## Status

Built so far:

- [x] Project scaffold, routing and shared layout
- [x] Navbar — responsive, with mobile menu and active-link states
- [x] Home page hero

Still to come:

- [ ] Footer
- [ ] About page
- [ ] Projects list and project detail pages
- [ ] Contact form
- [ ] Supabase client, services layer and database schema
- [ ] Deployment to Vercel

---

## Out of scope

Deliberately not part of this project: a blog or CMS, an in-site admin panel,
any authentication system, and an automated test suite.
