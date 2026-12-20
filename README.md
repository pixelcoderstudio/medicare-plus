<div align="center">

# MediCare Plus

### Premium Healthcare & Hospital Website Template

**Your Health. Our Priority.**

React · TypeScript · Tailwind CSS v4 · React Router · Framer Motion · Lucide Icons

*Designed by **PixelCoderStudio***

</div>

---

A complete, premium, multi-page hospital and medical center website template. **Frontend only** — no database, no backend, no Firebase, no Supabase, no authentication service, no paid APIs. Every piece of content lives in a single editable data file.

> **Demo notice:** All doctors, prices, ratings, availability, testimonials and hospital details are sample data. Demo appointments are **not** real medical bookings and nothing is transmitted to any server.

---

## 📄 Pages — 16 Routes

| # | Page | Route | Highlights |
|---|------|-------|-----------|
| 01 | **Homepage** | `/` | Hero with floating cards, animated stats, mini-dashboard, departments, featured doctors, why-choose-us, services, 4-step process, testimonial carousel, facilities, insurance banner, articles, newsletter, FAQ, contact strip |
| 02 | **About Us** | `/about` | Story timeline (2010→2023), mission/vision/promise, core values, stats, facilities, leadership team, testimonials |
| 03 | **Departments** | `/departments` | 12 departments, live search + category pills, trust strip, empty states |
| 04 | **Department Details** | `/departments/:slug` | Hero + stat pills, services, facilities, FAQs, specialist doctors, quick links, related departments |
| 05 | **Doctors Directory** | `/doctors` | 12 doctors, live autocomplete dropdown, department select, sort pills, ♥ favorites, ⚖ compare highlighting |
| 06 | **Doctor Profile** | `/doctors/:id` | Sticky booking bar, save/compare/share, stat pills, bio, qualifications, weekly schedule, reviews, related doctors |
| 07 | **Appointment Booking** | `/appointment` | 5-step wizard: department → doctor → date & time (14-day picker + slots) → details → review → confirmation |
| 08 | **My Appointments** | `/appointments` | Booking history with reference numbers, cancel, view doctor, privacy note |
| 09 | **Favorites** | `/favorites` | Saved doctors shortlist with compare integration |
| 10 | **Medical Services** | `/services` | 8 services with detail rows, benefit pills, search, emergency CTA |
| 11 | **Patient Information** | `/patients` | 4-step new-patient guide, preparation checklist, visiting hours, patient rights, insurance info, downloadable sample forms |
| 12 | **Health Packages** | `/packages` | 5 packages, interactive compare table (up to 3), sticky header, recommendation CTA |
| 13 | **Blog / Health Journal** | `/blog` | Featured article hero, search + category pills, 12 articles, pagination |
| 14 | **Blog Details** | `/blog/:slug` | Author, share, sticky table of contents, educational disclaimer, related articles |
| 15 | **Contact** | `/contact` | Info cards with CTAs, validated form, illustrated map placeholder, directions |
| 16 | **FAQ** | `/faq` | Searchable, category icon grid, interactive accordion, help CTA |
| — | **404** | `*` | Premium not-found page with quick links |

---

## 🚀 Advanced Features

| Feature | Details |
|---|---|
| 🔍 **Command Palette** | Press `⌘K` / `Ctrl+K` anywhere — fuzzy search across doctors, departments, services, articles & pages |
| ♥ **Favorites** | Save doctors to a shortlist — persisted in `localStorage` |
| ⚖ **Doctor Compare** | Select up to 3 doctors, compare bar highlights them in the directory |
| 📅 **Booking Wizard** | 5 validated steps, 14-day date picker, demo time slots, visit type (In-Person / Video / Phone), live summary sidebar |
| 🗂 **Booking History** | Confirmed demo bookings saved with reference numbers — printable & copyable |
| 🌗 **Dark Mode** | Full theme toggle, persists across sessions |
| 🔔 **Toast Notifications** | Success / info / warning variants with auto-dismiss |
| 📊 **Animated Stats** | Scroll-triggered easing counters |
| 🎬 **Framer Motion** | Page transitions, scroll reveals, wizard steps, accordion, carousel (pauses on hover) |
| 🧭 **Scroll UX** | Progress bar, back-to-top, sticky mobile drawer with body-scroll lock |
| 🚨 **Emergency UI** | Top ticker + floating dismissible call bar |
| 🍪 **Cookie Banner** | Honest localStorage disclosure, accepted state persisted |
| ⌨️ **Accessibility** | Skip-to-content, `aria-*` attributes, visible focus rings, keyboard-navigable accordions/steppers, `prefers-reduced-motion` |
| 🔎 **SEO** | Per-route titles & meta descriptions, OG/Twitter tags, canonical, Hospital + BreadcrumbList JSON-LD |
| 🖨 **Print Styles** | Header/footer hidden when printing confirmations |

