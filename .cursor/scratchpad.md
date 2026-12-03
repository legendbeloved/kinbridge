# Project Scratchpad

## Background and Motivation

Kinbridge is a multi-tenant school-management SaaS and public school website. It connects schools, teachers, students, and families through verified records, school operations, and timely communication. The current codebase is a feature-complete MVP with demo data and a Supabase-ready architecture.

## Key Challenges and Analysis

- Demo-mode interactions currently stand in for production authentication, shared persistence, notifications, payments, and external messaging providers.
- Tenant isolation and role-based access are designed in the PostgreSQL/Supabase schema and require live Supabase configuration to enforce them in production.
- A pass on 9 Nov 2026 found broken demo behavior rather than missing product scope: the project typechecked except for one error, but dark mode, search, login, and keyboard help did not behave as the UI promised.

## High-level Task Breakdown

1. Preserve the MVP's demonstration flow and role boundaries.
2. Connect Supabase Auth, database, storage, and third-party credentials for production operation.
3. Add deferred cross-cutting work such as internationalization and offline support in dedicated passes.

## Project Status Board

- [x] Planner orientation: project purpose and present MVP scope documented.
- [x] Executor: installed declared npm dependencies and started the Next.js development server at http://127.0.0.1:3000.
- [x] Repair pass (9 Nov 2026): fixed the defects below. `npx tsc --noEmit` is clean. Checked in the browser: wrong-portal login, admin login, dark mode class, shortcuts dialog, admin search to a student record, public search hiding student records, unknown student 404, and document verification for `f6e5d4c3b2a1`.
- [x] Responsive & dark-mode polish pass (4 Dec 2026): mobile-first spacing, table overflow and brand-token fixes across 54 tracked files; typechecked, built (122/122) and browser-verified (48 checks). Details below.
- [x] Demo-asset & favicon fix (4 Dec 2026): generated the 21 referenced demo images and declared the root favicon; all 404s cleared. Details below.

### Responsive & dark-mode polish pass (4 Dec 2026)

- Scope: 54 tracked files (public pages, all five role dashboards, shared components, `globals.css`). Mobile-first spacing with `sm:`/`lg:` breakpoints and `dark:` variants; no behavior changes.
- Fixes:
  - Removed double horizontal padding from 10 admin dashboard pages (`transport`, `students`, `classes`, `calendar`, `staff`, `attendance`, `inventory`, `payroll`, `library`, `fees`) and `accounts` after `DashboardShell`'s `<main>` gained `px-4 sm:px-6 lg:px-8`.
  - Aligned 10 public pages (`about`, `academics`, `events`, `notices`, `results`, `verify`, `admissions`, `admissions/status`, `get-started`, `contact`/`faculty`/`fees`) to the `px-4 sm:px-6 py-10 sm:py-16` convention.
  - Brand-token typo fixes: `ring-bridgeware` → `ring-bridgewater` (`Button`); `bridgewareDark` → `bridgewaterDark` (`FacultyCard`).
  - `globals.css`: `.glass-panel:has(table)` gains `overflow-x: auto` and a mobile `min-width` table; `.card` and `.page-title` made responsive.
  - `Button` sizes made responsive; super-admin mobile header gained `GlobalSearch` and `ThemeToggle`.
- Verification:
  - `npx tsc --noEmit`: clean (exit 0).
  - `npx next build`: 122/122 pages.
  - Browser (system Chrome via `playwright-core`, no Chromium download): 16 routes × 3 viewports (375/768/1280) = 48 checks; all HTTP 200, zero horizontal overflow, no page errors.
  - Extended browser pass over authenticated screens (same 3 viewports): admin (`home`, `students`, `fees`, `timetable`, `analytics`, `library`), teacher (`home`, `attendance`, `timetable`, `assistant`), student (`home`, `tests`, `results`), parent (`home`, `assistant`), super-admin (`health`, `reports`, `roles`, `schools`, `users`), plus `/styleguide` and a 404 route = 66 checks. Every role login landed on its own dashboard; zero overflow, zero page errors.
