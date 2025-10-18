# Abdihafiid — Futuristic 3D Portfolio (Vite + React + TypeScript)

A dark-first, Tailwind-powered React application that will evolve into Abdihafiid's immersive 3D portfolio. This scaffold delivers the foundations for rapid experimentation with WebGL scenes while keeping a clean developer experience.

## ✨ Features

- **Vite + React + TypeScript** for a fast, modern front-end toolchain
- **Tailwind CSS** with custom theme tokens tuned for ambient sci-fi visuals
- Pre-configured **ESLint** + **Prettier** integration to keep the codebase consistent
- **Husky** & **lint-staged** to guard every commit with linting/formatting
- Initial hero layout with a holographic 3D scene placeholder and configurable site metadata

## 📁 Project Structure

```
├── public/               # Static assets served as-is
├── src/
│   ├── assets/           # Image, SVG, and media assets
│   ├── components/       # Reusable UI components (HeroCard, ScenePlaceholder, ...)
│   ├── sections/         # Page sections composed of components
│   ├── styles/           # Global Tailwind styles and tokens
│   ├── config/           # Application configuration (site copy, socials, etc.)
│   ├── lib/              # Utilities and helper modules
│   ├── App.tsx           # Root application shell
│   └── main.tsx          # React entry point
├── tailwind.config.js    # Tailwind theme configuration
├── postcss.config.js     # PostCSS plugins
├── eslint.config.js      # ESLint flat configuration
├── .prettierrc           # Prettier formatting rules
└── README.md             # Project documentation
```

## 🛠️ Prerequisites

- Node.js **18.18+** or **20+**
- npm **9+**

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## 🧹 Quality Gates

| Command           | Description                                             |
| ----------------- | ------------------------------------------------------- |
| `npm run lint`    | Runs ESLint with Prettier integration                   |
| `npm run format`  | Formats the entire codebase using Prettier              |
| `npm run prepare` | Installs Husky git hooks (automatically run on install) |

Every commit triggers Husky + lint-staged to run ESLint (with autofix) and Prettier on staged files. Fix any reported issues before committing changes.

## 🎨 Styling & Theming

- Tailwind operates in **class-based dark mode** to ensure dark styling by default
- Custom theme tokens (`background`, `foreground`, `accent`, `card`, etc.) live in `tailwind.config.js`
- Global styles (fonts, base layers, selection colors) are defined in `src/styles/global.css`

## 🧭 Site Configuration

Update `src/config/site.ts` to customise the portfolio:

- `name`, `role`, and `tagline`
- Social links, spotlight projects, and highlighted skills
- Location and availability text shown in the hero module

## 🔮 Next Steps

- Replace the `ScenePlaceholder` component with a real WebGL / React Three Fiber experience
- Flesh out additional sections (projects, timeline, contact)
- Integrate content management or data loading as needed

---

Crafted with care for Abdihafiid’s upcoming 3D journey. Happy building!
