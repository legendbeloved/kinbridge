"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useExperience, type TourRole } from "@/lib/experience";

type Step = {
  title: string;
  body: string;
  target: string;
  /** Try these selectors in order until one is visible (useful for responsive duplicates). */
  targets?: string[];
  placement?: "auto" | "center";
};

const STEPS: Record<TourRole, Step[]> = {
  school_admin: [
    {
      title: "Your workspace",
      body: "Page content opens here. The sidebar (or More on a phone) holds every admin section.",
      target: "today-header",
      placement: "center",
    },
    {
      title: "Menu",
      body: "Students, fees, tests, and settings live in the menu. On a phone, tap More at the bottom.",
      target: "nav",
      targets: ["nav", "mobile-nav"],
    },
    { title: "Search", body: "Ctrl+K (or ⌘K) finds students, teachers, classes, notices, and pages.", target: "search" },
    { title: "Notifications", body: "Urgent, info, and success updates appear here. Mark them read when you are done.", target: "bell" },
    {
      title: "Toolbar",
      body: "Activity feed, contextual help, and keyboard shortcuts. Replay this tour from Settings → Experience.",
      target: "tools",
      targets: ["tools", "tools-mobile"],
    },
  ],
  teacher: [
    { title: "Today", body: "Your classes, homework queue, and quick actions start on this screen.", target: "today-header", placement: "center" },
    { title: "Search", body: "Ctrl+K jumps to a student in your sections or a class page.", target: "search" },
    { title: "Notifications", body: "Fee, attendance, and result notes land in the bell.", target: "bell" },
    { title: "Attendance", body: "Open Attendance from the menu. Use All present and offline-safe save.", target: "nav", targets: ["nav", "mobile-nav"] },
  ],
  student: [
    { title: "Today", body: "Homework, fees, attendance, and tests for your class show here.", target: "today-header", placement: "center" },
    { title: "Search", body: "Ctrl+K opens tests, results, documents, and fees.", target: "search" },
    { title: "Phone navigation", body: "On a phone, the bottom bar keeps Today, Homework, Tests, and Fees one tap away.", target: "mobile-nav" },
    { title: "Ask Kinbridge", body: "Ask in the header answers questions about your own record only.", target: "ask" },
  ],
  parent: [
    { title: "Your children", body: "Each child has a card on Today. The selector in the header drives the other pages.", target: "today-header", placement: "center" },
    { title: "Child switcher", body: "Switch children here. Fees, homework, and results follow the child you pick.", target: "child-switcher", targets: ["child-switcher", "today-header"] },
    { title: "Search", body: "Ctrl+K finds a child and switches the dashboard to them.", target: "search" },
    { title: "Notifications", body: "Fee reminders and published results appear in the bell.", target: "bell" },
  ],
  super_admin: [
    { title: "Platform desk", body: "Approve schools, manage users, and read cross-school reports from here.", target: "today-header", placement: "center" },
    { title: "Navigation", body: "Schools, Users, Roles, and Reports — use the sidebar or the mobile tabs.", target: "nav", targets: ["nav", "mobile-nav"] },
    { title: "Search", body: "Ctrl+K finds a school by name or city.", target: "search" },
    { title: "Sign out", body: "Replay guided tours for other roles from Kinbridge Demo School → Settings → Experience.", target: "nav", placement: "center" },
  ],
};

type Box = { top: number; left: number; width: number; height: number };

function findVisibleTarget(ids: string[]): Element | null {
  for (const id of ids) {
    const nodes = document.querySelectorAll(`[data-tour="${id}"]`);
    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      if (rect.width > 4 && rect.height > 4 && rect.bottom > 0 && rect.top < window.innerHeight) {
        return node;
      }
    }
  }
  return null;
}

function measure(el: Element): Box {
  const rect = el.getBoundingClientRect();
  return { top: rect.top, left: rect.left, width: rect.width, height: rect.height };
}

