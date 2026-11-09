-- ============================================
-- KINBRIDGE — Database Schema (PostgreSQL / Supabase)
-- Phase 3. MVP-critical tables fully defined below;
-- later-phase modules (transport/hostel/library/inventory/
-- payroll/accounts) are stubbed for expansion, not gone.
-- ============================================

create extension if not exists pgcrypto;

create type user_role as enum ('super_admin', 'school_admin', 'teacher', 'parent', 'student');

-- ============================================
-- TENANCY
-- ============================================
create table schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  board_type text, -- CBSE / ICSE / State / IB
  address text,
  logo_url text,
  brand_config jsonb default '{}', -- per-school white-label theme, Fedena's pattern
  status text not null default 'pending' check (status in ('pending','approved','suspended')),
  approved_by uuid,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index idx_schools_status on schools(status) where deleted_at is null;

-- ============================================
-- USERS & AUTH
-- ============================================
create table users (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references schools(id), -- null only for super_admin
  role user_role not null,
  email text unique,
  phone text unique,
  otp_verified_at timestamptz,
  two_factor_enabled boolean not null default false,
  last_login_at timestamptz,
  status text not null default 'active' check (status in ('active','suspended')),
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index idx_users_school on users(school_id) where deleted_at is null;
alter table schools add constraint fk_schools_approved_by foreign key (approved_by) references users(id);

-- ============================================
-- PEOPLE
-- ============================================
create table students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  user_id uuid references users(id), -- nullable until login is issued
  admission_number text not null,
  first_name text not null,
  last_name text not null,
  date_of_birth date,
  gender text,
  class_id uuid,
  section_id uuid,
  admission_date date not null default current_date,
  photo_url text,
  status text not null default 'active' check (status in ('active','alumni','transferred')),
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (school_id, admission_number)
);
create index idx_students_school on students(school_id) where deleted_at is null;
create index idx_students_section on students(section_id) where deleted_at is null;

create table parents (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  user_id uuid references users(id),
  name text not null,
  phone text not null,
  email text,
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table student_parent_links (
  student_id uuid not null references students(id) on delete cascade,
  parent_id uuid not null references parents(id) on delete cascade,
  relationship text not null default 'guardian' check (relationship in ('father','mother','guardian')),
  primary key (student_id, parent_id)
);

create table teachers (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  user_id uuid references users(id),
  employee_id text not null,
  name text not null,
  qualification text,
  joining_date date,
  status text not null default 'active' check (status in ('active','inactive')),
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (school_id, employee_id)
);

create table staff (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  user_id uuid references users(id),
  employee_id text not null,
  name text not null,
  department text,
  role_title text,
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (school_id, employee_id)
);

-- ============================================
-- ACADEMIC STRUCTURE
-- ============================================
create table classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  name text not null,
  academic_year text not null,
  created_at timestamptz not null default now(),
  unique (school_id, name, academic_year)
);

create table sections (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references classes(id) on delete cascade,
  name text not null,
  class_teacher_id uuid references teachers(id),
  created_at timestamptz not null default now(),
  unique (class_id, name)
);

alter table students add constraint fk_students_class foreign key (class_id) references classes(id);
alter table students add constraint fk_students_section foreign key (section_id) references sections(id);

create table subjects (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  name text not null,
  code text,
  unique (school_id, name)
);

create table class_subject_teachers (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references sections(id) on delete cascade,
  subject_id uuid not null references subjects(id) on delete cascade,
  teacher_id uuid not null references teachers(id),
  unique (section_id, subject_id)
);

-- ============================================
-- DAILY OPERATIONS
-- ============================================
create table attendance (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(id) on delete cascade,
  section_id uuid not null references sections(id),
  date date not null,
  status text not null check (status in ('present','absent','late','excused')),
  marked_by uuid references teachers(id),
  created_at timestamptz not null default now(),
  unique (student_id, date)
);
create index idx_attendance_student_date on attendance(student_id, date);
create index idx_attendance_section_date on attendance(section_id, date);