- Observations (pre-existing, not regressions): `/icon-192.png` and `/icon-512.png` (referenced by `public/manifest.json`) and the 8 `/images/faculty/*.jpg` photos did not exist, producing 404 console entries on home and faculty. `FacultyCard` already falls back to `Avatar` when `image` is absent.

### Demo-asset & favicon fix (4 Dec 2026)

- Scope: generated the static assets referenced by demo data and the manifest, and gave the app a real favicon.
- Fixes:
  - Created brand-colored placeholder images so demo data stays intact: `public/icon-192.png`, `public/icon-512.png`; 8 `public/images/faculty/*.jpg` (kavitha, rohan, fatima, arjun, priya, suresh, meera, daniel); 11 `public/images/avatars/*` (`student1–5.jpg`, `teacher1–5.jpg`, `default-student.png`).
  - The browser was requesting `/favicon.ico` (404) because the app declared no icon. Added an `icons` entry to the root metadata (`app/layout.tsx`) pointing at the generated `/icon-192.png` and `/icon-512.png`, which stops the implicit favicon request.
- Verification:
  - `npx tsc --noEmit`: clean; `npx next build`: 122/122.
  - Headless capture of the mobile home load: `BAD=[]`, `CONSOLE_ERRS=[]`, and `/icon-192.png` requested with 200.
  - Re-ran the focused 18-check matrix (public + student/teacher profile × 3 viewports): `ROWS=18 PROBLEMS=0 ROUTES_WITH_404=0`.

### Fixes

- Dark mode now updates the effective theme and applies the `dark` class from a root theme provider. The theme toggle highlights only the mode that is selected. Ctrl/Cmd+Shift+D still cycles light, dark, and system.
- Global search follows the signed-in role. Admins still open student, teacher, and class records. Teachers only see their sections and land on student progress. Parents only see their own children and the child switcher updates. Super admins search schools. Signed-out visitors search public pages only, so the public header no longer lists student records or sends people to `/admin`.
- Enter in search no longer reads an undefined result when the list is empty.
- Each login page accepts only that portal's role. A matching account for another role stays signed out and explains which page to use.
- The keyboard-shortcuts button opens its dialog. Ctrl/Cmd+B returns to the current dashboard, Ctrl/Cmd+N opens the role's create page where one exists, and Ctrl/Cmd+S submits the form in the main area.
- Student and school detail pages call hooks before `notFound()`, so a missing id renders the 404 page instead of risking a hooks crash.
- A document generated in admin is stored in this browser and can be verified on `/verify`. The student documents page includes those newly issued codes.
- Opening the activity feed clears its unread dot.

## Lessons

- The expected scratchpad did not exist at task start; it was initialized with the current project summary.
- `npm ci` did not finalize the package-bin links in this environment; `npm install` reconciled the declared dependencies successfully before startup.
- Theme state that only changes the stored preference, without recomputing the effective theme and writing the `dark` class after hydration, leaves the page in light mode.
- A shared search component that always links to `/admin/...` breaks every role except school admin, including the public site.
- `login()` returning true for any demo account lets the wrong portal set a session and immediately bounce back to its login page with no error.
- Mounting the shortcuts dialog in a closed state means the button appears to do nothing.
- Widening a shared shell's `<main>` padding silently double-pads every page that also self-pads; when centralizing layout spacing, grep the routes for their own padding first.
- Misspelled brand-token classes (`bridgeware`, `bridgewareDark`) fail silently and drop styling; grep for the misspelling after any brand rename.
- Chrome can be driven headlessly in this sandbox with `playwright-core` and `channel: 'chrome'` — no Chromium download required. The sandbox may reject Chrome's own cache writes and exit non-zero, but the results printed before exit are still valid.
- A "Failed to load resource: 404" console entry with no matching ≥400 response in the network log is the browser's implicit `/favicon.ico` request; declaring `metadata.icons` (or an `app/icon.*` file) stops it. `next start` snapshots `public/` and metadata at build time, so any icon change needs a rebuild before it takes effect.
