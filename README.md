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

To deploy on Vercel, push this repo to GitHub and import it in [Vercel](https://vercel.com). Use the repo root as the project root; Vercel will detect Next.js and run `npm run build` automatically.

**If `npm run build` fails on Windows with "kill EPERM":** Run the build in a normal PowerShell or Command Prompt (outside Cursor), close other Node/terminals, or add the project folder to your antivirus exclusions. ESLint is skipped during build; run `npm run lint` separately.

## Project structure

- `app/` — Next.js App Router: `layout.tsx`, `page.tsx`, `globals.css`
- `components/` — Header, Hero, Philosophy, SelectionProcess, ContactForm, Footer
- UI mirrors `code.html`: Manrope font, custom palette (primary, ivory, taupe), serif headings, and same sections/content.
- `code.html` — Original UI reference (kept for reference).

## Contact form & email

The form posts to `/api/contact`. It:

- Sends the submission (name, email, interest type, message) plus the **visitor’s IP** (from request headers) to **batista.simons1@gmail.com**.
- Sends a **confirmation email** to the submitter to nurture the lead.

**Setup:** Uses **Nodemailer with Gmail**. In the project root create a `.env.local` file:

```
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=xxxx-xxxx-xxxx-xxxx
```

To get a Gmail App Password:
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification if not already enabled
3. Go to "App passwords" → Generate a new one for "Mail"
4. Copy the 16-character password into `GMAIL_APP_PASSWORD`

Add the same variables in Vercel → Project → Settings → Environment Variables for production.
