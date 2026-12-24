# F&M Associates — Backend API

Express + MongoDB (Mongoose) + JWT REST API for F&M Associates Corporate Website & Admin CMS.

## Scripts
- `npm start` — Run production server (`src/server.js`)
- `npm run dev` — Run development server with watch mode
- `npm run seed` — Seed initial corporate data & admin user
- `npm run db:export` — Export all MongoDB collections to `exports/`
- `npm run db:import` — Import `exports/fnm_associates_full_export.json` into MongoDB

## Environment Variables
Copy `.env.example` to `.env` and set `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN`.
