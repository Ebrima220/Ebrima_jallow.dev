# Ebrima Jallow

Personal portfolio for Ebrima Jallow, a software developer. It is a single page: hero, skills, about, projects, toolkit, and contact.

The full behavior is in [SPEC.md](SPEC.md).

## Run locally

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173/.

```bash
npm run build
npm run preview
```

## Theme

Dark mode is the default. The sun and moon button in the nav switches to light mode and stores that choice in `localStorage` under `theme`. A saved `light` choice is the only thing that opens the site in light mode.

## Layout

| Order | Section | Hash |
| --- | --- | --- |
| 1 | Hero | none |
| 2 | Skills | `#skills` |
| 3 | About | `#about` |
| 4 | Projects | `#projects` |
| 5 | Toolkit | `#tech` |
| 6 | Contact | `#contact` |

Scrolling updates the address hash to the section in view and highlights that nav link. The hero has no hash.

## Stack

React, Vite, Tailwind CSS, React Router, Lenis, and Motion.
