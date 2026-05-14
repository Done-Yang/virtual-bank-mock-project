# ODB

Monorepo containing the ODB mobile app and its admin dashboard.

## Projects

| Folder | Stack | Purpose |
| --- | --- | --- |
| [odb_app/](odb_app/) | Vite + React 18, Tailwind CSS, Radix UI, MUI | Virtual Bank mobile app (Figma-sourced design) |
| [odb-admin-dashboard/](odb-admin-dashboard/) | Next.js 16, React 19, Tailwind CSS | Admin dashboard for managing ODB |

## Getting started

Each project is installed and run independently.

### Mobile app (`odb_app`)

```bash
cd odb_app
npm install
npm run dev
```

Vite serves the app on its default port (typically `http://localhost:5173`).

### Admin dashboard (`odb-admin-dashboard`)

```bash
cd odb-admin-dashboard
npm install
npm run dev
```

Next.js serves the dashboard at `http://localhost:3000`.

## Project layout

```
ODB/
├── odb_app/                 # Vite + React mobile app
│   ├── src/
│   ├── index.html
│   └── vite.config.ts
└── odb-admin-dashboard/     # Next.js admin dashboard
    ├── app/
    ├── public/
    └── next.config.ts
```

## Scripts

Inside each sub-project:

- `npm run dev` — start the development server
- `npm run build` — produce a production build
- `npm run start` — serve the production build (admin dashboard only)
- `npm run lint` — run ESLint (admin dashboard only)
