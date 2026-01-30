# Brownstone Construction — Landing Page

A premium luxury construction company landing page built with **Next.js** (frontend only), styled to match the UI from `code.html`. Ready to deploy on **Vercel**.

## Stack

- **Next.js 15** (App Router)
- **React 18**
- **Tailwind CSS 3**
- **TypeScript**

## Get started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & deploy (Vercel)

```bash
npm run build
npm start
```

To deploy on Vercel:

1. Push this repo (or the `brownstone-app` folder) to GitHub.
2. In [Vercel](https://vercel.com), import the project and set the **root directory** to `brownstone-app` if the repo root is the parent folder.
3. Deploy; Vercel will run `npm run build` and serve the app.

## Project structure

- `app/` — Next.js App Router: `layout.tsx`, `page.tsx`, `globals.css`
- `components/` — Header, Hero, Philosophy, SelectionProcess, ContactForm, Footer
- UI mirrors `code.html`: Manrope font, custom palette (primary, ivory, taupe), serif headings, and same sections/content.

## Contact form

The contact form is frontend-only (no backend). To save submissions, add an API route or integrate a service (e.g. Formspree, Vercel serverless function, or your own API).
