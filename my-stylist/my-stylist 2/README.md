# My Stylist

A private personal wardrobe and outfit companion. This project is intentionally separate from DSP ReLoved.

## Stack
- Next.js App Router
- Supabase Auth, Postgres and private Storage bucket `wardrobe-photos`
- OpenAI Responses API for outfit photo analysis

## Required Vercel environment variables
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase publishable key (or legacy anon key)
- `OPENAI_API_KEY`: OpenAI API key (server-side only; never use a `NEXT_PUBLIC_` prefix)

Do not add the Supabase service-role key to the browser app. The client uses Supabase Auth and row-level security.

## Supabase setup
1. Create a dedicated Supabase project for My Stylist.
2. Run `supabase/schema.sql` once in SQL Editor.
3. Create a private Storage bucket named `wardrobe-photos`.
4. Add Storage policies allowing authenticated users to access only files under their own user-id folder. The app stores outfit photos at `<auth.uid()>/outfits/<filename>`.
5. In Authentication > URL Configuration, set the Site URL to the deployed Vercel URL. Add the same URL (and its preview URL if needed) to Redirect URLs.
6. In Authentication > Providers, ensure Email is enabled. If email confirmation is enabled, users must confirm their email before signing in.

## Local development
```bash
npm install
npm run dev
```

## Notes
- The wardrobe and outfit history are stored in Supabase, not browser local storage.
- Outfit photos are uploaded to the private bucket and displayed using short-lived signed URLs.
- AI photo analysis requires `OPENAI_API_KEY`. Without it, analysis returns a configuration error; the rest of the app can still be used.
- The profile in `lib/profile.ts` is a provisional starting point and should be editable/refined as the user tests colours and outfits.
