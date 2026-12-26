-- ============================================================
-- Resumify Cloud Database Schema (Supabase / PostgreSQL)
-- Run this SQL once in your Supabase SQL Editor to enable
-- global cross-device sync (Mobile + Laptop anywhere).
-- ============================================================

-- 1. Profiles table (mirrors authenticated users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  email text not null,
  avatar text default '',
  created_at timestamptz default now() not null
);

alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- 2. Resumes table (auto-synced across all devices)
create table if not exists public.resumes (
  id text primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  template_id text not null default 'corporate',
  theme_color text not null default '#1b365d',
  font_family text not null default '''Merriweather'', serif',
  font_size integer not null default 13,
  data_json jsonb not null,
  updated_at timestamptz default now() not null
);

alter table public.resumes enable row level security;

create policy "Users can view own resumes" on public.resumes
  for select using (auth.uid() = user_id);
create policy "Users can insert own resumes" on public.resumes
  for insert with check (auth.uid() = user_id);
create policy "Users can update own resumes" on public.resumes
  for update using (auth.uid() = user_id);
create policy "Users can delete own resumes" on public.resumes
  for delete using (auth.uid() = user_id);

-- 3. Saved PDFs Vault table (stores generated PDFs per user)
create table if not exists public.saved_pdfs (
  id text primary key,
  user_id uuid references auth.users on delete cascade not null,
  resume_id text,
  title text not null,
  file_name text not null,
  template_id text not null,
  file_size integer not null,
  pdf_base64 text not null,
  created_at timestamptz default now() not null
);

alter table public.saved_pdfs enable row level security;

create policy "Users can view own PDFs" on public.saved_pdfs
  for select using (auth.uid() = user_id);
create policy "Users can insert own PDFs" on public.saved_pdfs
  for insert with check (auth.uid() = user_id);
create policy "Users can delete own PDFs" on public.saved_pdfs
  for delete using (auth.uid() = user_id);
