# SHARJEEL7 — Portfolio (React + Vite)

A night-sky / neon portfolio rebuilt in **React 18 + Vite 5** from SHARJEEL7's
original HTML/CSS/JS site and profile card. Every piece of content — name, email,
WhatsApp, GitHub, skills, languages and learning goals — comes from that source, so
nothing here is placeholder text.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build in dist/
npm run preview # serve the production build
```

Requires Node 18+ (built and tested on Node 24).

## What's on the page

| # | Section | What it shows |
|---|---------|---------------|
| — | Hero | `SHARJEEL7`, rotating titles, tagline, portrait with tilt, socials |
| 01 | About me | Bio, the quote, the five roles (developer, editor, VFX, creator, tech) |
| 02 | Tech stack | HTML5, CSS3, JavaScript, ES6+, React, Node.js, Firebase, Git, VS Code, responsive design, TypeScript, Tailwind |
| 03 | Snapshot | Matric student, web & app, full stack, GitHub handle + real language mix |
| 04 | Currently learning | Testing, auth & security, real-time, cloud/DevOps, performance, advanced backend |
| 05 | Projects | Loaded live from the GitHub API (`@warraichmsharjeel7`), filterable by language |
| 06 | Contact | Email, copy-to-clipboard, WhatsApp, mailto form |

The footer repeats the original copy: “Thanks for visiting my profile!” and “Keep coding”.

## Edit your content

Everything lives in **`src/data/profile.js`** — name, role, tagline, email, WhatsApp,
location, GitHub handle, bio, quote, roles, socials, skills, language percentages,
learning cards, featured project and the CV link.

```js
email: "warraichmsharjeel18@gmail.com",
whatsapp: "923465688209",        // digits only → wa.me link
cv: "",                          // set to "/Sharjeel_CV.pdf" to show the CV button
```

If you drop a CV PDF into `public/`, set `cv: "/Sharjeel_CV.pdf"` and the hero will
show a **Download CV** button automatically.

## The portrait

`public/profile.webp` is the supplied photo (1024 × 1024, cropped to 4:5 by CSS). To
swap it, replace that file with your own and keep the same name, or point
`profile.photo` at a new path. If the image is missing, the hero falls back to an
`S7` monogram instead of a broken image.

## Design system

- **Palette:** deep navy `#04060f` base, cyan `#22d3ee`, azure `#3b82f6`,
  violet `#a855f7`, pink `#f472b6`, mint `#34d399`, gold `#fcd34d`.
- **Gradients:** `--grad-brand` (cyan → blue → violet → pink) drives headings,
  numbers and the animated shimmer; `--grad-btn` drives primary buttons.
- **Motion:** aurora blobs, a slow rotating conic mesh, twinkling stars, shooting
  stars, scroll reveals, typewriter titles, card spotlight tracking, rotating
  neon ring on card hover, marquee ticker, magnetic portrait tilt.
- **Accessibility:** skip link, visible focus rings, labelled controls, `aria-selected`
  filters, `aria-busy` project grid, Escape closes the mobile drawer, scroll lock,
  and a full `prefers-reduced-motion` block that disables every animation.

Recolour the whole site by editing the CSS custom properties at the top of
`src/styles/index.css`.

## Project structure

```
index.html            Meta, fonts, root element
src/main.jsx          React entry
src/App.jsx           Section order
src/data/profile.js   ALL content
src/components/       Navbar, Hero, About, Skills, Stats, Learning, Projects,
                      Contact, Footer, Backdrop, Mountains, CursorGlow,
                      ScrollProgress, Reveal, Icon
src/hooks/useMotion.js  Reveal, typewriter, reduced-motion helpers
src/styles/index.css    Design tokens + every section style
public/                 favicon.svg, profile.webp
```

## Projects feed

`src/components/Projects.jsx` calls
`https://api.github.com/users/warraichmsharjeel7/repos?sort=updated&per_page=100`
once on mount (9 s timeout). Forks are hidden, repositories are sorted by last
update, nine are shown at a time with a **Show more** button, and each card links
to the repo and to its homepage when one is set.
If the API is rate-limited or offline, the featured project from `profile.projects`
is shown with a short explanation — the page never breaks.

## Deploy

Any static host works, because the build is plain HTML/CSS/JS:

```bash
npm run build
```

Then publish the `dist/` folder (Netlify, Vercel, Cloudflare Pages or GitHub Pages).
No environment variables or backend are required.
