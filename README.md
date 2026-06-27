# Yaswanth Kumar Reddy — Portfolio

Personal portfolio website built with React + Vite + Tailwind CSS v4.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

The production build will be in the `dist/` folder.

## Deploy to Vercel

1. Push this folder to a GitHub repository
2. Connect the repo to [Vercel](https://vercel.com)
3. Use these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click Deploy — the included `vercel.json` handles SPA routing automatically

## Adding Your Resume

Place your resume PDF at `public/resume.pdf` — the Download Resume button will pick it up automatically.

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- Framer Motion
- shadcn/ui components
- Wouter (routing)
- react-icons + lucide-react
