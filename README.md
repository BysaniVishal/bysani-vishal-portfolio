# Bysani Vishal — Portfolio

A modern, responsive portfolio built with React (Create React App), showcasing my
education, internship experience, projects, technical skills, and achievements.

Live: https://bysani-vishal-portfolio.vercel.app/

## Tech stack

- **React 18** (Create React App / `react-scripts`)
- **Plain CSS** with CSS custom properties for a consistent dark design system (no CSS framework)
- **lucide-react** for icons, plus two small local SVG components for the GitHub/LinkedIn brand marks
  (lucide-react dropped brand icons; see `src/components/icons/BrandIcons.js`)
- `IntersectionObserver` for scroll-reveal animations and navbar scrollspy — no animation library

## Project structure

```
public/
├── assets/            # profile photo + project preview images
├── resume.pdf         # downloadable resume
├── favicon.svg
└── index.html

src/
├── components/
│   ├── Navbar.js       # sticky nav, scrollspy, mobile menu
│   ├── Hero.js
│   ├── About.js        # intro + education
│   ├── Skills.js
│   ├── Experience.js
│   ├── Projects.js
│   ├── Achievements.js
│   ├── Contact.js
│   ├── Footer.js
│   └── icons/BrandIcons.js
├── App.js
├── index.css           # design tokens + all component styles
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
- `src/components/Skills.js` — `SKILL_GROUPS` array
- `src/components/Experience.js` — internship entry
- `src/components/Projects.js` — `PROJECTS` array (image, description, tech, links)
- `src/components/Achievements.js` — `ACHIEVEMENTS` array + coding profile stats
- `src/components/Contact.js` — contact links
- `public/resume.pdf` — replace to update the downloadable resume

## Contact

- **Email**: vishal2310425@ssn.edu.in
- **LinkedIn**: [bysani-vishal](https://linkedin.com/in/bysani-vishal)
- **GitHub**: [BysaniVishal](https://github.com/BysaniVishal)
- **LeetCode**: [UXOsJSUv4b](https://leetcode.com/u/UXOsJSUv4b/)