---

## 🛠 Tech Stack

- **React 19** + **TypeScript** + **Vite 7**
- **Tailwind CSS v4** — brand tokens via `@theme`
- **React Router DOM** — dynamic routes, scroll restoration, per-page SEO
- **Framer Motion** — all animation (respects `prefers-reduced-motion`)
- **Lucide React** — medical icon set
- **React Context API** — theme, toasts, favorites, appointments, compare, palette

## 📦 Installation

```bash
npm install
npm run dev        # http://localhost:5173
```

## 🏗 Production Build

```bash
npm run build      # → dist/
npm run preview    # preview the production build
```

---

## 📁 Project Structure

```
medicare-plus/
├── index.html             ← Title, meta, OG tags, Hospital JSON-LD, fonts, favicon
├── README.md              ← This guide
└── src/
    ├── data.ts            ← ★ EDIT ALL CONTENT HERE (single source of truth)
    ├── context.tsx        ← AppProvider: theme, toasts, favorites, appointments, compare, palette
    ├── components.tsx     ← Reveal, SectionHeading, PageHero, FAQAccordion, CTASection,
    │                        Toasts, Stars, Counter, PrimaryButton, GhostButton, SkeletonCard
    ├── features.tsx       ← ScrollProgress, BackToTop, EmergencyBar, CommandPalette,
    │                        Newsletter, CookieBanner, TrustStrip, LiveSearchDropdown,
    │                        CompareBar, InsuranceBanner
    ├── layout.tsx         ← Navbar, Footer, Logo, ThemeToggle
    ├── cards.tsx          ← DoctorCard, DepartmentCard, ServiceCard, BlogCard,
    │                        TestimonialCard, HealthPackageCard, SearchBar, FilterPills, EmptyState
    ├── booking.tsx        ← AppointmentWizard (5-step), BookingSummary, DatePicker, TimeSlotSelector
    ├── App.tsx            ← Routes, page transitions, SEO titles, JSON-LD injection
    ├── index.css          ← Brand theme, fonts, dark mode, utilities
    └── pages/             ← Home, About, Departments, Doctors, Appointment,
                             Services, Patients, Packages, Blog, Contact, Faq,
                             MyPages (Favorites + Appointments)
```

---

## 🎨 Customization Guide

### 1. Brand Colors & Typography
Edit the `@theme` block in `src/index.css`:

```css
@theme {
  --color-primary: #1769aa;       /* Primary blue */
  --color-primary-dark: #0f4f80;
  --color-navy: #12304a;          /* Deep navy */
  --color-mint-dark: #24a88a;     /* Accent green */
  --color-sky-soft: #eaf5ff;
  --color-canvas: #f7fafc;
  --font-heading: "Manrope", sans-serif;
  --font-body: "Inter", sans-serif;
}
```
Update the Google Fonts `<link>` in `index.html` if you change typefaces. Dark mode uses the `dark:` class strategy.

### 2. Hospital Name, Logo & Contact
- **All contact info:** edit the `HOSPITAL` object at the top of `src/data.ts` (name, tagline, phone, emergency, email, address, opening hours)
- **Logo:** `Logo` component in `src/layout.tsx` (plus-icon mark + wordmark)
- **Navigation:** `NAV` array in `src/layout.tsx`

### 3. Doctors, Departments, Services, Packages, Blog, FAQs
Everything is in **`src/data.ts`**:

