# Nandigam Sasi Kumar — Portfolio

A premium, recruiter-focused single-page portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

Features: animated hero with title rotator, particle background, animated stat counters,
academic timeline, experience, filterable projects with detail modals, achievements,
skills dashboard, certifications, a 60-second recruiter snapshot, contact form,
dark/light mode, scroll animations, SEO + Open Graph tags, and a **floating side-dot
navigator** plus a top nav bar — both let visitors jump straight to any section
without scrolling the whole page.

---

## 1. Add your photo (30 seconds)

Put your photo in the `public/` folder named **`profile.jpg`**.
It appears automatically in the hero. (See `public/PLACE_YOUR_PHOTO_HERE.txt`.)
No photo? It shows a clean "NSK" monogram instead.

## 2. Run it locally

You need **Node.js 18+** installed (https://nodejs.org).

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## 3. Build for production

```bash
npm run build      # output goes to /dist
npm run preview    # preview the production build
```

## 4. Deploy (free)

**Vercel (easiest):**
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: **Vite**. Click Deploy. Done.

**Netlify:** drag-and-drop the `dist/` folder after `npm run build`.

---

## Editing your content

All your text, projects, skills, achievements, etc. live in one place:
the **`DATA` object at the top of `src/Portfolio.jsx`**.
Change links, add projects, update certifications there — no other files needed.

### Things to fill in
- `DATA.contact` — real GitHub / LinkedIn / Instagram URLs
- Each project's `github` and `demo` links (currently `"#"`)
- `DATA.certifications` — your real certificate names/issuers/dates
- Primary & secondary school names/percentages in `DATA.academics`

Enjoy! 🚀
