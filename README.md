# StudyNook

University library study room booking frontend built with React, Vite, Tailwind CSS, and Framer Motion.

Live Site URL: `https://studynook-client-xbce.vercel.app` (replace after deploying to Vercel)

## Key Features

- Warm editorial university library theme with light/dark mode
- Browse and search study rooms with amenity and price filters
- Room details with real-time booking count and live cost calculation
- Booking system with conflict detection and confirmation modals
- Add, edit, and delete your own room listings
- My Bookings page with cancel confirmation
- JWT auth with http-only cookies (register, login, Google OAuth)
- Route guards that protect private pages without false redirects

## Setup

1. Install dependencies: `npm install`
2. Create a `.env` file with:
   ```
   VITE_API_URL=https://your-api-url.com
   ```
   Do not add a trailing `/` to `VITE_API_URL`.
3. Run locally: `npm run dev`
4. Build for production: `npm run build`

## Deployment

- Deploy to Vercel and add `VITE_API_URL` in Vercel Environment Variables.
- On the backend (Render), set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (no trailing `/`), and `NODE_ENV=production`.
