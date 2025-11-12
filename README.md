# Weezoo Prod — React + Tailwind frontend

This repository contains a React + Vite frontend for the Weezoo Prod marketing site. The UI uses Tailwind CSS utility classes. The repository already includes mock data and a Home page; I scaffolded the lightweight UI components and a toast provider.

What I added
- `src/mock.js` — mock data (packs, services, contact, images)
- `src/pages/Home.jsx` — the main page built with Tailwind classes
- `src/components/ui/` — small presentational components:
  - `Button.jsx`, `Card.jsx`, `Input.jsx`, `Textarea.jsx`, `Badge.jsx`
- `src/hooks/` — toast context & hook:
  - `toast-context.jsx` (context)
  - `toast-provider.jsx` (UI provider component)
  - `use-toast.jsx` (hook to call toasts)
- `src/App.jsx` — app entry rendering `<Home />` wrapped by `ToastProvider`

Notes about entry point
- `src/main.jsx` mounts the app and imports `./App.jsx`. The site entry is `App.jsx` (rendered from `main.jsx`).

How to run (locally)

1. Install dependencies (if not already):

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the dev URL printed by Vite (typically http://localhost:5173)

I did not run any commands per your request; the steps above are the exact commands to run locally.

Developer tips / next steps
- If you want richer UI components, replace the simple presentational components in `src/components/ui/` with your design system or a component library.
- The `toast-provider.jsx` is minimal; you can replace it with a library (like Radix + shadcn/ui toast or react-hot-toast) for production.
- For forms, integrate a back-end POST endpoint or an email service; currently the contact form only shows a toast and clears fields.

If you want, I can:
- Wire form submission to an API endpoint (mocked / real)
- Improve component accessibility and add unit tests
- Add TypeScript types (rename to .tsx and add tsconfig)
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
