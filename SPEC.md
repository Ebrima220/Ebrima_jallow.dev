# Portfolio spec

Single-page portfolio for Ebrima Jallow. Source of truth for what the page shows and how it behaves.

## Page order

1. Hero
2. Skills (`#skills`)
3. About (`#about`)
4. Projects (`#projects`)
5. Developer Toolkit (`#tech`)
6. Contact (`#contact`)

The nav lists Skills, About, Projects, Toolkit, and Contact, in that order. The name in the nav returns to the hero.

## Theme

- Dark mode is the default for a first visit and for anyone with no saved choice.
- The system color scheme does not choose the theme.
- The nav button switches between dark and light.
- The choice is stored in `localStorage` as `theme` (`dark` or `light`).
- Only a stored value of `light` opens the site in light mode.
- The `dark` class on `<html>` drives the theme. It is set before the page paints.

## Navigation

- The link for the section in view is teal and semibold. At the hero, no link is active.
- While scrolling, the address updates to `#skills`, `#about`, `#projects`, `#tech`, or `#contact`.
- At the hero, the address has no hash.
- Hash changes from scrolling replace the current history entry. They do not add a new back-button step for every section.
- Section targets sit below the fixed nav.

## Hero

- Role label: Software Developer.
- Description, about 50 words, drawn from the About section: I take rough ideas and turn them into software people can open, understand, and keep using. I stay with an idea through testing until it is clear and reliable. I try new AI tools and look for practical ways to use them. Every project is a chance to get sharper.
- Primary button: **View Project**. It scrolls to `#projects`.
- Secondary button: **Contact Me**. It scrolls to `#contact`.
- The page does not offer a CV download.

## About

Body copy is four paragraphs, set a step larger than the old body size (`text-xl`):

1. Software developer who turns rough ideas into software people can open, understand, and keep using.
2. Products should be clear and reliable. Confusing or fragile work is not finished. Ideas are carried from an early shape through testing and refinement. Projects use modern tools and frameworks. Do not name languages in this section.
3. AI enthusiast and early adopter who tries new tools and looks for practical ways to use them.
4. Still learning, a fast learner, and each project is a chance to get sharper.

The portrait does not animate on hover.

## Skills

Cards, in order: HTML & CSS, JavaScript, React, Tailwind CSS, Responsive Design, Git & GitHub, Agentic Engineering, Figma, Node.js, Express, Databases.

## Projects

Three live cards, each with a preview image visible before the link is opened:

| Project | Demo |
| --- | --- |
| NafaCare | https://nafa-care.vercel.app/ |
| FX Risk Calculator | https://fx-risk-calculator-rho.vercel.app/ |
| FitLife Gambia | https://fitlife-gambia.vercel.app/service.html |

Three more cards stay empty for projects that are not ready yet. They have no title, description, image, or demo link.

## Toolkit

Tools, in order: HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Vite, Databases, Git, GitHub, Figma, VS Code.

Each card links to that tool’s docs. Databases links to the PostgreSQL docs.

## Contact

Footer with social links, email, phone, and location (Brikama, The Gambia). Details live in `src/components/Contact.jsx`.
