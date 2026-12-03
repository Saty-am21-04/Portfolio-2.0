# Satyam.Dev — Portfolio 2.0

**Live Site:** [satyam-portfolio-bx9q.onrender.com](https://satyam-portfolio-bx9q.onrender.com)

Personal portfolio of **Satyam Mondal** (`Satyam.Dev`) — 3rd-year B.Tech Computer Science & Engineering undergraduate at **RCC Institute of Information Technology (RCCIIT)**, Kolkata, India.

Built with **React 19**, **Vite 7**, **Tailwind CSS**, and **Framer Motion**, structured with a clean client-side **MVC** separation, **Cloudinary** responsive media delivery, interactive project previews, scroll-linked animations, and a Markdown-driven resume preview with live `.docx` export.

---

## Key Features

- **Client-Side MVC Architecture:**
  - `src/models/` — Centralized domain models for profile, academics, hackathon achievements, categorized skills, and featured projects.
  - `src/services/` — Cloudinary responsive image URL & `srcSet` builder (`f_auto,q_auto,dpr_auto`), resume Markdown parser, and in-browser `.docx` generator.
  - `src/controllers/` — Custom hooks for `IntersectionObserver` section tracking + clean URL scrolling, navbar mobile drawer state, body scroll locking, and multi-mode project previews.
  - `src/components/` — Presentational views including `Hero` (with Framer Motion 3D tilt), `About` (academic progression + hackathon achievements), `Skills`, `Projects` (flagship cards, screen carousels, compact live embeds, architecture explorer, and case-study modal), `ResumeModal`, `Contact`, and `ScrollProgress`.
- **Single-Source Editable Resume (`src/assets/resume.md`):** Powers both the on-site A4 **Resume Preview** modal (with clickable links and Print/PDF support) and the in-browser **Download `.docx`** exporter.
- **Media Performance:** Serves background and project media through Cloudinary (`uczztjxu`) with `f_auto,q_auto`, responsive `srcSet` widths, high-priority hero preloading, lazy loading for below-the-fold previews, and lightweight `.webp` local fallbacks.
- **Scroll-Linked Motion & Accessibility:** Top scroll progress bar, hero parallax depth, and scroll-scrubbed academic timeline & project cards with `MotionConfig reducedMotion="user"` and CSS `prefers-reduced-motion` support.
- **Hardened Static Deployment:** Configured for **Render Static Site** (`render.yaml`) with `sourcemap: false`, SPA fallback routing (`/* -> /index.html`), clean `/` URL enforcement, and security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

---

## Project Structure

```text
satyam-portfolio/
├── public/
│   ├── _redirects                       # Netlify SPA fallback rule
│   ├── favicon.svg                      # Custom Satyam.Dev favicon
│   └── images/                          # Lightweight .webp fallback assets
├── src/
│   ├── assets/
│   │   └── resume.md                    # Single editable resume source (preview & .docx export)
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectCaseStudyModal.jsx
│   │   ├── ProjectPreview.jsx
│   │   ├── Projects.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── ScrollProgress.jsx
│   │   └── Skills.jsx
│   ├── controllers/
│   │   ├── useBodyScrollLock.js
│   │   ├── useNavbarController.js
│   │   ├── useProjectPreviewController.js
│   │   └── useScrollSection.js
│   ├── models/
│   │   ├── profileModel.js
│   │   ├── projectsModel.js
│   │   └── skillsModel.js
│   ├── services/
│   │   ├── cloudinary.js
│   │   ├── resumeDocx.js
│   │   └── resumeParser.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── render.yaml                          # Render Static Site Blueprint
├── tailwind.config.js
└── vite.config.js
```

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   > Only `VITE_CLOUDINARY_CLOUD_NAME` is exposed to the client bundle. Never prefix API secrets with `VITE_`.

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Lint & production build:**
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

---

## Deployment on Render

This repository includes a [render.yaml](./render.yaml) Blueprint configured as a **Render Static Site** (live at [satyam-portfolio-bx9q.onrender.com](https://satyam-portfolio-bx9q.onrender.com)):
- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `dist`
- **Rewrite Rule:** `/* -> /index.html`
- **Security Headers:** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`
- **Environment Variable:** `VITE_CLOUDINARY_CLOUD_NAME=uczztjxu`
