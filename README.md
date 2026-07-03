# Meltora Treats

Astro website for Meltora Treats, a homemade dessert brand in Dammaiguda, Hyderabad.

## Admin Login

Admin dashboard: `/admin/`

Demo credentials:

```text
Email: admin@meltora.com
Password: 
```

## Commands

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local development server |
| `npm run build` | Build production files to `dist/` |
| `npm run preview` | Preview the production build locally |

For this workspace, start the dev server in background mode with:

```sh
npm run astro -- dev --background
```

Manage it with:

```sh
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

## Firebase Hosting

Production output is generated in `dist/` and deployed with Firebase Hosting.

```sh
npm run build
firebase deploy --only hosting --project meltoratreat
```

Live site: https://meltoratreat.web.app