create table homework (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references sections(id),
  subject_id uuid not null references subjects(id),
  teacher_id uuid not null references teachers(id),
  title text not null,
  description text,
  attachment_url text,
  due_date date not null,
  created_at timestamptz not null default now()
);

create table homework_submissions (
  id uuid primary key default gen_random_uuid(),
  homework_id uuid not null references homework(id) on delete cascade,
  student_id uuid not null references students(id) on delete cascade,
  attachment_url text,
  status text not null default 'submitted' check (status in ('submitted','late','graded')),
  grade text,
  feedback text,
  submitted_at timestamptz not null default now(),
  unique (homework_id, student_id)
);

-- ============================================
-- EXAMS & RESULTS
-- ============================================
create table exams (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  name text not null,
  academic_year text not null,
  start_date date,
  end_date date,
  created_at timestamptz not null default now()
);

create table exam_results (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references exams(id) on delete cascade,
  student_id uuid not null references students(id) on delete cascade,
  subject_id uuid not null references subjects(id),
  marks_obtained numeric(6,2) not null check (marks_obtained >= 0),
  max_marks numeric(6,2) not null check (max_marks > 0),
  grade text,
  remarks text,
  created_at timestamptz not null default now(),
  unique (exam_id, student_id, subject_id),
  check (marks_obtained <= max_marks)
);
create index idx_results_student on exam_results(student_id);

-- ============================================
-- FEES
-- ============================================
create table fee_structures (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  class_id uuid references classes(id),
  name text not null,
  amount numeric(10,2) not null check (amount > 0),
  due_date date not null,
  academic_year text not null,
  created_at timestamptz not null default now()
);

create table fee_payments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(id),
  fee_structure_id uuid not null references fee_structures(id),
  amount_paid numeric(10,2) not null check (amount_paid > 0),
  payment_method text not null check (payment_method in ('cash','upi','razorpay','phonepe','googlepay','bank_transfer')),
  transaction_id text,
  status text not null default 'pending' check (status in ('pending','completed','failed','refunded')),
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index idx_payments_student on fee_payments(student_id);

-- ============================================
-- DOCUMENTS & VERIFICATION
-- ============================================
create table documents (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  student_id uuid references students(id), -- null for staff docs, e.g. salary slip
  staff_id uuid references staff(id),
  doc_type text not null check (doc_type in
    ('id_card','bonafide','transfer_certificate','character_certificate','migration_certificate',
     'admit_card','marksheet','fee_receipt','salary_slip')),
  file_url text not null,
  qr_token text not null unique default encode(gen_random_bytes(12), 'hex'),
  generated_by uuid references users(id),
  generated_at timestamptz not null default now(),
  verification_count integer not null default 0
);
create index idx_documents_qr on documents(qr_token);

-- ============================================
-- NOTIFICATIONS
-- ============================================
create table notifications (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  recipient_user_id uuid not null references users(id),
  channel text not null check (channel in ('whatsapp','email','in_app')),
  title text not null,
  body text not null,
  status text not null default 'queued' check (status in ('queued','sent','failed','read')),
  read_at timestamptz,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);
create index idx_notifications_recipient on notifications(recipient_user_id, status);

-- ============================================
-- AUDIT
-- ============================================
create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references schools(id),
  actor_user_id uuid references users(id),
  action text not null,
  target_table text,
  target_id uuid,
  metadata jsonb default '{}',
  created_at timestamptz not null default now()
);

-- ============================================
-- DEFERRED MODULES — stubbed now, expanded when their phase starts
-- ============================================
create table transport_assignments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  student_id uuid not null references students(id),
  route_name text,
  pickup_point text,
  created_at timestamptz not null default now()
);

create table hostel_assignments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  student_id uuid not null references students(id),
  room_number text,
  created_at timestamptz not null default now()
);

create table library_loans (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  student_id uuid not null references students(id),
  book_title text not null,
  borrowed_at date not null default current_date,
  due_date date,
  returned_at date
);

