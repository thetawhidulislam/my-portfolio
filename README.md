# Tawhidul Islam — Portfolio (Next.js + Tailwind)

A faithful React (Next.js App Router) rebuild of the original HTML/CSS/jQuery
portfolio at https://thetawhidulislam.github.io/portfolio/ — **same look,
same colors, same content**, new stack under the hood.

## What matches the original

- Same black + crimson (`#dc143c`) + gold (`#fc0`) palette, same
  `#f2f2fc` page background
- Same fonts: Ubuntu (headings) + Poppins (body)
- Same sections in the same order: sticky nav → hero (photo background,
  typed role text) → about (hover-overlay photo) → skills (radial SVG
  progress rings) → portfolio (project cards) → FAQ (crimson/black
  accordion) → contact (two-panel card with floating-label form) → footer
- Same real images (profile photo, project screenshots) copied over from
  the original repo
- Same copy/content everywhere

## What changed under the hood (this was the ask)

- Plain HTML/CSS/jQuery → **Next.js 14 (TypeScript, App Router)**
- Global stylesheet → **Tailwind CSS**, with the original's colors/fonts
  defined as reusable tokens in `tailwind.config.ts`
- jQuery plugins reimplemented in React:
  - `typed.js` → a small `useTypedRoles` hook (`lib/use-typed-roles.ts`)
  - jQuery scroll-triggered radial progress → `IntersectionObserver` +
    React state in `components/skills.tsx`
  - jQuery accordion → local `useState` in `components/faq.tsx`
  - sticky navbar scroll listener → `useState` + `useEffect` in
    `components/navbar.tsx`
- Dropped: WOW.js scroll-reveal animations, particles.js background,
  OwlCarousel (unused — the services/testimonial sections were already
  commented out in the original), mixitup filtering (unused — the
  secondary portfolio grid was already commented out in the original).
  These were jQuery-plugin visual flourishes, not part of the layout/design
  itself; say the word if you want any of them added back as a
  React-native equivalent.

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS (no shadcn/ui — the previous draft used shadcn's visual
  language, which changed the look; this version is plain Tailwind so the
  design stays pixel-close to the original)
- lucide-react for icons
- next/font for Ubuntu + Poppins (fetched from Google Fonts at build/dev
  time — needs internet access the first time)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build   # production build
npm run start   # run the production build
```

## Project structure

```
app/
  layout.tsx        Root layout: Ubuntu + Poppins fonts, metadata, favicon
  page.tsx            Composes all sections
  globals.css         Tailwind layers + the reusable classes that carry the
                       original's signature look: .section-title (red
                       underline), .gradient-text, .btn-outline-gradient,
                       .btn-crimson, .social-circle
components/
  navbar.tsx           Transparent → black-on-scroll sticky nav
  hero.tsx             Photo background, "Hello, My Name Is", typed role
  about.tsx            Photo with hover overlay + typed role + bio + CTA
  skills.tsx           Radial SVG progress rings, animate in on scroll
  portfolio.tsx         Project cards (image, tags, GitHub + live links)
  faq.tsx              Custom crimson/black accordion with +/- toggle
  contact.tsx           Two-panel card: info (left) + floating-label form (right)
  footer.tsx
data/
  site.ts              ALL editable content lives here: profile, socials,
                       nav links, about text, skills + percentages,
                       projects, faq, contact copy
lib/
  utils.ts             cn() class-merge helper
  use-typed-roles.ts   Shared typing-effect hook (replaces typed.js)
public/
  images/              my_pic_.jpg, roktho-bondhon.jpg, bistro-boss.jpg,
                       funding.jpg, hero-bg.jpg, skills-bg.jpg, favicon.png
                       — these are the REAL images copied from the original
                       repo, not placeholders
```

## Next steps for you

1. **Resume link** — `profile.resumeHref` in `data/site.ts` is currently
   `#`; point it at your PDF (drop it in `public/` and link to
   `/resume.pdf`).
2. **Contact form** — currently opens the visitor's email client via
   `mailto:` (no backend needed, works instantly). The original used
   Formspree (`https://formspree.io/designwithtawhid@gmail.com`) — if you'd
   rather keep that, swap the `handleSubmit` in `components/contact.tsx`
   for a `fetch()` POST to your Formspree endpoint instead.
3. **Deploy** — Vercel is the path of least resistance for Next.js
   (vercel.com → import the GitHub repo). GitHub Pages does **not**
   support Next.js SSR out of the box — if you want to keep using GitHub
   Pages, add `output: "export"` to `next.config.js` for a static export
   (say the word and I'll wire it up).