| Export | Used by |
|---|---|
| `DOCTORS` | Directory, profiles, wizard, favorites, compare |
| `DEPARTMENTS` | Department pages, wizard, search, related |
| `SERVICES` | Services page, homepage |
| `PACKAGES` | Packages page + compare table |
| `TESTIMONIALS` | Homepage carousel, About, doctor profiles |
| `FACILITIES` | Homepage, About |
| `BLOG` | Journal + article details |
| `FAQS` | FAQ page, Patients page, homepage |
| `TIME_SLOTS` | Booking wizard |
| `STATS` | Homepage, About counters |

**Slug rules:** `departmentSlug` drives `/departments/:slug`, doctor `id` drives `/doctors/:id`, article `slug` drives `/blog/:slug`. Keep them unique and URL-safe (lowercase, hyphens).

**Images:** swap any `image` URL for your own licensed photography. Pexels/Unsplash URLs are used as licensed placeholders.

### 4. Appointment Settings
- Time slots → `TIME_SLOTS` in `src/data.ts`
- Wizard steps, validation & confirmation → `src/booking.tsx`
- Demo bookings persist under `localStorage` key `mcp-appointments`
- Footer → **Reset Demo Data** clears favorites, appointments and preferences

### 5. Doctor Profile Additions
Add fields to the `Doctor` type in `src/data.ts` — e.g. `videoUrl`, `publications`, `awards` — then render them in `src/pages/Doctors.tsx → DoctorProfilePage`.

---

## ⚠️ Built-In Demo Disclaimers

- All doctors, prices, ratings, availability, testimonials and hospital details are **sample data**
- Booking confirmation explicitly states **no real appointment is created**
- Contact form, newsletter and downloadable forms are **placeholders** — nothing is transmitted
- Blog articles carry an **educational-information disclaimer** (not medical advice)
- Health-package pricing is labeled **illustrative — verify with hospital**
- Footer + FAQ state that this is a **template, not a real hospital**

Remove or replace these only after connecting real, verified content and compliance review.

---

## ♿ Accessibility Checklist

- Semantic HTML: `header`, `nav`, `main`, `footer`, `article`, `figure`, `section`
- Skip-to-content link as first focusable element
- Every form field has a `<label>`; errors use `role="alert"`
- Accordions & steppers expose `aria-expanded`, `aria-selected`, `aria-current`
- Icon buttons carry `aria-label`; toggle groups use `aria-pressed`
- Visible `:focus-visible` outlines site-wide
- Color contrast tested for AA on both themes
- `prefers-reduced-motion` disables all animation
- No horizontal overflow from 320px → 4K

---

## ☁️ Deployment

### Vercel
1. Push the repo to GitHub → **Import Project** in Vercel
2. Framework preset: **Vite** · Build: `npm run build` · Output: `dist`
3. Deploy — Vercel auto-handles SPA rewrites for client routes

### Netlify
1. Connect the repo, or drag the `dist/` folder into Netlify Drop
2. Build command: `npm run build` · Publish directory: `dist`
3. Create `public/_redirects` containing:
   ```
   /*  /index.html  200
   ```
   …so client-side routes resolve on refresh.

### Static hosts (GitHub Pages, S3, etc.)
Use `HashRouter` instead of `BrowserRouter` in `src/App.tsx` to avoid server rewrites.

---

## 📄 License (Editable Placeholder)

> This template is licensed under the **PixelCoderStudio commercial license**. One purchase permits one end-product (a single hospital/clinic website), for your own business or a client project. You may customize all content, colors, typography and imagery. Redistribution, resale or public sharing of the source files themselves — modified or unmodified — is prohibited. Replace this section with your full license terms before sale.

---

## 🙌 Credits

- Photography: [Pexels](https://www.pexels.com) (free commercial license)
- Icons: [Lucide](https://lucide.dev)
- Fonts: [Manrope](https://fonts.google.com/specimen/Manrope) & [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts

---

<div align="center">

**MediCare Plus** · Designed by **PixelCoderStudio**

Version 1.0 · 16 Routes · 12 Departments · 12 Doctors · 12 Articles · 5 Packages

</div>
"# medicare-plus" 
