-- ============================================================================
-- MMMUT Connect — Migration 0002: Campus Info Core
-- Modules: Notice Board, Holidays, Branch-wise Timetable, Student Calendar
--
-- SECURITY & DATA NOTES:
-- - Zero invented university notices, holidays, schedules, or events.
-- - Row Level Security (RLS) is enabled on every table.
-- - Reuses public.is_admin(), public.current_user_role(), and handle_updated_at().
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Notice Board
-- ----------------------------------------------------------------------------
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  category text not null default 'general' check (
    category in ('general', 'academic', 'exam', 'event', 'urgent')
  ),
  branch_id uuid references public.branches(id) on delete set null,
  is_pinned boolean not null default false,
  published_at timestamptz not null default now(),
  expires_at timestamptz,
  attachment_path text,
  author_id uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_notices_published_at
  on public.notices(is_pinned desc, published_at desc);
create index if not exists idx_notices_branch on public.notices(branch_id);

-- ----------------------------------------------------------------------------
-- 2. Holidays
-- ----------------------------------------------------------------------------
create table if not exists public.holidays (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  holiday_date date not null,
  end_date date,
  category text not null default 'university' check (
    category in ('national', 'university', 'festival', 'academic_break')
  ),
  description text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint holidays_dates_valid check (
    end_date is null or end_date >= holiday_date
  )
);

create index if not exists idx_holidays_date on public.holidays(holiday_date asc);

-- ----------------------------------------------------------------------------
-- 3. Branch-wise Timetable Slots
-- ----------------------------------------------------------------------------
create table if not exists public.timetable_slots (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.sections(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete restrict,
  faculty_id uuid references public.profiles(id) on delete set null,
  day_of_week smallint not null check (day_of_week between 1 and 7),
  start_time time not null,
  end_time time not null,
  room text,
  slot_type text not null default 'lecture' check (
    slot_type in ('lecture', 'lab', 'tutorial', 'other')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint timetable_slots_time_valid check (end_time > start_time)
);

create index if not exists idx_timetable_section_day
  on public.timetable_slots(section_id, day_of_week, start_time);
create index if not exists idx_timetable_faculty
  on public.timetable_slots(faculty_id);

-- ----------------------------------------------------------------------------
-- 4. Student & Campus Calendar Events
-- ----------------------------------------------------------------------------
create table if not exists public.calendar_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  event_date date not null,
  end_date date,
  start_time time,
  end_time time,
  scope text not null default 'personal' check (
    scope in ('campus', 'branch', 'personal')
  ),
  branch_id uuid references public.branches(id) on delete set null,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint calendar_events_dates_valid check (
    end_date is null or end_date >= event_date
  ),
  constraint calendar_events_times_valid check (
    start_time is null or end_time is null or end_time > start_time
  )
);

create index if not exists idx_calendar_events_date
  on public.calendar_events(event_date asc);
create index if not exists idx_calendar_events_owner
  on public.calendar_events(owner_id);

-- ----------------------------------------------------------------------------
-- 5. Updated-at Triggers
-- ----------------------------------------------------------------------------
drop trigger if exists trg_notices_updated_at on public.notices;
create trigger trg_notices_updated_at
  before update on public.notices
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_holidays_updated_at on public.holidays;
create trigger trg_holidays_updated_at
  before update on public.holidays
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_timetable_slots_updated_at on public.timetable_slots;
create trigger trg_timetable_slots_updated_at
  before update on public.timetable_slots
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_calendar_events_updated_at on public.calendar_events;
create trigger trg_calendar_events_updated_at
  before update on public.calendar_events
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 6. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
alter table public.notices enable row level security;
alter table public.holidays enable row level security;
alter table public.timetable_slots enable row level security;
alter table public.calendar_events enable row level security;

-- Notices
create policy "notices_select_scoped" on public.notices
  for select to authenticated using (
    branch_id is null
    or public.current_user_role() in ('faculty', 'admin')
    or branch_id = (select branch_id from public.profiles where id = auth.uid())
  );

create policy "notices_insert_staff" on public.notices
  for insert to authenticated with check (
    author_id = auth.uid()
    and public.current_user_role() in ('faculty', 'admin')
  );

create policy "notices_update_author_or_admin" on public.notices
  for update to authenticated
  using (author_id = auth.uid() or public.is_admin())
  with check (author_id = auth.uid() or public.is_admin());

create policy "notices_delete_author_or_admin" on public.notices
  for delete to authenticated
  using (author_id = auth.uid() or public.is_admin());

-- Holidays
create policy "holidays_select_authenticated" on public.holidays
  for select to authenticated using (true);

create policy "holidays_admin_all" on public.holidays
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Timetable slots
create policy "timetable_slots_select_scoped" on public.timetable_slots
  for select to authenticated using (
    public.is_admin()
    or faculty_id = auth.uid()
    or section_id = (select section_id from public.profiles where id = auth.uid())
    or exists (
      select 1 from public.student_enrollments se
      where se.student_id = auth.uid()
        and se.section_id = timetable_slots.section_id
        and se.status = 'active'
    )
    or exists (
      select 1 from public.faculty_assignments fa
      where fa.faculty_id = auth.uid()
        and fa.section_id = timetable_slots.section_id
    )
  );

create policy "timetable_slots_admin_all" on public.timetable_slots
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Calendar events
create policy "calendar_events_select_scoped" on public.calendar_events
  for select to authenticated using (
    scope = 'campus'
    or owner_id = auth.uid()
    or public.is_admin()
    or (
      scope = 'branch'
      and (
        public.current_user_role() = 'faculty'
        or branch_id = (select branch_id from public.profiles where id = auth.uid())
      )
    )
  );

create policy "calendar_events_insert_scoped" on public.calendar_events
  for insert to authenticated with check (
    owner_id = auth.uid()
    and (
      scope = 'personal'
      or (scope = 'branch' and public.current_user_role() in ('faculty', 'admin'))
      or (scope = 'campus' and public.is_admin())
    )
  );

create policy "calendar_events_update_owner_or_admin" on public.calendar_events
  for update to authenticated
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

create policy "calendar_events_delete_owner_or_admin" on public.calendar_events
  for delete to authenticated
  using (owner_id = auth.uid() or public.is_admin());
