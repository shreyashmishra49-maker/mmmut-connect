-- ============================================================================
-- MMMUT Connect — Migration 0005: Community & Examinations
-- Modules: Clubs & Events, Examination Portal
--
-- SECURITY & DATA NOTES:
-- - Zero invented clubs, events, exam schedules, marks, or results.
-- - Students can view ONLY their own exam results AND ONLY after an
--   administrator sets exams.results_published = true.
-- - Public storage bucket `club-media` is for non-sensitive event posters only.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Clubs, Events & Registrations
-- ----------------------------------------------------------------------------
create table if not exists public.clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  category text not null default 'technical' check (
    category in ('technical', 'cultural', 'sports', 'literary', 'social', 'other')
  ),
  description text,
  faculty_advisor_id uuid references public.profiles(id) on delete set null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.club_events (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  title text not null,
  description text,
  event_date date not null,
  start_time time,
  end_time time,
  venue text,
  registration_limit integer check (
    registration_limit is null or registration_limit > 0
  ),
  is_published boolean not null default false,
  poster_path text,
  created_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint club_events_times_valid check (
    start_time is null or end_time is null or end_time > start_time
  )
);

create index if not exists idx_club_events_date on public.club_events(event_date asc);
create index if not exists idx_club_events_club on public.club_events(club_id);

create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.club_events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'registered' check (
    status in ('registered', 'cancelled')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, user_id)
);

create index if not exists idx_event_registrations_user
  on public.event_registrations(user_id);

-- ----------------------------------------------------------------------------
-- 2. Examinations, Schedules & Results
-- ----------------------------------------------------------------------------
create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  academic_term_id uuid references public.academic_terms(id) on delete set null,
  exam_type text not null default 'major' check (
    exam_type in ('minor', 'major', 'practical', 'viva', 'other')
  ),
  starts_on date,
  ends_on date,
  results_published boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint exams_dates_valid check (
    starts_on is null or ends_on is null or ends_on >= starts_on
  )
);

create table if not exists public.exam_schedules (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete restrict,
  branch_id uuid references public.branches(id) on delete set null,
  exam_date date not null,
  start_time time not null,
  end_time time not null,
  room text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint exam_schedules_times_valid check (end_time > start_time)
);

create index if not exists idx_exam_schedules_exam_date
  on public.exam_schedules(exam_id, exam_date asc, start_time asc);

create table if not exists public.exam_results (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete restrict,
  student_id uuid not null references public.profiles(id) on delete cascade,
  marks_obtained numeric(6,2) not null check (marks_obtained >= 0),
  max_marks numeric(6,2) not null check (max_marks > 0),
  grade text,
  remarks text,
  entered_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (exam_id, subject_id, student_id),
  constraint exam_results_marks_valid check (marks_obtained <= max_marks)
);

create index if not exists idx_exam_results_student on public.exam_results(student_id);
create index if not exists idx_exam_results_exam on public.exam_results(exam_id);

-- ----------------------------------------------------------------------------
-- 3. Updated-at Triggers
-- ----------------------------------------------------------------------------
drop trigger if exists trg_clubs_updated_at on public.clubs;
create trigger trg_clubs_updated_at
  before update on public.clubs
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_club_events_updated_at on public.club_events;
create trigger trg_club_events_updated_at
  before update on public.club_events
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_event_registrations_updated_at on public.event_registrations;
create trigger trg_event_registrations_updated_at
  before update on public.event_registrations
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_exams_updated_at on public.exams;
create trigger trg_exams_updated_at
  before update on public.exams
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_exam_schedules_updated_at on public.exam_schedules;
create trigger trg_exam_schedules_updated_at
  before update on public.exam_schedules
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_exam_results_updated_at on public.exam_results;
create trigger trg_exam_results_updated_at
  before update on public.exam_results
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 4. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
alter table public.clubs enable row level security;
alter table public.club_events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.exams enable row level security;
alter table public.exam_schedules enable row level security;
alter table public.exam_results enable row level security;

-- Clubs
create policy "clubs_select_authenticated" on public.clubs
  for select to authenticated using (is_active = true or public.is_admin());

create policy "clubs_admin_all" on public.clubs
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Club events
create policy "club_events_select_scoped" on public.club_events
  for select to authenticated using (
    is_published = true
    or created_by = auth.uid()
    or public.is_admin()
  );

create policy "club_events_insert_staff" on public.club_events
  for insert to authenticated with check (
    created_by = auth.uid()
    and public.current_user_role() in ('faculty', 'admin')
  );

create policy "club_events_update_owner_or_admin" on public.club_events
  for update to authenticated
  using (created_by = auth.uid() or public.is_admin())
  with check (created_by = auth.uid() or public.is_admin());

create policy "club_events_delete_owner_or_admin" on public.club_events
  for delete to authenticated
  using (created_by = auth.uid() or public.is_admin());

-- Event registrations
create policy "event_registrations_select_own_or_admin" on public.event_registrations
  for select to authenticated using (
    user_id = auth.uid() or public.is_admin()
  );

create policy "event_registrations_insert_own" on public.event_registrations
  for insert to authenticated with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.club_events ce
      where ce.id = event_registrations.event_id
        and ce.is_published = true
    )
  );

create policy "event_registrations_update_own_or_admin" on public.event_registrations
  for update to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

-- Exams & schedules
create policy "exams_select_authenticated" on public.exams
  for select to authenticated using (true);

create policy "exams_admin_all" on public.exams
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "exam_schedules_select_authenticated" on public.exam_schedules
  for select to authenticated using (true);

create policy "exam_schedules_admin_all" on public.exam_schedules
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Exam results: students ONLY see published own results; faculty manage assigned subjects; admin full
create policy "exam_results_select_scoped" on public.exam_results
  for select to authenticated using (
    public.is_admin()
    or (
      student_id = auth.uid()
      and exists (
        select 1 from public.exams e
        where e.id = exam_results.exam_id
          and e.results_published = true
      )
    )
    or entered_by = auth.uid()
    or exists (
      select 1 from public.faculty_assignments fa
      where fa.faculty_id = auth.uid()
        and fa.subject_id = exam_results.subject_id
    )
  );

create policy "exam_results_insert_staff" on public.exam_results
  for insert to authenticated with check (
    public.is_admin()
    or (
      public.current_user_role() = 'faculty'
      and entered_by = auth.uid()
      and exists (
        select 1 from public.faculty_assignments fa
        where fa.faculty_id = auth.uid()
          and fa.subject_id = exam_results.subject_id
      )
    )
  );

create policy "exam_results_update_staff" on public.exam_results
  for update to authenticated
  using (
    public.is_admin()
    or (
      public.current_user_role() = 'faculty'
      and entered_by = auth.uid()
      and exists (
        select 1 from public.exams e
        where e.id = exam_results.exam_id
          and e.results_published = false
      )
    )
  )
  with check (
    public.is_admin()
    or entered_by = auth.uid()
  );

create policy "exam_results_delete_admin" on public.exam_results
  for delete to authenticated using (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. Public Supabase Storage Bucket: club-media (non-sensitive posters only)
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('club-media', 'club-media', true, 5242880)
on conflict (id) do nothing;

create policy "club_media_public_read" on storage.objects
  for select using (bucket_id = 'club-media');

create policy "club_media_staff_upload" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'club-media'
    and public.current_user_role() in ('faculty', 'admin')
  );

create policy "club_media_admin_delete" on storage.objects
  for delete to authenticated using (
    bucket_id = 'club-media' and public.is_admin()
  );
