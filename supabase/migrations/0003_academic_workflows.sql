-- ============================================================================
-- MMMUT Connect — Migration 0003: Academic Workflows
-- Modules: Academic Resources & Notes, Attendance Tracker
--
-- SECURITY & DATA NOTES:
-- - Zero invented study materials, subjects, students, or attendance records.
-- - Private Storage bucket `academic-resources` (signed URLs only).
-- - Row Level Security (RLS) is enabled on every table and storage policy.
-- - Reuses public.is_admin(), public.current_user_role(), handle_updated_at().
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Academic Resources & Notes
-- ----------------------------------------------------------------------------
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  resource_type text not null default 'notes' check (
    resource_type in ('notes', 'syllabus', 'pyq', 'assignment', 'lab_manual', 'other')
  ),
  subject_id uuid references public.subjects(id) on delete set null,
  branch_id uuid references public.branches(id) on delete set null,
  semester_number smallint check (semester_number between 1 and 12),
  storage_path text not null unique,
  original_filename text not null,
  mime_type text,
  file_size_bytes bigint check (file_size_bytes is null or file_size_bytes >= 0),
  uploaded_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_resources_branch_sem
  on public.resources(branch_id, semester_number);
create index if not exists idx_resources_subject on public.resources(subject_id);
create index if not exists idx_resources_type on public.resources(resource_type);

-- ----------------------------------------------------------------------------
-- 2. Attendance Sessions & Records
-- ----------------------------------------------------------------------------
create table if not exists public.attendance_sessions (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete restrict,
  section_id uuid not null references public.sections(id) on delete restrict,
  faculty_id uuid not null references public.profiles(id) on delete restrict,
  session_date date not null,
  start_time time,
  topic text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_attendance_sessions_section_date
  on public.attendance_sessions(section_id, session_date desc);
create index if not exists idx_attendance_sessions_subject
  on public.attendance_sessions(subject_id);
create index if not exists idx_attendance_sessions_faculty
  on public.attendance_sessions(faculty_id);

create table if not exists public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.attendance_sessions(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  status text not null check (status in ('present', 'absent', 'late', 'excused')),
  remarks text,
  marked_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (session_id, student_id)
);

create index if not exists idx_attendance_records_student
  on public.attendance_records(student_id);
create index if not exists idx_attendance_records_session
  on public.attendance_records(session_id);

-- ----------------------------------------------------------------------------
-- 3. Updated-at Triggers
-- ----------------------------------------------------------------------------
drop trigger if exists trg_resources_updated_at on public.resources;
create trigger trg_resources_updated_at
  before update on public.resources
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_attendance_sessions_updated_at on public.attendance_sessions;
create trigger trg_attendance_sessions_updated_at
  before update on public.attendance_sessions
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_attendance_records_updated_at on public.attendance_records;
create trigger trg_attendance_records_updated_at
  before update on public.attendance_records
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 4. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
alter table public.resources enable row level security;
alter table public.attendance_sessions enable row level security;
alter table public.attendance_records enable row level security;

-- Resources
create policy "resources_select_scoped" on public.resources
  for select to authenticated using (
    branch_id is null
    or public.current_user_role() in ('faculty', 'admin')
    or branch_id = (select branch_id from public.profiles where id = auth.uid())
  );

create policy "resources_insert_staff" on public.resources
  for insert to authenticated with check (
    uploaded_by = auth.uid()
    and public.current_user_role() in ('faculty', 'admin')
  );

create policy "resources_update_owner_or_admin" on public.resources
  for update to authenticated
  using (uploaded_by = auth.uid() or public.is_admin())
  with check (uploaded_by = auth.uid() or public.is_admin());

create policy "resources_delete_owner_or_admin" on public.resources
  for delete to authenticated
  using (uploaded_by = auth.uid() or public.is_admin());

-- Attendance sessions
create policy "attendance_sessions_select_scoped" on public.attendance_sessions
  for select to authenticated using (
    public.is_admin()
    or faculty_id = auth.uid()
    or exists (
      select 1 from public.student_enrollments se
      where se.student_id = auth.uid()
        and se.section_id = attendance_sessions.section_id
        and se.status = 'active'
    )
    or exists (
      select 1 from public.attendance_records ar
      where ar.session_id = attendance_sessions.id
        and ar.student_id = auth.uid()
    )
  );

create policy "attendance_sessions_insert_staff" on public.attendance_sessions
  for insert to authenticated with check (
    public.is_admin()
    or (
      faculty_id = auth.uid()
      and public.current_user_role() = 'faculty'
    )
  );

create policy "attendance_sessions_update_owner_or_admin" on public.attendance_sessions
  for update to authenticated
  using (faculty_id = auth.uid() or public.is_admin())
  with check (faculty_id = auth.uid() or public.is_admin());

create policy "attendance_sessions_delete_owner_or_admin" on public.attendance_sessions
  for delete to authenticated
  using (faculty_id = auth.uid() or public.is_admin());

-- Attendance records
create policy "attendance_records_select_scoped" on public.attendance_records
  for select to authenticated using (
    student_id = auth.uid()
    or public.is_admin()
    or exists (
      select 1 from public.attendance_sessions s
      where s.id = attendance_records.session_id
        and s.faculty_id = auth.uid()
    )
  );

create policy "attendance_records_insert_staff" on public.attendance_records
  for insert to authenticated with check (
    public.is_admin()
    or exists (
      select 1 from public.attendance_sessions s
      where s.id = attendance_records.session_id
        and s.faculty_id = auth.uid()
    )
  );

create policy "attendance_records_update_staff" on public.attendance_records
  for update to authenticated
  using (
    public.is_admin()
    or exists (
      select 1 from public.attendance_sessions s
      where s.id = attendance_records.session_id
        and s.faculty_id = auth.uid()
    )
  )
  with check (
    public.is_admin()
    or exists (
      select 1 from public.attendance_sessions s
      where s.id = attendance_records.session_id
        and s.faculty_id = auth.uid()
    )
  );

create policy "attendance_records_delete_staff" on public.attendance_records
  for delete to authenticated
  using (
    public.is_admin()
    or exists (
      select 1 from public.attendance_sessions s
      where s.id = attendance_records.session_id
        and s.faculty_id = auth.uid()
    )
  );

-- ----------------------------------------------------------------------------
-- 5. Private Supabase Storage Bucket: academic-resources
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('academic-resources', 'academic-resources', false, 15728640)
on conflict (id) do nothing;

create policy "academic_resources_storage_read" on storage.objects
  for select to authenticated using (bucket_id = 'academic-resources');

create policy "academic_resources_storage_upload_staff" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'academic-resources'
    and public.current_user_role() in ('faculty', 'admin')
  );

create policy "academic_resources_storage_delete_staff" on storage.objects
  for delete to authenticated using (
    bucket_id = 'academic-resources'
    and (
      owner = auth.uid()
      or public.is_admin()
    )
  );