export function OnboardingTour({ role }: { role: TourRole }) {
  const seen = useExperience((state) => state.seenTours);
  const request = useExperience((state) => state.tourRequest);
  const completeTour = useExperience((state) => state.completeTour);
  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [missingTarget, setMissingTarget] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const finish = () => setReady(true);
    const unsub = useExperience.persist.onFinishHydration(finish);
    if (useExperience.persist.hasHydrated()) finish();
    return unsub;
  }, []);

  const open = ready && (request === role || !seen.includes(role));
  const steps = STEPS[role];
  const current = steps[step] ?? steps[0];

  const replayGeneration = request === role ? request : "";
  useEffect(() => {
    setStep(0);
  }, [open, role, replayGeneration]);

  const updateBox = useCallback(() => {
    if (!open || !current) return;
    const ids = current.targets ?? [current.target];
    const node = findVisibleTarget(ids);
    if (!node) {
      setBox(null);
      setMissingTarget(true);
      return;
    }
    setMissingTarget(false);
    try {
      node.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    } catch {
      /* ignore */
    }
    const rect = measure(node);
    const tooLarge = rect.height > window.innerHeight * 0.45 || rect.width > window.innerWidth * 0.85;
    if (tooLarge || current.placement === "center") {
      setBox(null);
      return;
    }
    const pad = 6;
    setBox({
      top: rect.top - pad,
      left: rect.left - pad,
      width: rect.width + pad * 2,
      height: rect.height + pad * 2,
    });
  }, [open, current]);

  useLayoutEffect(() => {
    if (!open) return;
    updateBox();
    const t1 = window.setTimeout(updateBox, 100);
    const t2 = window.setTimeout(updateBox, 400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [open, step, updateBox]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => updateBox();
    onResize();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", updateBox, true);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", updateBox, true);
    };
  }, [open, updateBox]);

  if (!open || !current || !mounted) return null;

  const dialog = (
    <div className="fixed inset-0 z-[100] isolate" role="presentation">
      <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />
      {box && (
        <div
          className="absolute rounded-lg ring-2 ring-marigold pointer-events-none z-[1] bg-transparent"
          style={{ top: box.top, left: box.left, width: box.width, height: box.height, boxShadow: "0 0 0 9999px rgba(14,14,20,0.55)" }}
        />
      )}
      <div
        className="fixed z-[2] left-3 right-3 bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:left-auto sm:right-6 sm:w-[24rem] glass-panel bg-mist dark:bg-ink p-4 shadow-glass border border-ink/15 dark:border-mist/20 max-h-[min(70vh,24rem)] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
      >
        {missingTarget && !box && (
          <p className="text-xs text-marigold mb-2">This step is in another part of the layout on your screen size — read on and tap Next.</p>
        )}
        <p className="text-xs text-ink/50 dark:text-mist/50 mb-1">
          Step {step + 1} of {steps.length}
        </p>
        <div className="h-1 rounded-full bg-ink/10 dark:bg-mist/10 mb-3">
          <div className="h-full bg-marigold rounded-full transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
        <h2 id="tour-title" className="font-display text-lg">
          {current.title}
        </h2>
        <p className="text-sm text-ink/70 dark:text-mist/70 mt-2 mb-4">{current.body}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="h-11 px-3 rounded-md border border-ink/20 dark:border-mist/20 text-sm disabled:opacity-40"
            onClick={() => setStep((value) => Math.max(0, value - 1))}
            disabled={step === 0}
          >
            Previous
          </button>
          {step < steps.length - 1 ? (
            <button type="button" className="h-11 px-3 rounded-md bg-marigold text-ink text-sm font-medium" onClick={() => setStep((value) => value + 1)}>
              Next
            </button>
          ) : (
            <button type="button" className="h-11 px-3 rounded-md bg-marigold text-ink text-sm font-medium" onClick={() => completeTour(role)}>
              Done
            </button>
          )}
          <button type="button" className="h-11 px-3 text-sm text-ink/60 dark:text-mist/60" onClick={() => completeTour(role)}>
            Skip tour
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(dialog, document.body);
}
