<<<<<<< HEAD
# SHREE SHYAM Construction & Consultancy — Website

A premium, animated React + Vite + Tailwind CSS website for SHREE SHYAM
Construction & Consultancy (Engineer | Architect | Contractor), Seoni Malwa,
Madhya Pradesh.

## Getting started

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## Tech stack

- **React 19 + Vite** — app shell and build tooling
- **Tailwind CSS v4** — utility-first styling, brand tokens defined in `src/index.css`
- **React Router DOM** — routing (`/` and a 404 fallback)
- **Framer Motion** — scroll reveals, layout animations, the portfolio filter
- **GSAP** — hero headline word-by-word reveal
- **AOS** — supplementary scroll-triggered reveals
- **Lenis** — smooth-scroll feel across the whole page
- **Swiper** — hero image carousel + testimonials slider
- **React CountUp** — animated statistics
- **React Helmet Async** — per-page SEO tags + JSON-LD structured data
- **Lucide React** — the only icon set used anywhere in the project

## Project structure

```
src/
 ├── assets/          Logo and other static images
 ├── components/      Small reusable building blocks (Button, Container, Seo, ...)
 ├── layouts/          Navbar, Footer, MainLayout
 ├── pages/            Route-level pages (Home, NotFound)
 ├── sections/         One file per homepage section (Hero, About, Services, ...)
 ├── hooks/            Reusable hooks (scroll position, active section, Lenis, reveal)
 ├── utils/            Small helpers (cn class-joiner)
 ├── constants/        All real business data lives here — edit these files first
 ├── animations/       Shared Framer Motion variants
 ├── App.jsx
 └── main.jsx
```

## Editing business content

Nearly everything specific to the business — phone number, address, services,
FAQs, testimonials, stats, process steps — lives in `src/constants/`. Update
those files and the whole site updates automatically; you should not need to
touch component code to change text.

## Replacing images

The hero, about and portfolio sections currently use royalty-free Unsplash
placeholder photography (referenced directly by URL, so there's nothing to
download). Swap in real project photography by:

1. Adding your images to `src/assets/images/`.
2. Updating the relevant `src` in `src/constants/heroImages.js` and
   `src/constants/content.js` (portfolio items) to `import` your local files
   instead of the Unsplash URLs.

## Logo

The business logo was recreated from the uploaded signboard photo with its
background removed for transparency (`src/assets/images/logo/logo-transparent.png`).
Replace this file with an official vector/PNG logo export whenever one
becomes available, for a sharper result at large sizes.

## SEO

`src/components/Seo.jsx` renders meta tags, Open Graph, Twitter Card and
LocalBusiness + Breadcrumb JSON-LD for every page. `public/robots.txt` and
`public/sitemap.xml` are ready to edit once the site has a live domain.
=======
# shree-shyam-construction
>>>>>>> 6136402bad871fb281e2c87b59a0e37c2422bd77
