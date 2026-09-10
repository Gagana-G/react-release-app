<<<<<<< HEAD
# Release Readiness Dashboard

A mobile-responsive "Release readiness" dashboard, rebuilt in React with Tailwind CSS.
It shows an overall readiness score, key metrics, release gates, and a story-to-test
traceability view — with plain-language explanations aimed at people who are new to
the tool.

## Tech stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/) — dev server and build tool
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [lucide-react](https://lucide.dev/) — icons

## Project structure

```
release-readiness/
├── index.html            Entry HTML page
├── package.json           Project metadata and dependencies
├── package-lock.json       Exact locked dependency versions
├── vite.config.js          Vite build/dev config
├── tailwind.config.js      Tailwind content paths and theme
├── postcss.config.js       PostCSS plugins (Tailwind + Autoprefixer)
├── src/
│   ├── main.jsx            React entry point, mounts <App />
│   ├── App.jsx              The dashboard itself (all UI + sample data)
│   └── index.css            Tailwind's base/components/utilities layers
└── README.md
```

## Getting started

You'll need [Node.js](https://nodejs.org/) 18 or later installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (with hot reload)
npm run dev
```

Then open the URL Vite prints in your terminal (usually `http://localhost:5173`).

### Building for production

```bash
npm run build
```

This outputs a static, deployable site to the `dist/` folder. You can preview the
production build locally with:

```bash
npm run preview
```

## Customizing the data

All the dashboard's content — sidebar links, the readiness score, metric tiles,
release gates, and the priority story list — lives in plain JavaScript arrays and
constants near the top of `src/App.jsx` (e.g. `NAV_SECTIONS`, `GATES`,
`METRIC_TILES`, `PRIORITY_STORIES`). Edit those values to connect real data; the
layout and interactions (tabs, expandable cards, the mobile menu) don't need to
change.

## Responsive behavior

- **Desktop (≥768px):** fixed sidebar, multi-column tiles and metrics.
- **Mobile (<768px):** sidebar becomes a slide-in drawer opened with the menu
  button in the top bar; content stacks into a single column.

## Browser support

Any modern evergreen browser (Chrome, Edge, Firefox, Safari). No Internet
Explorer support.
=======
# react-release-app
>>>>>>> 4370d7ddc8b4fa4ff5d1ccb713d912776d77661a
