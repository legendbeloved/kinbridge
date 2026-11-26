import { create } from "zustand";

type AnnouncementLevel = "info" | "warning" | "urgent";

type Announcement = {
  id: string;
  message: string;
  level: AnnouncementLevel;
  link?: string;
  linkLabel?: string;
  expiresAt?: string; // ISO date
};

type AnnouncementStore = {
  announcements: Announcement[];
  dismissed: string[];
  dismiss: (id: string) => void;
};

const DEMO_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    message: "Term 2 exam timetable is now live. Download and share with parents.",
    level: "info",
    link: "/admin/exams",
    linkLabel: "View timetable",
    expiresAt: "2027-01-01",
  },
];

export const useAnnouncementStore = create<AnnouncementStore>((set) => ({
  announcements: DEMO_ANNOUNCEMENTS,
  dismissed: typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("kinbridge_dismissed_ann") ?? "[]")
    : [],
  dismiss: (id: string) =>
    set((state) => {
      const next = [...state.dismissed, id];
      if (typeof window !== "undefined") {
        localStorage.setItem("kinbridge_dismissed_ann", JSON.stringify(next));
      }
      return { dismissed: next };
    }),
}));
