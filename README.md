# Cocktail Landing Page

A premium cocktail landing page built with React, TypeScript, Vite, GSAP, and Tailwind CSS. The experience combines editorial-style layouts, responsive design, interactive cocktail navigation, and scroll-driven animations.

![Cocktail landing page preview](./public/readme/thumbnail.png)

## Features

- Animated hero section with split-text transitions and parallax foliage
- Scroll-synchronized product video
- Responsive navigation and mobile-friendly layouts
- Cocktail and mocktail menus with pricing
- Interactive carousel for featured drinks
- Scroll-triggered section animations
- About, artistry, menu, and contact sections
- Optimized static assets for images, fonts, and video

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [GSAP](https://gsap.com/) and `@gsap/react`
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Responsive](https://www.npmjs.com/package/react-responsive)
- [Oxlint](https://oxc.rs/docs/guide/usage/linter/)

## Getting Started

### Prerequisites

- Node.js 20.19 or later
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd gsap-master
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown by Vite in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the project and create a production build |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
.
├── public
│   ├── fonts
│   ├── images
│   ├── readme
│   └── videos
├── src
│   ├── components
│   │   └── gsap-examples
│   ├── constants
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Animation Architecture

GSAP plugins are registered in `src/App.tsx` and used throughout the page:

- `ScrollTrigger` powers scroll-linked animations and video playback.
- `SplitText` creates character and line-based text reveals.
- `useGSAP` keeps animation lifecycle and cleanup aligned with React components.
- `react-responsive` adjusts animation behavior for mobile and desktop layouts.

## Production Build

Create an optimized build with:

```bash
npm run build
```

The output is generated in the `dist` directory and can be deployed to any static hosting provider.

## Customization

- Update menu items and page content in `src/constants/index.ts`.
- Modify page sections in `src/components/`.
- Adjust global styles and responsive rules in `src/index.css`.
- Replace media files in `public/images/` and `public/videos/`.
