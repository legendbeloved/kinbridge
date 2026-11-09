# Kinbridge — Architecture (Phase 3)

Full schema is in `schema.sql` — run it directly in the Supabase SQL editor. This doc covers everything schema.sql doesn't: the API surface, who can touch what, validation, and how local dev gets test data.

## API Surface

Supabase auto-generates REST + realtime endpoints from the schema once RLS policies are in place — that covers nearly all plain CRUD (reading attendance, listing homework, etc.) with no hand-written route needed. The custom API surface is just the operations with real logic, built as Supabase Edge Functions:

| Function | Called by | What it does |
|---|---|---|
| `approve-school` | super_admin | Flips a school from pending→approved, creates its first school_admin login |
| `mark-attendance-bulk` | teacher | Validates + inserts a whole section's attendance in one call |
| `generate-document` | school_admin (mostly automatic) | Renders the PDF, uploads it, writes the `documents` row, triggers `send-notification` |
| `verify-document` | public, no auth | Thin wrapper around the `verify_document()` SQL function — powers the QR/verification portal |
| `process-payment-webhook` | Razorpay (server-to-server) | Verifies the webhook signature, updates `fee_payments`, kicks off receipt generation |
| `send-notification` | internal, called by other functions | Routes to WhatsApp Business API or email depending on channel |
| `ai-report-summary` | teacher/school_admin | Gemini call over one student's `exam_results` + `attendance` |
| `ai-attendance-insight` | teacher | Gemini call summarizing one section's attendance trend |
| `ai-chat-assistant` | parent/student | Gemini call, scoped to only the caller's own linked data |

## RBAC, in plain terms

The real enforcement lives in the RLS policies in `schema.sql` — this table is the plain-English summary of what they do:

| Role | Sees |
|---|---|
| super_admin | All schools at the tenant level (name, status, approvals) — not student-level data by default |
| school_admin | Everything within their own school |
| teacher | Only the sections/subjects they're assigned to teach |
| parent | Only their own linked child(ren), via `student_parent_links` |
| student | Only their own record |

The one deliberate exception is `verify_document()` — public and unauthenticated by design, because a QR code has to work for anyone who scans it, not just logged-in users. It's `security definer` and returns four fields (document type, student name, school name, issue date) — never the file itself, never other student data, never anything an unauthenticated caller could pivot from into a real record.

## Validation Rules

- `admission_number` unique per school (enforced in schema), required at creation
- Email/phone format-validated client-side before submit; phone required wherever OTP login applies
- `marks_obtained <= max_marks` enforced as a database check, not just client-side
- Fee amounts, payroll amounts: must be `> 0` (database check)
- Document/homework attachments: PDF/JPG/PNG only, 5MB max — enforced by Supabase Storage bucket policy, not just the upload form
- `qr_token` is always server-generated (`gen_random_bytes`) — never accepted from the client

## Seeding Strategy (local dev)

One seed script creates: 1 demo school ("Kinbridge Demo School"), 2 classes × 2 sections, ~10 students with linked parents, 2 teachers, 5 school-days of attendance, 1 exam with results across 3 subjects, 1 fee structure with a mix of paid/pending payments. Enough to exercise every MVP screen without touching real data. Re-runnable (truncates and reseeds) so local state never gets stuck.

## Where the audited AI features plug in

From the Phase 2 audit: `ai-report-summary` and `ai-attendance-insight` are Gemini calls over data that already exists in `exam_results`/`attendance` — no new tables needed. The reframed fee-reminder-timing feature reads `fee_payments` history directly (days-until-due, days-overdue) — it's a scoring function, not a model call, and needs no schema beyond what's already here.

## Next

Phase 4 is the MVP frontend, on localhost, one school. Given four dashboards (Admin/Teacher/Student/Parent) plus the public site, which do you want built first?
