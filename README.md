# The Saanvi Gupta — Official Website

Modern, luxury cosmic-themed digital home for **Aacharya Saanvi Gupta** — renowned Astrologer, Vastu Consultant, and Numerologist based in Noida, India.

Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**, delivering an editorial-grade luxury experience rooted in Vedic aesthetics.

---

## 🌟 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom luxury theme tokens
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18+ or Node.js 20+
- npm, pnpm, or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd thesaanvigupta

# Install dependencies
npm install

# Start the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command                | Description                                          |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Starts local Next.js development server on port 3000 |
| `npm run build`        | Compiles an optimized production build               |
| `npm run start`        | Starts the production server                         |
| `npm run lint`         | Runs ESLint checks across the codebase               |
| `npm run format`       | Formats all files using Prettier                     |
| `npm run format:check` | Verifies code formatting compliance                  |

---

## 🗺️ Page Architecture

| Route                   | Description                                                                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                     | **Home**: Hero with rotating zodiac wheel, Vedic problem solver, services preview, interactive numerology calculator, podcast carousel, press features, reviews, awards, and booking CTAs. |
| `/about`                | **About**: Aacharya Saanvi Gupta's story, Vedic lineage, philosophy, milestones & honours timeline, client testimonials.                                                                   |
| `/services`             | **Services**: Redirects to `/#services` (Astrology, Vastu, Numerology, Prashna Kundali).                                                                                                   |
| `/services/[slug]`      | **Service Details**: Dedicated pages for `astrology-reading`, `vastu-consultant`, `numerology`, and `prashan-kundali`.                                                                     |
| `/vastu-coaching`       | **Vastu Coaching**: Vedic Vastu masterclasses and certification courses, detailed syllabus, student outcomes, and enrollment.                                                              |
| `/media`                | **Media & Press**: Curated TV broadcasts (NDTV, Zee TV), editorial guidance video cards with pop-up player, Shorts, and podcasts.                                                          |
| `/achievements`         | **Achievements & Recognitions**: National awards, honours by dignitaries (e.g. Shri Yogi Adityanath), credential gallery, and featured articles.                                           |
| `/blog`                 | **Blog Directory**: Paginated listing of all articles fetched from WordPress (`https://www.thesaanvigupta.com/wp-json/wp/v2`).                                                             |
| `/blog/[slug]`          | **Articles & Knowledge**: Deep-dive Vedic guides and astrological analysis in an editorial reading format with breadcrumb navigation.                                                      |
| `/blog/author/[slug]`   | **Author Archive**: All articles written by Aacharya Saanvi Gupta (`/blog/author/saanvigupta-astro`).                                                                                      |
| `/blog/category/[slug]` | **Category Archive**: Articles filtered by WordPress category (e.g. `/blog/category/astrologer`, `/blog/category/numerology`).                                                             |
| `/blog/tag/[slug]`      | **Tag Archive**: Articles filtered by WordPress tag (e.g. `/blog/tag/vastu-expert`).                                                                                                       |
| `/contact`              | **Contact & Consultations**: Interactive appointment form with pre-filled WhatsApp routing, location map, office coordinates, and FAQs.                                                    |
| `/privacy-policy`       | **Privacy Policy**: Data protection, consultation disclaimer, cookie usage, and privacy details.                                                                                           |
| `/terms-and-conditions` | **Terms & Conditions**: Terms of use and service disclaimers.                                                                                                                              |

### Legacy URL Redirects (`next.config.ts`)

- `/services` → `/#services`
- `/services/vastu-coaching` → `/vastu-coaching`
- `/terms-and-conditions.html` → `/terms-and-conditions`
- `/blog.html` → `/blog`
- `/blog/:slug.html` → `/blog/:slug`
- `/blog/page/:n` → `/blog?page=:n`
- `/blog/:kind(category|tag|author)/:slug/page/:n` → `/blog/:kind/:slug?page=:n`

---

## 💎 Key Features & Interactive Components

- **Pop-up Video & Shorts Player (`VideoCard.tsx`)**:
  - Lightweight YouTube thumbnail cards (supporting both standard and `editorial` full-bleed overlay styles) that open a modal pop-up window (`9:16` for Shorts, `16:9` for videos) with backdrop/Escape dismissal.
- **Cookie Preferences (`CookieConsent.tsx`)**:
  - Warm cream/ivory luxury dialog with instant Accept/Reject actions and `localStorage` persistence.
- **Floating Contact Hub (`StickyContact.tsx`)**:
  - Non-intrusive mobile & desktop quick-action pills for "Call Us" and "Message Us" with live pulse indicators.
- **Interactive Lightbox (`AwardPhoto.tsx`)**:
  - Full-screen high-res award viewer with arrow slide navigation and keyboard support.
- **Navigation Dropdowns (`Navbar.tsx`)**:
  - Sleek hover/click dropdowns with custom cosmic glyphs, active indicators, and click-to-dismiss functionality.
- **Numerology Calculator (`NumerologyTool.tsx`)**:
  - Instant Moolank and Bhagyank calculator with planetary rulers and personality breakdowns.
- **Vedic Problem Solver (`ProblemSolver.tsx`)**:
  - Interactive tool mapping everyday dilemmas (career, marriage, health, finances) to planetary insights and solutions.
- **Background Starfield (`StarField.tsx`)**:
  - High-performance HTML5 canvas starfield with twinkling, mouse parallax, and shooting stars (honors `prefers-reduced-motion`).

---

## 🎨 Design System & Palette

The visual identity combines warm ivory, parchment, antique bronze, and deep cocoa:

| Token                | Hex Value | Usage                                      |
| -------------------- | --------- | ------------------------------------------ |
| `cream`              | `#fbf7ef` | Primary light background, cards, modals    |
| `parchment`          | `#f4ecdf` | Secondary warm tinted surfaces, inputs     |
| `latte`              | `#e3c9a6` | Warm golden accents, highlights            |
| `bronze`             | `#8a6a54` | Borders, subtle icons, badges, breadcrumbs |
| `bronze-deep`        | `#5c4334` | Subheadings, prominent bronze accents      |
| `mocha` / `midnight` | `#3e362e` | Headings, hero headers, dark button fills  |
| `cocoa`              | `#2b1f18` | Body text, high-contrast dark accents      |

---

## 📁 Managing Content

All website content is organized cleanly in `src/lib/`:

- **`src/lib/site.ts`**:
  - General site configuration, contact numbers, social links, navigation items.
  - Services data, Vedic problems & solutions, honours, FAQs, and podcasts.
- **`src/lib/blog.ts`**:
  - Blog post metadata, summaries, read times, and editorial article content.
- **`src/lib/google-reviews.ts`**:
  - Verified client reviews, ratings, and feedback.
- **`public/`**:
  - Static media, logo (`public/images/logo.png`), portrait imagery, and badges.

---

## 📄 License & Ownership

© 2026 Aacharya Saanvi Gupta · ASG Consultants. All rights reserved.
Content and guidance are based on traditional Vedic astrology, Vastu Shastra, and numerology.
