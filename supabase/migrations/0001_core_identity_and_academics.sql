-- ============================================================================
-- MMMUT Connect — Migration 0001: Core Identity, Academics, RBAC & Audit Logs
--
-- SECURITY & DATA NOTES:
-- - Zero university seed data, demo accounts, or hardcoded admin emails.
-- - Self-registration ALWAYS assigns role = 'student' and is_verified = false,
--   ignoring any role value supplied by client metadata.
-- - Non-admin users cannot escalate their own role or verification status.
-- - Row Level Security (RLS) is enabled on every table.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Types
-- ----------------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('student', 'faculty', 'admin');
  end if;
end $$;

-- ----------------------------------------------------------------------------
-- 2. Academic Structure Tables
-- ----------------------------------------------------------------------------
create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.academic_terms (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  starts_on date,
  ends_on date,
  is_current boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint academic_terms_dates_valid check (
    starts_on is null or ends_on is null or ends_on >= starts_on
  )
);

create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  branch_id uuid not null references public.branches(id) on delete restrict,
  academic_term_id uuid not null references public.academic_terms(id) on delete restrict,
  name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (branch_id, academic_term_id, name)
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  branch_id uuid references public.branches(id) on delete set null,
  semester_number smallint check (semester_number between 1 and 12),
  credits numeric(3,1) check (credits >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 3. User Profiles & Role Mapping
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  role public.app_role not null default 'student',
  roll_number text unique,
  employee_id text unique,
  branch_id uuid references public.branches(id) on delete set null,
  section_id uuid references public.sections(id) on delete set null,
  phone text,
  is_verified boolean not null default false,
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_role on public.profiles(role);
create index if not exists idx_profiles_branch on public.profiles(branch_id);
create index if not exists idx_profiles_section on public.profiles(section_id);

-- ----------------------------------------------------------------------------
-- 4. Assignments & Enrollments
-- ----------------------------------------------------------------------------
create table if not exists public.faculty_assignments (
  id uuid primary key default gen_random_uuid(),
  faculty_id uuid not null references public.profiles(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  section_id uuid not null references public.sections(id) on delete cascade,
  academic_term_id uuid not null references public.academic_terms(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (faculty_id, subject_id, section_id, academic_term_id)
);

create index if not exists idx_faculty_assignments_faculty
  on public.faculty_assignments(faculty_id);
create index if not exists idx_faculty_assignments_section
  on public.faculty_assignments(section_id);

create table if not exists public.student_enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  section_id uuid not null references public.sections(id) on delete restrict,
  academic_term_id uuid not null references public.academic_terms(id) on delete restrict,
  status text not null default 'active' check (
    status in ('active', 'promoted', 'completed', 'withdrawn')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, academic_term_id)
);

create index if not exists idx_student_enrollments_section
  on public.student_enrollments(section_id);

-- ----------------------------------------------------------------------------
-- 5. Audit Logs
-- ----------------------------------------------------------------------------
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_actor on public.audit_logs(actor_id);
create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);

-- ----------------------------------------------------------------------------
-- 6. Helper Functions & Triggers (SECURITY DEFINER with locked search_path)
-- ----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.current_user_role()
returns public.app_role
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.profiles where id = (select auth.uid());
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- Enforce student role on self-signup regardless of user_metadata passed by client.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, role, is_verified)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), ''),
    'student',
    false
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Prevent non-admin users from modifying privileged profile columns.
create or replace function public.prevent_self_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if current_user = 'postgres'
     or coalesce((select auth.jwt() ->> 'role'), '') = 'service_role'
     or public.is_admin() then
    return new;
  end if;

  if new.role is distinct from old.role then
    raise exception 'Only administrators can change user roles.';
  end if;

  if new.is_verified is distinct from old.is_verified then
    raise exception 'Only administrators can change verification status.';
  end if;

  if new.roll_number is distinct from old.roll_number then
    raise exception 'Only administrators can modify roll numbers.';
  end if;

  if new.employee_id is distinct from old.employee_id then
    raise exception 'Only administrators can modify employee IDs.';
  end if;

  return new;
end;
$$;

-- Restrict EXECUTE on privileged helper functions
revoke all on function public.handle_new_auth_user() from public, anon, authenticated;
revoke all on function public.prevent_self_role_escalation() from public, anon, authenticated;
revoke all on function public.current_user_role() from public, anon;
grant execute on function public.current_user_role() to authenticated;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

drop trigger if exists trg_profiles_prevent_escalation on public.profiles;
create trigger trg_profiles_prevent_escalation
  before update on public.profiles
  for each row execute function public.prevent_self_role_escalation();

drop trigger if exists trg_branches_updated_at on public.branches;
create trigger trg_branches_updated_at
  before update on public.branches
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_academic_terms_updated_at on public.academic_terms;
create trigger trg_academic_terms_updated_at
  before update on public.academic_terms
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_sections_updated_at on public.sections;
create trigger trg_sections_updated_at
  before update on public.sections
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_subjects_updated_at on public.subjects;
create trigger trg_subjects_updated_at
  before update on public.subjects
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_student_enrollments_updated_at on public.student_enrollments;
create trigger trg_student_enrollments_updated_at
  before update on public.student_enrollments
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 7. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
alter table public.branches enable row level security;
alter table public.academic_terms enable row level security;
alter table public.sections enable row level security;
alter table public.subjects enable row level security;
alter table public.profiles enable row level security;
alter table public.faculty_assignments enable row level security;
alter table public.student_enrollments enable row level security;
alter table public.audit_logs enable row level security;

-- Academic reference tables: authenticated read, admin write
create policy "branches_select_authenticated" on public.branches
  for select to authenticated using (true);
create policy "branches_admin_all" on public.branches
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "academic_terms_select_authenticated" on public.academic_terms
  for select to authenticated using (true);
create policy "academic_terms_admin_all" on public.academic_terms
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "sections_select_authenticated" on public.sections
  for select to authenticated using (true);
create policy "sections_admin_all" on public.sections
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "subjects_select_authenticated" on public.subjects
  for select to authenticated using (true);
create policy "subjects_admin_all" on public.subjects
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Profiles: self read/update (non-privileged columns enforced by trigger), admin full
create policy "profiles_select_own_or_admin" on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_admin());
create policy "profiles_update_own_or_admin" on public.profiles
  for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());
create policy "profiles_admin_insert" on public.profiles
  for insert to authenticated with check (public.is_admin());
create policy "profiles_admin_delete" on public.profiles
  for delete to authenticated using (public.is_admin());

-- Faculty assignments: faculty reads own, admin manages all
create policy "faculty_assignments_select_own_or_admin" on public.faculty_assignments
  for select to authenticated using (faculty_id = auth.uid() or public.is_admin());
create policy "faculty_assignments_admin_all" on public.faculty_assignments
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Student enrollments: student reads own, assigned faculty reads section, admin manages all
create policy "student_enrollments_select_scoped" on public.student_enrollments
  for select to authenticated using (
    student_id = auth.uid()
    or public.is_admin()
    or exists (
      select 1 from public.faculty_assignments fa
      where fa.faculty_id = auth.uid()
        and fa.section_id = student_enrollments.section_id
        and fa.academic_term_id = student_enrollments.academic_term_id
    )
  );
create policy "student_enrollments_admin_all" on public.student_enrollments
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Audit logs: admin read/insert only; immutable from client updates/deletes
create policy "audit_logs_admin_select" on public.audit_logs
  for select to authenticated using (public.is_admin());
create policy "audit_logs_admin_insert" on public.audit_logs
  for insert to authenticated with check (public.is_admin());
