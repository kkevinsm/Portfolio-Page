<div align="center">

# Kevin Safrisal Maulana — Portfolio

**Bridging Industrial Automation, Enterprise SDLC Governance, and Modern Web Engineering.**

[![Live Site](https://img.shields.io/badge/Live-kevinsafrisal.web.id-CBEF6C?style=for-the-badge&logo=cloudflare&logoColor=121212)](https://kevinsafrisal.web.id)
[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)

</div>

---

## Overview

Personal portfolio website of **Kevin Safrisal Maulana** — 2026 Automation Electrical Engineering graduate from **Institut Teknologi Sepuluh Nopember (ITS)**, showcasing work across **Industrial Automation (PLC / SCADA / IIoT)**, **Full-Stack Web Engineering**, and **IT Project Management**.

Designed with a **Gallery Monochrome & Deep Indigo Mist** dark theme accented with micro acid lime (`#CBEF6C`), tactile film-grain textures, and GPU-friendly motion across desktop, foldable, and mobile viewports.

---

## Key Features

- **Interactive 3D Booster Pack (`Kev's Booster Pack ex`)** — Custom WebGL/GLSL holographic foil pack with drag-to-tear opening animation and collectible Pokédex-style project cards ([`BoosterPack3D.tsx`](app/components/BoosterPack3D.tsx), [`pokedexCardRenderer.ts`](app/components/pokedexCardRenderer.ts)).
- **Flippable Trading Card Carousel** — Infinite horizontal showcase of client websites, industrial MES dashboards, and AI platforms with 3D pointer tilt and front/back spec views ([`FreelanceSection.tsx`](app/components/FreelanceSection.tsx)).
- **Live GitHub Activity Pulse** — Real-time 26-week contribution heatmap, recently pushed repositories, and public event feed via GitHub REST API ([`GitHubActivityView.tsx`](app/components/GitHubActivityView.tsx)).
- **ATS-Ready CV Modal** — Built-in interactive resume preview with one-click Print / Save PDF support ([`CvModal.tsx`](app/components/CvModal.tsx)).
- **Experience & Academic Timeline** — Responsive timeline covering internships at PT Bank Negara Indonesia, PT SHARP Electronics Indonesia, PT Petrokimia Gresik, and PT Pertamina Trans Kontinental, plus ITS research projects ([`ExperienceSection.tsx`](app/components/ExperienceSection.tsx), [`EducationSection.tsx`](app/components/EducationSection.tsx)).
- **SEO & Edge Delivery** — Static export (`output: "export"`) with [`robots.ts`](app/robots.ts), [`sitemap.ts`](app/sitemap.ts), OpenGraph/Twitter metadata, and `schema.org` JSON-LD structured data, deployed on **Cloudflare Workers**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16.3 (App Router, Turbopack, Static Export), React 19, TypeScript 5 |
| **Styling & Motion** | Tailwind CSS v4, Framer Motion 13, Custom CSS Design System |
| **3D / Graphics** | Custom WebGL / GLSL Shaders, HTML5 Canvas Texture Rendering, Pure SVG |
| **Integrations** | GitHub Public API, GitHub Contributions API, Web3Forms |
| **Hosting & Edge** | Cloudflare Workers & Assets (`wrangler`), Custom Domain (`kevinsafrisal.web.id`) |

---

## Project Structure

```text
portfolio/
├── app/
│   ├── components/
│   │   ├── BoosterPack3D.tsx        # 3D holographic booster pack (WebGL/GLSL)
│   │   ├── ContactSection.tsx       # Direct contact channels & Web3Forms form
│   │   ├── CvModal.tsx              # ATS CV preview & print modal
│   │   ├── EducationSection.tsx     # ITS education & campus research cards
│   │   ├── ExperienceSection.tsx    # Career timeline (desktop 3-col / mobile 1-col)
│   │   ├── Footer.tsx               # Footer & smooth back-to-top control
│   │   ├── FreelanceSection.tsx     # Flippable trading card portfolio carousel
│   │   ├── GitHubActivityView.tsx   # Live 26-week heatmap, repos & events
│   │   ├── HeroSection.tsx          # Hero intro, stats & 3D booster pack
│   │   ├── MotionProvider.tsx       # Framer Motion reduced-motion config
│   │   ├── Navbar.tsx               # Floating glass navbar + mobile drawer
│   │   ├── SkillsSection.tsx        # Categorized engineering & creative stack
│   │   ├── TiltCard.tsx             # 3D pointer tilt wrapper
│   │   └── pokedexCardRenderer.ts   # Canvas renderer for collectible cards
│   ├── hooks/
│   │   └── useCanHover.ts           # Touch-safe hover detection hook
│   ├── globals.css                  # Theme tokens, gradients & responsive grids
│   ├── layout.tsx                   # Root metadata, OpenGraph & JSON-LD schema
│   ├── page.tsx                     # Main landing page composition
│   ├── robots.ts                    # Static robots.txt generator
│   └── sitemap.ts                   # Static sitemap.xml generator
├── public/                          # Images, logos & card assets
├── next.config.ts                   # Static export configuration
└── wrangler.jsonc                   # Cloudflare Workers assets & custom domain
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Deploy

```bash
# Build static output into ./out
npm run build

# Build and deploy to Cloudflare Workers
npm run deploy
```

---

## Connect

- **Website**: [kevinsafrisal.web.id](https://kevinsafrisal.web.id)
- **LinkedIn**: [linkedin.com/in/kevinsafrisal](https://www.linkedin.com/in/kevinsafrisal/)
- **GitHub**: [github.com/kkevinsm](https://github.com/kkevinsm)
- **Email**: [kevinsafrisal@gmail.com](mailto:kevinsafrisal@gmail.com)
