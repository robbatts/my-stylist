-- Create a NEW Supabase project for My Stylist. Do not reuse the DSP ReLoved project.
create extension if not exists pgcrypto;
create table if not exists public.garments (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 name text not null, category text not null, colour text, themes text[] not null default '{}',
 status text not null default 'Keep' check (status in ('Keep','Tweak','Replace')),
 notes text, image_path text, wear_count integer not null default 0, created_at timestamptz not null default now()
);
create table if not exists public.outfits (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 theme text, photo_path text, analysis text, worn_on date not null default current_date, created_at timestamptz not null default now()
);
create table if not exists public.outfit_garments (
 outfit_id uuid not null references public.outfits(id) on delete cascade,
 garment_id uuid not null references public.garments(id) on delete cascade,
 primary key(outfit_id, garment_id)
);
alter table public.garments enable row level security;
alter table public.outfits enable row level security;
alter table public.outfit_garments enable row level security;
create policy "Users manage own garments" on public.garments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own outfits" on public.outfits for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own outfit links" on public.outfit_garments for all using (exists(select 1 from public.outfits o where o.id=outfit_id and o.user_id=auth.uid())) with check (exists(select 1 from public.outfits o where o.id=outfit_id and o.user_id=auth.uid()));