create table inventory_items (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  name text not null,
  quantity integer not null default 0,
  updated_at timestamptz not null default now()
);

create table payroll_records (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  staff_id uuid not null references staff(id),
  month text not null, -- "2026-08"
  amount numeric(10,2) not null,
  status text not null default 'pending' check (status in ('pending','paid')),
  paid_at timestamptz
);

create table accounts_ledger (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  entry_type text not null check (entry_type in ('income','expense')),
  category text,
  amount numeric(10,2) not null,
  description text,
  entry_date date not null default current_date
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
alter table schools enable row level security;
alter table users enable row level security;
alter table students enable row level security;
alter table attendance enable row level security;
alter table exam_results enable row level security;
alter table fee_payments enable row level security;
alter table documents enable row level security;

-- Security definer so these can read the caller's own users row.
-- users has row level security and no direct-select policy, so an
-- invoker function would return null for every role and the student
-- policies below would hide every record, including a school's own admin.
create or replace function current_school_id() returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select school_id from users where id = auth.uid()
$$;

create or replace function current_school_role() returns user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from users where id = auth.uid()
$$;

create policy schools_select on schools for select
  using (current_school_role() = 'super_admin' or id = current_school_id());

-- Deliberately no super_admin bypass here, unlike schools_select above.
-- A platform operator manages which schools exist; it doesn't follow
-- that they should see every child's record across every customer
-- school by default. super_admin's school_id is NULL, so this policy
-- naturally returns zero rows for that role rather than needing a
-- separate exclusion — same shape as attendance_select and
-- documents_select below, which were already scoped this way.
create policy students_select on students for select
  using (
    school_id = current_school_id()
    and (
      current_school_role() in ('school_admin','teacher')
      or (current_school_role() = 'student' and user_id = auth.uid())
      or (current_school_role() = 'parent' and id in (
            select spl.student_id from student_parent_links spl
            join parents p on p.id = spl.parent_id
            where p.user_id = auth.uid()
          ))
    )
  );

-- attendance / exam_results / fee_payments follow the same shape:
-- teacher & school_admin see their school; parent/student see only
-- their own linked student's rows.
create policy attendance_select on attendance for select
  using (
    student_id in (select id from students where school_id = current_school_id())
    and (
      current_school_role() in ('school_admin','teacher')
      or student_id in (select id from students where user_id = auth.uid())
      or student_id in (
        select spl.student_id from student_parent_links spl
        join parents p on p.id = spl.parent_id where p.user_id = auth.uid()
      )
    )
  );

create policy documents_select on documents for select
  using (
    student_id in (select id from students where school_id = current_school_id())
    and (
      current_school_role() = 'school_admin'
      or student_id in (select id from students where user_id = auth.uid())
      or student_id in (
        select spl.student_id from student_parent_links spl
        join parents p on p.id = spl.parent_id where p.user_id = auth.uid()
      )
    )
  );

-- Public, anonymous-safe verification — used by the QR portal.
-- Bypasses RLS deliberately (security definer) but returns only
-- enough to confirm authenticity, never the file or other student data.
create or replace function verify_document(token text)
returns table (doc_type text, student_name text, school_name text, issued_at timestamptz, valid boolean)
security definer
language plpgsql
as $$
begin
  update documents set verification_count = verification_count + 1 where qr_token = token;
  return query
    select d.doc_type, (s.first_name || ' ' || s.last_name), sc.name, d.generated_at, true
    from documents d
    join students s on s.id = d.student_id
    join schools sc on sc.id = d.school_id
    where d.qr_token = token;
end;
$$;

grant execute on function verify_document(text) to anon;

-- ============================================
-- PHASE 10 ADDITIONS — expanding the deferred modules, plus the
-- features requested beyond the original spec. Existing stub tables
-- (transport_assignments, hostel_assignments, library_loans,
-- inventory_items, payroll_records, accounts_ledger) keep their data;
-- these just add the catalog/detail tables they were missing.
-- ============================================

create table transport_routes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  route_name text not null,
  vehicle_number text,
  driver_name text,
  driver_phone text,
  capacity integer,
  created_at timestamptz not null default now()
);
alter table transport_assignments add column route_id uuid references transport_routes(id);

