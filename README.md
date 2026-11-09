# Kinbridge — Public Site (Phase 4, MVP)

The public-facing website for a Kinbridge school (currently: "Kinbridge Demo School"). Part of a multi-tenant school management ERP — see the project's other files (`brand-guide.md`, `brand-system.json`, `schema.sql`, `architecture.md`) for the full picture.

## What's built

The full public site — 11 pages, all verified with a clean production build:

- `/` — Home, with the hero, three named capabilities, and a notices preview
- `/about` — school story, facts, principal's message, facilities
- `/academics` — the five academic stages, Nursery through Grade 12
- `/faculty` — teacher directory
- `/events` — upcoming and past events
- `/notices` — full notice board
- `/admissions` — online admission form with validation and a confirmation state
- `/fees` — fee lookup (admission number + DOB) and a demo payment flow
- `/results` — exam result lookup (same admission number + DOB pattern)
- `/verify` — certificate/marksheet QR verification, wired to the `verify_document()` Supabase function with a demo-mode fallback (no live database needed to try it)
- `/contact` — validated contact form + school details

## Admin dashboard (Phase 5 — complete for MVP scope)

Live at `/admin`. Every section below is real, clickable, and backed by consistent demo data (the same "Aisha Rahman" you can look up on the public `/fees` and `/results` pages shows up here too):

- `/admin/login` — demo-mode login
- `/admin` — overview: enrollment, pending fees, collections, recent activity, quick actions
- `/admin/students` — searchable/filterable roster, add form, detail page (attendance %, fee status, results, generate-document shortcut)
- `/admin/teachers` — directory + add form
- `/admin/classes` — classes and sections, with class-teacher assignment
- `/admin/attendance` — mark attendance per section/date, present/absent/late/excused
- `/admin/homework` — assign and track submission counts
- `/admin/exams` — create an exam, enter marks per student per subject (grid entry)
- `/admin/fees` — fee structures + pending-payment list
- `/admin/notices` — post a notice (goes to WhatsApp/email/public site once wired to Supabase)
- `/admin/documents` — generate a document for any student, QR/verification token shown immediately

Not yet built (deliberately deferred past MVP, per the original phase plan): Staff management, Promotion, Transport, Hostel, Library, Inventory, Accounts, Payroll — `schema.sql` already has stub tables ready for when those phases start.

Auth is demo-mode only (localStorage session, no real security) until Supabase Auth is connected — see `architecture.md` for the real RBAC/RLS design that's ready to go live.

**Demo admin login:** `admin@kinbridgedemoschool.example` / `demo1234`

## Teacher dashboard (Phase 5 — MVP scope)

Live at `/teacher`, demo persona is Rohan Mehta (Mathematics, class teacher of Grade 7-A, also teaches Grade 7-B and Grade 8-A):

