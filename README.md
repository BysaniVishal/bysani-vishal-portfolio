# Bysani Vishal — Portfolio

A modern, responsive portfolio built with React (Create React App), showcasing my
education, internship experience, projects, technical skills, and achievements.

Live: https://bysani-vishal-portfolio.vercel.app/

## Design

Everything is built from one idea, the halftone dot: it draws the portrait, lights the hero
background, dissolves each section into the next, and marks the active nav link.

## Tech stack

- **React 18** (Create React App / `react-scripts`)
- **Plain CSS** with custom properties; all colours, type sizes and spacing are at the top of `src/index.css`
- **Lenis** for inertial scrolling and **GSAP** (ScrollTrigger, SplitText) for scroll motion, set up in
  `src/hooks/useScrollMotion.js`. Touch devices scroll natively; reduced-motion users get a static page
- **WebGL** (no library) for the hero and contact backgrounds, **Canvas 2D** for the portrait particles
- **lucide-react** for icons, plus local SVGs for brand marks

## Project structure

```
public/
├── assets/               # project screenshots, portrait-dots.bin, portrait.webp
├── resume.pdf            # downloadable resume
├── favicon.svg
└── index.html

scripts/
└── halftone_portrait.py  # turns a photo into the halftone portrait

src/
├── assets/               # section-edge dots, grain
├── components/
│   ├── Loader.js  Navbar.js  Hero.js  About.js  Skills.js  Experience.js
│   ├── Projects.js  Achievements.js  Contact.js  Footer.js
│   ├── SectionHead.js       # shared section opener
│   ├── HalftoneField.js     # WebGL background
│   ├── HalftonePortrait.js  # interactive portrait
│   └── icons/
├── hooks/useScrollMotion.js
├── App.js
├── index.css             # design system + all component styles
└── index.js
```

## Getting started

```bash
npm install
npm start
```

Runs at `http://localhost:3000`.

```bash
npm run build
```

Produces an optimized production build in `build/`.

## Updating content

All content is sourced from my resume and lives directly in the relevant component:

- `src/components/Hero.js` — name, headline, positioning statement, social links
- `src/components/About.js` — intro, education
- `src/components/Skills.js` — `LANGUAGES`, `CORE`, `FRAMEWORKS` and `TOOLS` arrays
- `src/components/Experience.js` — internship entry
- `src/components/Projects.js` — `FEATURED_PROJECTS` and `MORE_PROJECTS` arrays (image, description, tech, links)
- `src/components/Achievements.js` — `ACHIEVEMENTS` array + coding profile stats
- `src/components/Contact.js` — contact links
- `public/resume.pdf` — replace to update the downloadable resume

## Contact

- **Email**: bysanivishal1005@gmail.com
- **LinkedIn**: [bysani-vishal](https://linkedin.com/in/bysani-vishal)
- **GitHub**: [BysaniVishal](https://github.com/BysaniVishal)
- **LeetCode**: [UXOsJSUv4b](https://leetcode.com/u/UXOsJSUv4b/)