create table hostel_rooms (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  room_number text not null,
  capacity integer not null default 4,
  warden_name text,
  created_at timestamptz not null default now(),
  unique (school_id, room_number)
);
alter table hostel_assignments add column room_id uuid references hostel_rooms(id);

create table library_books (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  title text not null,
  author text,
  isbn text,
  copies_total integer not null default 1,
  copies_available integer not null default 1,
  created_at timestamptz not null default now()
);
alter table library_loans add column book_id uuid references library_books(id);

-- Timetable — real table replacing the UI-only placeholder from Phase 5.
create table timetable_slots (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  section_id uuid not null references sections(id),
  subject_id uuid not null references subjects(id),
  teacher_id uuid not null references teachers(id),
  substitute_teacher_id uuid references teachers(id),
  day_of_week text not null check (day_of_week in ('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday')),
  start_time time not null,
  end_time time not null,
  created_at timestamptz not null default now(),
  unique (section_id, day_of_week, start_time)
);
create index idx_timetable_teacher on timetable_slots(teacher_id, day_of_week);

-- Promotion — logged as a batch, not just an in-place update, so there's
-- an audit trail of when a cohort moved from one academic year to the next.
create table promotion_batches (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  from_academic_year text not null,
  to_academic_year text not null,
  promoted_count integer not null default 0,
  executed_by uuid references users(id),
  executed_at timestamptz not null default now()
);

-- Behavior / merit tracking.
create table behavior_records (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  student_id uuid not null references students(id),
  type text not null check (type in ('merit', 'incident')),
  points integer not null default 0,
  description text not null,
  recorded_by uuid references users(id),
  created_at timestamptz not null default now()
);
create index idx_behavior_student on behavior_records(student_id);

-- Parent-teacher meeting scheduling.
create table ptm_slots (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  teacher_id uuid not null references teachers(id),
  slot_time timestamptz not null,
  duration_minutes integer not null default 15,
  student_id uuid references students(id),
  booked_by_parent_id uuid references parents(id),
  created_at timestamptz not null default now(),
  unique (teacher_id, slot_time)
);

-- Chat with Teacher — needs Supabase Realtime subscribed to this table
-- to feel live; the table alone doesn't require it to store/retrieve messages.
create table messages (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  sender_id uuid not null references users(id),
  recipient_id uuid not null references users(id),
  student_context_id uuid references students(id),
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index idx_messages_thread on messages(sender_id, recipient_id, created_at);

-- Study materials (distinct from homework attachments — not tied to a
-- specific assignment or due date).
create table study_materials (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  section_id uuid references sections(id),
  subject_id uuid references subjects(id),
  title text not null,
  file_url text,
  uploaded_by uuid references teachers(id),
  created_at timestamptz not null default now()
);

-- Online classes — scheduled sessions with an external meeting link
-- (Zoom/Meet); Kinbridge doesn't host the call itself.
create table online_classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id),
  section_id uuid not null references sections(id),
  subject_id uuid references subjects(id),
  teacher_id uuid references teachers(id),
  title text not null,
  meeting_url text not null,
  scheduled_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- Fee installments — a fee structure can now split into N installments
-- instead of one lump sum.
alter table fee_structures add column installment_number integer not null default 1;
alter table fee_structures add column total_installments integer not null default 1;

-- SMS as a notification channel, and a broadcast flag for mass/emergency
-- messages that go to every parent rather than one student's family.
alter table notifications drop constraint notifications_channel_check;
alter table notifications add constraint notifications_channel_check
  check (channel in ('whatsapp', 'email', 'in_app', 'sms'));
alter table notifications add column is_broadcast boolean not null default false;
