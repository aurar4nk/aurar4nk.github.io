create extension if not exists pgcrypto;
create table if not exists public.staff_profiles(user_id uuid primary key references auth.users(id) on delete cascade,display_name text not null,role text not null check(role in ('founder','manager','hr','marketing','coach','staff')),active boolean not null default true,created_at timestamptz default now());
create table if not exists public.recruitment_applications(id uuid primary key default gen_random_uuid(),full_name text not null,nickname text not null,age int not null check(age between 13 and 99),player_id text,country text not null,availability text,experience text,requested_role text not null,discord text,presentation text,status text not null default 'Pendiente' check(status in ('Pendiente','En revisión','Aprobado','Rechazado')),reviewer_id uuid references auth.users(id),reviewed_at timestamptz,decision_note text,created_at timestamptz default now());
create table if not exists public.admin_audit(id bigint generated always as identity primary key,actor_id uuid references auth.users(id),action text not null,application_id uuid references public.recruitment_applications(id),created_at timestamptz default now());
alter table public.staff_profiles enable row level security; alter table public.recruitment_applications enable row level security; alter table public.admin_audit enable row level security;
create or replace function public.current_staff_role() returns text language sql stable security definer set search_path=public as $$ select role from public.staff_profiles where user_id=auth.uid() and active=true limit 1 $$;
create policy "profile read" on public.staff_profiles for select to authenticated using(user_id=auth.uid() or public.current_staff_role()='founder');
create policy "founder manages profiles" on public.staff_profiles for all to authenticated using(public.current_staff_role()='founder') with check(public.current_staff_role()='founder');
create policy "reviewers read applications" on public.recruitment_applications for select to authenticated using(public.current_staff_role() in ('founder','manager','hr'));
create policy "reviewers update applications" on public.recruitment_applications for update to authenticated using(public.current_staff_role() in ('founder','manager','hr')) with check(public.current_staff_role() in ('founder','manager','hr'));
create policy "founder reads audit" on public.admin_audit for select to authenticated using(public.current_staff_role()='founder');
create policy "reviewers write audit" on public.admin_audit for insert to authenticated with check(public.current_staff_role() in ('founder','manager','hr'));
-- No habilitar INSERT anónimo. Conectar el formulario público mediante Edge Function con CAPTCHA y rate limiting.
-- Tras invitar al fundador en Auth, asignarlo:
-- insert into public.staff_profiles(user_id,display_name,role) select id,'Fundador AURA R4NK','founder' from auth.users where email='TU_CORREO';
