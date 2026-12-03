# Satyam.Dev — Portfolio

Personal portfolio of **Satyam Mondal** (`Satyam.Dev`) — 3rd-year B.Tech Computer Science & Engineering undergraduate at **RCC Institute of Information Technology (RCCIIT)**, Kolkata, India.

Built with **React 19**, **Vite 7**, **Tailwind CSS**, and **Framer Motion**, structured with a clean client-side **MVC** separation, **Cloudinary** responsive media delivery, interactive project previews, and scroll-linked animations.

---

## Key Features

- **Client-Side MVC Architecture:**
  - `src/models/` — Centralized domain models for profile, academics, categorized skills, and featured projects.
  - `src/services/` — Cloudinary responsive image URL & `srcSet` builder (`f_auto,q_auto,dpr_auto`) with local fallbacks.
  - `src/controllers/` — Custom hooks for `IntersectionObserver` section tracking, navbar mobile drawer state, and multi-mode project previews.
  - `src/components/` — Presentational views including `Hero`, `About` (with academic progression), `Skills`, `Projects` (interactive screen carousels, live embeds, architecture layers, and case-study modal), `Contact`, and `ScrollProgress`.
- **Media Performance:** Serves background and project media through Cloudinary (`uczztjxu`) with `f_auto,q_auto`, responsive `srcSet` widths, high-priority hero preloading, and lazy loading for below-the-fold previews.
- **Scroll-Linked Motion:** Top scroll progress bar, hero parallax depth, and scroll-scrubbed academic timeline & project cards with `MotionConfig reducedMotion="user"` and CSS `prefers-reduced-motion` support.
- **Deployment Ready:** Configured for **Render Static Site** (`render.yaml`) and **Netlify** (`public/_redirects`).

---

## Project Structure

```text
satyam-portfolio/
├── public/
│   ├── _redirects               # Netlify SPA fallback rule
│   ├── favicon.svg              # Custom Satyam.Dev favicon
│   └── images/                  # Lightweight local fallback assets
├── src/
│   ├── assets/
│   │   └── resume.md            # Single editable resume source (powers preview & .docx export)
│   ├── components/              # View layer (Hero, About, Skills, Projects, Contact, Navbar)
│   ├── controllers/             # Stateful UI & scroll controllers
│   ├── models/                  # Profile, skills, and project data models
│   ├── services/                # Cloudinary delivery, resume parser & .docx generator
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── render.yaml                  # Render Static Site blueprint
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

## Deployment on Render (Recommended: Static Site)

This repository includes a [render.yaml](./render.yaml) blueprint configured as a **Render Static Site**:
- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `dist`
- **Rewrite Rule:** `/* -> /index.html` (handles client-side routing cleanly)
- **Environment Variable:** `VITE_CLOUDINARY_CLOUD_NAME=uczztjxu`

To deploy, connect the GitHub repository in Render as a Blueprint (or Static Site with the settings above).