- `/teacher/login` — demo-mode login
- `/teacher` — today's classes, homework awaiting review, quick actions
- `/teacher/attendance` — mark attendance, scoped to the sections this teacher actually teaches
- `/teacher/homework` — assign and track homework for their sections
- `/teacher/exams` — enter marks for their subject only
- `/teacher/timetable` — weekly schedule (UI-only — `schema.sql` doesn't have a timetable table yet, a real gap from Phase 3; noted on the page itself)
- `/teacher/progress` — attendance % and latest marks across their students

**Demo teacher login:** `rohan.mehta@kinbridgedemoschool.example` / `demo1234`

## Student dashboard (Phase 5 — MVP scope)

Live at `/student`, demo persona is Aisha Rahman — the same student you can already look up on the public `/fees` and `/results` pages, and see in the Admin roster:

- `/student/login` — demo-mode login
- `/student` — attendance %, fee status, homework count, recent notices
- `/student/profile` — read-only profile
- `/student/attendance` — attendance % with a below-85% flag if it applies
- `/student/homework` — assigned homework with a mark-as-submitted toggle
- `/student/results` — latest exam results
- `/student/fees` — fee status + pay now (same demo-pay pattern as the public site)
- `/student/documents` — every document issued to them, QR code included
- `/student/notices` — the school notice board, in-dashboard

Deferred, and why: Study Materials and Online Classes have no schema backing (`schema.sql` doesn't have tables for either — a scope decision, not an oversight, since neither was in MVP). Chat with Teacher needs real-time messaging infrastructure (a new table plus Supabase Realtime), a genuinely separate piece of work, not a quick add like the rest of this list.

**Demo student login:** `aisha.rahman@kinbridgedemoschool.example` / `demo1234`

## Parent dashboard (Phase 5 — MVP scope, all four dashboards now complete)

Live at `/parent`, demo persona is Imran Rahman, father of two: Aisha (Grade 8-A) and Zainab (Grade 6-A) — the multi-child case real parent dashboards have to handle, not just a single-child stand-in.

- `/parent/login` — demo-mode login
- `/parent` — a child switcher in the sidebar (only appears when there's more than one child) drives every page below; the dashboard shows whichever child is selected
- `/parent/attendance`, `/parent/homework`, `/parent/results`, `/parent/fees` — same idea as the Student dashboard, scoped to the selected child, with fees using the same pay-now pattern
- `/parent/notifications` — a real notification center with read/unread state and an unread-count badge in the nav, per your own rule that every project needs one
- `/parent/notices` — the school notice board, in-dashboard

Child selection is Zustand (your canonical default), not React Context — in-memory only for now, noted in `lib/parent-store.ts` for when it's worth persisting.

**Demo parent login:** `imran.rahman@kinbridgedemoschool.example` / `demo1234`

**Worth knowing:** a fair amount of this dashboard's scaffolding — the child-switcher store, the notifications data model, the second child, the whole nav-and-layout shell — was already sitting in the project when I came back to build it. Real, sound, consistent with everything else here, so I built on top of it rather than redoing it; I only filled in the seven page files that were actually still empty.

All four dashboards are now feature-complete for MVP scope: 51 routes total, one clean production build.

## AI features (Phase 8)

Model: Google Gemini 1.5 Flash (your canonical default, free tier) via `lib/gemini.ts`. Every route calls the real API when `GEMINI_API_KEY` is set, and falls back to a genuinely useful deterministic response when it isn't — same demo-mode philosophy as Supabase throughout this project. All four were runtime-tested against the demo data before packaging, not just type-checked.

From the Phase 2 audit, four requested features earned a real model call; two didn't (see `brand-guide.md`/the original plan for why fee-defaulter prediction and the performance graph aren't here — they're a scoring rule and a chart, not AI):

- **AI report card summary** — `POST /api/ai/report-summary`, surfaced on `/admin/students/[id]`. Turns a student's marks into a 3–4 sentence plain-language note.
- **AI attendance insight** — `POST /api/ai/attendance-insight`, surfaced on `/teacher/attendance`. Flags anyone below 85% for the selected section, or says plainly that everyone's fine.
- **AI chat assistant** — `POST /api/ai/chat`, its own page at `/student/assistant` and `/parent/assistant`. Scoped strictly to one student's own attendance/fees/homework/results — the system prompt instructs it to decline anything else. Demo mode uses keyword routing instead, which is cruder and can't enforce that same scope guarantee; only the real Gemini call actually holds the line reliably.
- **AI notice drafting** — `POST /api/ai/generate-notice`, surfaced on `/admin/notices`. Turns a short instruction into a title + body, auto-filling the notice form.

Add `GEMINI_API_KEY` to `.env.local` (free tier at [aistudio.google.com/apikey](https://aistudio.google.com/apikey)) to see the real model output instead of the fallbacks.

## Multi-tenant Super Admin (Phase 9)

Live at `/super-admin`. Five demo schools, three states represented (approved, pending, suspended), so the approval workflow is real to click through, not just described:

- `/super-admin/login` — demo-mode login
- `/super-admin` — platform-wide stats, schools awaiting approval, suspended schools
- `/super-admin/schools` — every school, filterable by status
- `/super-admin/schools/[id]` — approve a pending school, suspend an active one, or reactivate a suspended one
- `/super-admin/reports` — students-per-school and board-type distribution, aggregated across every approved school
- `/get-started` (public) — the other half of the loop: a school requests access here, which is what puts them in the Super Admin's pending queue in a real deployment

Built, and why: this is the part of the spec that turns Kinbridge from "one school's software" into an actual SaaS, so it earned real depth — a working approve/suspend/reactivate flow, not just a static list.

Deliberately not built as part of the original Super Admin work, though most of this list got built later as its own queued item — see the numbered sections below for User Management + Roles & Permissions (built) and Settings pages (built). Backup & Restore remains genuinely out of scope: a real operational feature against a real live database — faking it would be worse than not having it.

**Demo super admin login:** `owner@kinbridge.example` / `demo1234`

All five roles (Super Admin, School Admin, Teacher, Student, Parent) now share the one auth context. 62 routes total, one clean production build.

## Phase 10 — the deferred modules, and a real schema validation catch

You asked for all 25 items from the "what else could we add" list. Here's what actually happened with each, honestly:

**Built this pass — the 7 modules deferred from day one:**
`/admin/staff`, `/admin/transport`, `/admin/hostel`, `/admin/library`, `/admin/inventory`, `/admin/payroll`, `/admin/accounts`. Same list-plus-form pattern as everything else here. 69 routes total now, clean build.

**Schema extended for everything else on the list** (`schema.sql`), even the parts whose UI isn't built yet — new tables for `timetable_slots` (making Timetable real instead of a UI-only stub), `promotion_batches`, `behavior_records`, `ptm_slots`, `messages` (Chat with Teacher), `study_materials`, `online_classes`, plus catalog tables for transport/hostel/library, an installment split on `fee_structures`, and an `sms` channel + broadcast flag on `notifications`.

**A real bug this caught:** for the first time, I actually installed Postgres in this sandbox and ran the full `schema.sql` against it instead of just eyeballing the SQL. It found a genuine error that had been sitting there since Phase 3 — `current_role` is a reserved Postgres keyword, so a function I'd named `current_role()` for the RLS policies was silently broken and would have failed the moment anyone tried to actually run this file. Renamed to `current_school_role()` everywhere, re-ran the full schema end to end against a real database, 37 tables created clean. Worth knowing this existed for a while unnoticed — nobody had actually executed this SQL until now.

**All 14 items from the original list are now built.** See the numbered sections below for each.

**Getting different treatment, on purpose, not just delayed:**
- **Multi-language support** — this isn't a page to add, it's a structural change to every one of the 69 routes already built (extracting every string to translation files, adding next-intl or similar). Doing it now means doing it once, correctly, across everything that exists — doing it earlier would have meant redoing it every time a new page got added, which was every single turn. Worth a dedicated pass, not a bullet point.
- **Offline/low-bandwidth mode** — an architecture decision (service worker, caching strategy, what happens when a save fails silently), not a feature page. Needs a real conversation about tradeoffs before touching code.
- **Backup & Restore** — a real operational feature against a real live database. There's nothing honest to demo here without one.
- **SMS fallback** — same shape as WhatsApp Business API: needs a real gateway account (MSG91, Twilio) before the code means anything. Schema's ready (`sms` is now a valid channel); the account is yours to set up.

Say the word on any of the "still queued" items and they're next.

## Promotion (first item off the queue)

`/admin/promotion` — moves every active student up one grade at year-end, keeping their section letter (Grade 7-B stays "B" as it becomes Grade 8-B). Shows the full from→to mapping before anything runs, needs a confirm step since it's a real bulk change, and logs each run to a visible history list. Added Grade 9 to the class list so promoted Grade 8 students have somewhere to land — previously the top grade in the demo data.

One honest limit: this updates the roster within this page's own session only. It won't show up on the Teacher's class roster or the Parent's dashboard, because those are separately built from the same static demo-data file, not a shared live store — converting all ~70 routes to read from one shared reactive store would be a large refactor on its own, disproportionate to building Promotion itself. Once real data comes from Supabase, one update naturally shows up everywhere that queries it, which is exactly the problem a real database solves and a demo can't fake cheaply.

If a student's already at the top grade with nowhere to promote to, the logic marks them for graduation instead of erroring — ties forward into the still-queued Alumni portal item without needing to revisit this page later.

## Timetable (second item off the queue, now real)

`/admin/timetable` — pick a section, see its week, add a slot (subject, teacher, day, time). `/teacher/timetable` now reads the same real data, filtered to the logged-in teacher, instead of the old hand-written mock. Demo schedule is generated from teachers' actual `sectionsTeaching` assignments, not invented separately, so it stays consistent with the rest of the roster — Grade 6-A and the brand-new Grade 9-A are genuinely thin on staffing right now, which the page says plainly rather than papering over with fake teachers.

**A real bug this caught:** the first version of the generator built each section's week independently, rotating through that section's own subject list. It compiled fine and looked plausible, but Rohan Mehta teaches Math in three different sections — and the naive per-section rotation happily scheduled him in two of them at the same time on four separate days, which is obviously impossible. Caught it by actually inspecting the generated data for teacher double-bookings rather than trusting that "it looks right," not by staring at the code. Fixed by building the schedule slot-by-slot across every section at once, tracking which teachers are already committed each period, and leaving a section free rather than forcing a clash when every option for it is busy. Re-verified: 80 slots, zero double-bookings.

The `substituteTeacherId` field from the Phase 10 schema is displayed if a slot has one, but nothing in this feature sets it yet — that's what the still-queued Substitute Teacher Assignment item actually does.

## Behavior / merit tracking (third item off the queue)

Three touchpoints, since recording and viewing naturally happen on different sides:

- `/teacher/behavior` — log a merit or incident for any student in your own sections, with a point value and description
- `/student/behavior` — a running point total plus the full history
- `/parent/behavior` — the same view, scoped to whichever child is selected

Also fed this into the AI report summary from Phase 8 — when a student has both exam results and a behavior/merit record, the summary now naturally weaves in one relevant note (tested: Aisha's summary picked up her library-shelf merit alongside her Science/Social Studies marks) instead of treating academics and behavior as two disconnected systems. Runtime-verified, not just type-checked.

## Parent-teacher meeting scheduler (fourth item off the queue)

`/teacher/ptm` — open 15-minute slots for an upcoming PTM day, see who's booked into each. `/parent/ptm` — scoped to whichever child is currently selected, shows slots for that child's actual teachers only (Aisha's page shows Rohan/Fatima/Arjun/Suresh; Zainab's shows just Priya, her one teacher so far), book an open slot or cancel your own. Switching children in the sidebar switches which teachers' slots you see — Imran's two kids have almost entirely different teacher lists, so this was worth actually testing both ways, not just building for one child and assuming it'd generalize.

## Chat with Teacher (fifth item off the queue)

`/teacher/messages` — a thread per student, unread count per thread, reply inline. `/parent/messages` — scoped to the selected child, one thread per one of that child's actual teachers, re-scopes automatically when you switch children.

The decision flagged before starting: this is async message threads, not simulated live chat. No live push, no "typing…" indicator — a message just sits there until the other side opens the page, the same way it'll actually work once this reads from the `messages` table with Supabase Realtime layered on top for the live-update part. Building fake real-time now would mean throwing it away the moment real infrastructure exists; building the async version now means the data model and UI carry over directly, and only the delivery mechanism changes later.

## Study Materials (sixth item off the queue)

`/teacher/materials` — post a resource (title, description, link) per section, no due date or submission tracking, which is the actual difference from Homework. `/student/materials` — see what's posted for your own section. Kept to Teacher and Student only, matching where the original spec placed it — Parent didn't get a copy since there's no clear need for parents to browse a subject's revision notes the way they need to see fees or results.

## Online Classes (seventh item off the queue)

`/teacher/online-classes` — schedule a session (title, section, date/time, meeting link). `/student/online-classes` — see what's coming up for your section with a Join link. Same scoping call as Study Materials: Teacher and Student only, no Parent copy. Kinbridge doesn't host the call itself — the meeting link is just whatever external Zoom/Meet URL the teacher pastes in, the same way Study Materials points at an external file rather than storing one.

## Fee installments (eighth item off the queue)

An opt-in extension of the existing fee model, not a parallel one. `/admin/fees`'s "New fee structure" form now has a split-into-N-installments option. `/student/fees` and `/parent/fees` check whether the student has an installment plan and show the per-installment breakdown with its own pay button when they do, falling back to the original pay-in-full view when they don't — most students still pay in full, unchanged.

Scoped deliberately: the summary views (`/admin/students/[id]`'s fee card, the three dashboard homes, the public `/fees` lookup) still show the simple paid/pending picture and weren't touched, since a summary stays accurate either way — "pending" if anything's outstanding, correct total either way. The granular breakdown only needed building where someone's actually paying, not everywhere a fee amount happens to be shown. Verified both paths by data, not just code: Aisha (installment plan) and Zainab (pay in full) sit right next to each other as the parent's two children, so switching between them in the sidebar exercises both branches directly.

## Mass/emergency broadcast (ninth item off the queue)

Same honesty as the Nav.tsx and Parent-dashboard-scaffolding moments earlier: this one was already sitting in the project, fully built, when I came to do it — `/admin/broadcast` (compose → review → confirm → send, using the destructive button styling since it's a genuinely high-stakes action), the urgent flag on the `Notice` type, a real urgent notice in the shared data, and matching urgent styling already applied across the public, Student, and Parent notice boards. Verified rather than trusted: ran the type check and full build myself, confirmed `/admin/broadcast` is wired into the sidebar nav and compiles clean. 83 routes now.

The one thing worth adding on top: the code comment in `broadcast/page.tsx` correctly distinguishes this from a routine notice — a broadcast forces every channel at once regardless of a family's usual preference, which is the right call for "school closed today" and the wrong one for routine notices.

## Longitudinal result trends (tenth item off the queue)

An addition alongside the existing results view, not a replacement — most students still have one term on record (unchanged), Aisha has two, which is what makes a real trend possible for her. A shared `ResultTrend` component now appears on `/student/results`, `/parent/results`, and `/admin/students/[id]` whenever history exists, showing each subject's move between terms with an up/down indicator.

Also fed into the AI report summary: it now picks out the single biggest term-over-term move (Mathematics, +10, tested directly) rather than reciting every subject's delta — matching the same "weave in one relevant thing, don't list everything" instruction already governing how it handles behavior notes.

## Alumni portal (eleventh item off the queue)

The actual claim behind this item — that Kinbridge's QR verification keeps working on a document years after a student leaves — needed a real test case to mean anything, so added one: Rhea Sharma, an alumna with a transfer certificate issued last year. `/admin/alumni` lists graduated students with their issued documents and a shortcut into the existing document-generation flow (nothing new needed there — it was already student-agnostic).

The genuinely useful catch here: adding a real alumna surfaced three places that quietly assumed every student in `demoStudents` was currently enrolled. The main `/admin/students` roster would have shown her mixed in with active students; the dashboard's "Students enrolled" count would have included her; the Promotion preview would have listed her "Grade 12-A" section as if it were part of this year's cohort. Fixed all three — the roster now defaults to active students (with a link to Alumni), the enrolled count filters to active, and Promotion's grouping skips anyone already graduated. None of these were wrong in a way that broke the build; they were wrong in the way that only shows up once real data with an edge case actually exists; not a great argument for skipping data model changes and calling it a demo limitation.

Also upgraded `/verify`'s demo mode while I was in there: it was checking one hardcoded token, which meant it could never have demonstrated the alumni claim in the first place. It now looks up against the real demo dataset, so both Aisha's current marksheet and Rhea's year-old certificate verify the same way, through the same code path.

## Substitute teacher assignment (twelfth item off the queue)

`/admin/timetable` now has an "Assign substitute" control on every slot. `/teacher/timetable` shows both directions — a teacher's own slot marked "Covered by [name]" when someone's filling in for them, and any slot they're covering for someone else marked "Substituting for [name]," styled distinctly so it doesn't read as a normal class.

This one took two tries to seed correctly, and both are worth stating plainly rather than glossing over. First attempt hardcoded a specific scenario — Fatima's out, Rohan covers her Grade 8-A Science — without checking whether Rohan was already busy at that exact time. Running it against the actual generated schedule showed every one of her slots in that section landed exactly when he was already teaching something else, which would have silently double-booked him — the same category of bug the base timetable generator had, just between a primary assignment and a substitute one this time instead of two primary ones. Rewrote it to search for a slot and substitute that are actually free at the same day and time, still preferring a scenario that involves Rohan so the feature shows up on the page normally checked, falling back to any valid pair if it doesn't find one. Re-verified: zero clashes, and it landed on a real, sensible substitution (Suresh Kumar covering Rohan's Monday 9am Grade 7-A Math).

## Settings pages (thirteenth item off the queue)

`/admin/settings`, four tabs. Website is the one with real, immediate effect — school name, tagline, contact details, address — no external account needed, and it's what would feed the public site's About/Contact pages. WhatsApp, Email, and Payment Gateway are genuinely just credential-entry forms, and the page says so directly rather than pretending otherwise: each has a Connected/Not Connected badge driven by whether the fields are filled, and copy explaining that saving stores configuration for when a real account exists — it doesn't create a Meta Business API number, an email provider account, or a Razorpay account for you. Payment Gateway defaults to test mode with a visible toggle, so switching to live isn't an accident.

## User Management + Roles & Permissions (fourteenth and last item off the queue)

`/super-admin/users` — every user across every school, filterable by role, with suspend/reactivate (guarded so a Super Admin account can't be suspended by accident). Seeded with users from three different schools, not just Kinbridge Demo, since the entire point is that this is cross-school. `/super-admin/roles` — a read-only matrix of what `schema.sql`'s RLS policies actually enforce, stated as such: the database is the real security boundary, this page documents it rather than configuring it. Making it an editable settings panel instead would have meant either faking permission toggles that don't do anything, or rebuilding RBAC as a data-driven system instead of policy-driven — a much bigger undertaking than this one queue item, and not what was asked for.

Building the matrix from the actual policies is what caught the last real bug in this project: the Students row was supposed to say Super Admin gets no access (matching the documented principle that a platform operator managing which schools exist shouldn't casually see every child's data across every customer school), but the underlying `students_select` policy had an unconditional bypass granting Super Admin full access anyway — inconsistent with `attendance_select` and `documents_select`, which were already scoped correctly and never had this bypass. Fixed the policy to match the stated intent, then re-ran the complete schema against a real Postgres database from a clean state to confirm it still applies end to end — 37 tables, no errors.

That's all 14 items from the original list. 87 routes total, one clean build.

## A layout bug caught and fixed along the way

The public site's Nav and Footer were originally in the root layout, which meant they were silently wrapping every dashboard too — each dashboard page was shipping the public marketing site's header/footer bundle it never needed and never showed cleanly. Fixed by moving all public pages into a `(public)` route group with their own layout, and keeping the root layout to just fonts and the shared auth provider. Worth knowing since it changed the app's folder structure — nothing you need to do, just flagging it so the structure doesn't look unfamiliar if you go looking.

## Stack

Next.js 14 (App Router, TypeScript strict) · Tailwind CSS · Framer Motion · Space Grotesk + General Sans + IBM Plex Mono

## Run it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Create `.env.local` (see `.env.example`). The site runs fine without these — `/verify` falls back to a demo mode with sample data, and `/fees` and `/results` use a hardcoded demo record (admission number `KB2026-014`, DOB `12 Mar 2016`) — but connecting a real Supabase project turns on live lookups everywhere.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Database

Full schema (all MVP tables + RLS policies + the public verification function) is in `schema.sql`. Run it in your Supabase project's SQL editor. See `architecture.md` for the API surface and RBAC summary.

## A note on security

`npm audit` will flag a handful of Next.js advisories that apply broadly across many versions (image-optimizer, i18n middleware, WebSocket-upgrade edge cases) — this app doesn't currently use any of those features, and it's pinned to the latest patched 14.x release. A Next.js 15/16 upgrade is available whenever you want it; that's a deliberate version bump, not something done automatically here since it's a breaking change.

## Brand

Full identity, tokens, and rationale: `brand-guide.md` and `brand-system.json`. Logo concept: `logo-concept.svg`.
