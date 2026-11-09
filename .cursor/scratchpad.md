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
