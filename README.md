<div align="center">

# ⚡ GRIZZLY ENERGY

### *Fuel your wild side.*

An interactive **3D product showcase & e-commerce experience** built with **React**, **TypeScript**, **Three.js / WebGL**, and **Vite** — crafted end-to-end by **Rishv Miyani**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://three-js-gsap-3d-website.vercel.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)

<br/>

[🌐 Live Demo](https://three-js-gsap-3d-website.vercel.app/) · [✨ Highlights](#-highlights) · [🍹 Flavors](#-the-flavor-lineup) · [🚀 Quick Start](#-quick-start) · [🏗️ Architecture](#️-project-architecture) · [🛠️ Scripts](#️-available-scripts) · [👤 Author](#-author)

</div>

---

## ✨ Highlights

Grizzly Energy is designed to feel **physical, futuristic, and product-first** — not like a template.

- 🧊 **Real-Time 3D WebGL Can** — Custom-modeled aluminum can geometry, studio reflections, PBR normal/surface maps, and KTX2 GPU-compressed textures.
- 🎬 **Scroll-Driven Choreography** — Continuous camera transitions, lighting shifts, flavor reveals, and interactive HUD synchronized with smooth scroll.
- 🎨 **Dynamic Flavor Themes** — Every flavor drives its own accent tokens, lighting rig, label artwork, and atmospheric backdrop.
- 🛒 **Full E-Commerce Flow** — Shop catalog, product detail pages (PDP), custom **Mix Your Pack** builder (6 / 12 / 24 cans), slide-out bag drawer, and checkout.
- 🧭 **Interactive Flavor Finder** — Guided flavor selector tailored to taste and vibe.
- 🔊 **Optional Spatial Audio** — Subtle interactive sound design with a clean mute toggle.
- ⚡ **Performance First** — Device-power detection, GPU-friendly transforms, lazy-loaded routes, and static fallback support.
- ♿ **Accessible & Responsive** — Keyboard navigation, screen-reader labels, reduced-motion support, and mobile-first layouts.
- 🔍 **SEO Ready** — Per-route metadata, Open Graph cards, JSON-LD structured data, and static prerendering.

---

## 🍹 The Flavor Lineup

| Flavor | Edition | Profile |
| :--- | :--- | :--- |
| 🔵 **Blue Raspberry** | Core | Crisp, electric berry kick |
| 🥭 **Mango Fuego** | Core | Bold tropical mango with a fiery edge |
| 🍉 **Watermelon** | Core | Juicy, ice-cold refreshment |
| 🍓 **Strawberry Kiwi** | Core | Sweet berry balanced with tart kiwi |
| 🍑 **Peach** | Core | Smooth orchard peach finish |
| 🟣 **Blackout Berry** | Limited | Deep dark berries — night batch |
| 🌸 **Falsa Frost** | Limited | Sweet-tart summer berry, served cold |
| ☕ **Cold Coffee** | Limited | Smooth cold brew with milk |

---

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/rishvmiyani/three.js-gsap-3d-website.git

# 2. Navigate into the project
cd three.js-gsap-3d-website

# 3. Install dependencies
npm install

# 4. Start the local dev server
npm run dev
```

Open `http://localhost:5173` in your browser and scroll through the experience.

---

## 🏗️ Project Architecture

```text
├── public/                 # Branding, KTX2 textures, thumbnails, social previews
├── src/
│   ├── audio/              # Optional Web Audio manager
│   ├── components/         # UI & page components (Hero, Shop, PDP, Cart, About, etc.)
│   ├── data/               # Single source of truth for brand, flavors, benefits & FAQ
│   ├── hooks/              # Smooth scroll, keyboard, lamp & swipe hooks
│   ├── seo/                # Dynamic head tags, JSON-LD schema & prerender helpers
│   ├── store/              # Persistent cart state management
│   ├── styles/             # Modular CSS design system & flavor tokens
│   ├── types/              # Shared TypeScript definitions
│   ├── webgl/              # Three.js scene manager, can physics, shaders & lighting
│   ├── __tests__/          # Unit tests
│   ├── App.tsx             # Root router & layout shell
│   └── main.tsx            # Entry point
├── tests/e2e/              # Playwright end-to-end, a11y & SEO test suites
├── index.html              # Base HTML & default SEO tags
├── vite.config.ts          # Vite bundler configuration
└── tsconfig.json           # TypeScript configuration
```

---

## 🛠️ Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npx tsc --noEmit` | Run strict TypeScript typechecking |
| `npm test` | Run unit tests |
| `npx playwright test` | Run end-to-end browser tests |

---

## 🧭 Routes Overview

| Route | Description |
| :--- | :--- |
| `/` | Interactive 3D home experience & scroll showcase |
| `/shop` | Full catalog of all flavors |
| `/products/:slug` | Dedicated 3D product detail page |
| `/mix` | Build a custom 6, 12, or 24 can pack |
| `/limited` | Limited edition drops showcase |
| `/quality` | Ingredients, quality & standards |
| `/about` | Brand story & creator profile |
| `/cart` & `/checkout` | Shopping bag & checkout flow |
| `/privacy` | Privacy information |

---

## 🎯 Engineering Standards

- **Strict TypeScript** across components, data, WebGL, and tests
- **GPU-Accelerated Motion** using transforms & opacity (zero layout thrashing)
- **Clean Resource Disposal** for Three.js geometries, materials, and textures
- **Client-Safe Boundaries** for `window`, `document`, WebGL, and Audio APIs
- **Reduced Motion Support** respecting `prefers-reduced-motion`

---

## 👤 Author

<div align="center">

**Rishv Miyani**

[![GitHub](https://img.shields.io/badge/GitHub-rishvmiyani-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rishvmiyani)

<br/>

<sub>⚡ Crafted with care · Fuel your wild side</sub>

</div>
