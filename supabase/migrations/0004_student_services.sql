-- ============================================================================
-- MMMUT Connect — Migration 0004: Student Services
-- Modules: Digital Student ID, Fee Dashboard
--
-- SECURITY & DATA NOTES:
-- - Zero invented roll numbers, ID cards, fee amounts, or receipts.
-- - Verification tokens are stored ONLY as SHA-256 hashes (never plaintext).
-- - Students see only their own ID card, fee invoices, and fee payments.
-- - Faculty have NO access to student fee records.
-- - Private Storage buckets: `id-photos` and `fee-receipts` (signed URLs only).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Digital Student ID Cards
-- ----------------------------------------------------------------------------
create table if not exists public.student_id_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  card_number text not null unique,
  valid_from date not null default current_date,
  valid_until date,
  status text not null default 'active' check (
    status in ('active', 'revoked', 'expired')
  ),
  verification_token_hash text not null unique,
  photo_path text,
  issued_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint student_id_cards_dates_valid check (
    valid_until is null or valid_until >= valid_from
  )
);

create index if not exists idx_student_id_cards_status
  on public.student_id_cards(status);

-- ----------------------------------------------------------------------------
-- 2. Fee Invoices & Payments (amounts stored as integer paise)
-- ----------------------------------------------------------------------------
create table if not exists public.fee_invoices (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete restrict,
  academic_term_id uuid references public.academic_terms(id) on delete set null,
  title text not null,
  amount_paise bigint not null check (amount_paise > 0),
  currency text not null default 'INR',
  due_date date,
  status text not null default 'pending' check (
    status in ('pending', 'partial', 'paid', 'waived', 'overdue')
  ),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_fee_invoices_student
  on public.fee_invoices(student_id, created_at desc);
create index if not exists idx_fee_invoices_status
  on public.fee_invoices(status);

create table if not exists public.fee_payments (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.fee_invoices(id) on delete restrict,
  student_id uuid not null references public.profiles(id) on delete restrict,
  amount_paise bigint not null check (amount_paise > 0),
  payment_reference text,
  payment_method text,
  paid_at timestamptz not null default now(),
  receipt_path text,
  recorded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_fee_payments_student
  on public.fee_payments(student_id, paid_at desc);
create index if not exists idx_fee_payments_invoice
  on public.fee_payments(invoice_id);

-- ----------------------------------------------------------------------------
-- 3. Updated-at Triggers
-- ----------------------------------------------------------------------------
drop trigger if exists trg_student_id_cards_updated_at on public.student_id_cards;
create trigger trg_student_id_cards_updated_at
  before update on public.student_id_cards
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_fee_invoices_updated_at on public.fee_invoices;
create trigger trg_fee_invoices_updated_at
  before update on public.fee_invoices
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_fee_payments_updated_at on public.fee_payments;
create trigger trg_fee_payments_updated_at
  before update on public.fee_payments
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 4. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
alter table public.student_id_cards enable row level security;
alter table public.fee_invoices enable row level security;
alter table public.fee_payments enable row level security;

-- Student ID Cards: owner reads own, admin manages all
create policy "student_id_cards_select_own_or_admin" on public.student_id_cards
  for select to authenticated using (
    user_id = auth.uid() or public.is_admin()
  );

create policy "student_id_cards_admin_all" on public.student_id_cards
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Fee Invoices: student reads own ONLY, admin manages all (no faculty access)
create policy "fee_invoices_select_own_or_admin" on public.fee_invoices
  for select to authenticated using (
    (student_id = auth.uid() and public.current_user_role() = 'student')
    or public.is_admin()
  );

create policy "fee_invoices_admin_all" on public.fee_invoices
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Fee Payments: student reads own ONLY, admin manages all (no faculty access)
create policy "fee_payments_select_own_or_admin" on public.fee_payments
  for select to authenticated using (
    (student_id = auth.uid() and public.current_user_role() = 'student')
    or public.is_admin()
  );

create policy "fee_payments_admin_all" on public.fee_payments
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. Private Supabase Storage Buckets: id-photos & fee-receipts
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values
  ('id-photos', 'id-photos', false, 5242880),
  ('fee-receipts', 'fee-receipts', false, 10485760)
on conflict (id) do nothing;

-- id-photos: first path folder is user_id (`<user_id>/...`)
create policy "id_photos_select_owner_or_admin" on storage.objects
  for select to authenticated using (
    bucket_id = 'id-photos'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
    )
  );

create policy "id_photos_admin_write" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'id-photos' and public.is_admin()
  );

create policy "id_photos_admin_delete" on storage.objects
  for delete to authenticated using (
    bucket_id = 'id-photos' and public.is_admin()
  );

-- fee-receipts: first path folder is student_id (`<student_id>/...`)
create policy "fee_receipts_select_owner_or_admin" on storage.objects
  for select to authenticated using (
    bucket_id = 'fee-receipts'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
    )
  );

create policy "fee_receipts_admin_write" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'fee-receipts' and public.is_admin()
  );

create policy "fee_receipts_admin_delete" on storage.objects
  for delete to authenticated using (
    bucket_id = 'fee-receipts' and public.is_admin()
  );
