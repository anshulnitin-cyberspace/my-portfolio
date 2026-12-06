# ANSHUL NITIN — THE SERIES

A cinematic, streaming-inspired portfolio for **Anshul Nitin** (CSE Cyber Security student, writer, and creator).
The site is structured like a series: projects are "Originals", milestones are episodes, and the main content is driven by one data file.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service.

## Run locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Update content

Most content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).

- Profile, links, intro, and resume path: `profile`
- Projects: `projects` and `topPicks`
- Education, journey, and timeline: `education`, `seasons`
- Skills and evidence: `skillCategories`, `skillEvidence`
- Achievements and certifications: `achievements`, `certifications`
- Viewer profile order: `viewerProfiles`

## Assets

- Resume PDF: `public/assets/Anshul_Nitin_Resume.pdf` (replace with the final file)
- Portrait source images: `pic1.jpeg` (full photo) and `pic.png` (background-removed cutout)
- Regenerate portraits/OG image:

```bash
npm run images
```

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.
