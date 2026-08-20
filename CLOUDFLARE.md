# Cloudflare Pages deployment

This project has been converted from the Lovable/TanStack Start setup to a standard Vite + React static SPA.

## Cloudflare Pages settings
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: project root

## Environment variables
Add these in Cloudflare Pages > Settings > Environment variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

The Supabase reviews feature remains client-side and continues to use the existing `reviews` table. The publishable key is intended for browser use; never put a Supabase secret/service-role key in the frontend.

## Local test
1. `npm install`
2. Create `.env` from `.env.example`
3. `npm run build`
4. `npm run dev`
