# My Stylist

A standalone Next.js starter for a private, iPhone-friendly personal stylist and wardrobe app. This is a separate project from DSP ReLoved: create a new GitHub repository and a new Supabase project for it.

## Included in this starter
- Mobile-first interface with Today, Wardrobe, Capsules, Outfit ideas and Wardrobe audit sections.
- Starter style profile based on the user's provisional Deep Winter palette, preferred comfortable fit, 172 cm height and usual UK 14 size.
- Add wardrobe pieces, assign themes, and classify Keep / Tweak / Replace.
- Outfit photo upload and server-side OpenAI vision analysis endpoint.
- Supabase SQL schema with per-user row-level security for garments and outfit history.
- `.env.example` with required configuration names.

## Run locally
1. Install Node.js 20.9 or later.
2. Copy `.env.example` to `.env.local` and add keys.
3. Run `npm install` then `npm run dev`.
4. Open http://localhost:3000.

## Deploy separately to GitHub + Vercel
1. Create a brand-new GitHub repository named `my-stylist` (do not select or reuse the DSP ReLoved repository).
2. Upload/push the contents of this folder to that new repository.
3. In Vercel, import the new `my-stylist` repository as a new project.
4. Create a brand-new Supabase project for My Stylist. Never use the ReLoved Supabase project or its credentials.
5. Run `supabase/schema.sql` in the new Supabase SQL editor.
6. Add the environment variables from `.env.example` in Vercel. `OPENAI_API_KEY` is required for photo analysis. Keep all secret keys server-side; never prefix secret keys with `NEXT_PUBLIC_`.
7. Redeploy.

## Important current prototype limits
- The first version uses browser state for the wardrobe and outfit history; these are not yet synced to Supabase or retained across devices. The SQL schema is included for the next integration step.
- The analysis endpoint uses the OpenAI Responses API and needs a valid server-side API key and a model available to that key.
- Before real personal use, add Supabase Auth, private Storage buckets for outfit/garment photos, and authenticated database read/write operations. Do not store sensitive photos in public buckets.
- AI feedback is styling guidance, not an objective body or colour diagnosis. The colour profile is deliberately provisional.
