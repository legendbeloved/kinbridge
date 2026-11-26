"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { demoNotifications } from "@/lib/demo-data";

export type TourRole = "school_admin" | "teacher" | "student" | "parent" | "super_admin";

export type HubNotice = {
  id: string;
  title: string;
  body: string;
  kind: "urgent" | "info" | "success";
  read: boolean;
  at: string;
};

export type RecentSearch = { title: string; href: string; type: string };

export type BoardLayout = { order: string[]; hidden: string[] };

export type StaffComment = {
  id: string;
  studentId: string;
  author: string;
  text: string;
  at: string;
};

export type DocTemplate = { id: string; name: string; body: string };

export type SavedFilter = { name: string; query: string; className: string; fee: string; sort: string };

export type QueueStatus = "pending" | "syncing" | "synced" | "failed";

export type OfflineAction = { id: string; label: string; at: string; status: QueueStatus };

export type DeviceSession = { id: string; device: string; place: string; current?: boolean };

export type FeedbackEntry = {
  id: string;
  kind: "idea" | "problem" | "praise";
  message: string;
  page: string;
  role: string;
  at: string;
  resolved: boolean;
};

type ExperienceState = {
  seenTours: TourRole[];
  tourRequest: TourRole | null;
  completeTour: (role: TourRole) => void;
  replayTour: (role: TourRole) => void;
  clearTourRequest: () => void;
  setupSteps: string[];
  markSetupStep: (id: string) => void;
  recent: RecentSearch[];
  rememberSearch: (item: RecentSearch) => void;
  clearRecent: () => void;
  layouts: Record<string, BoardLayout>;
  setLayout: (board: string, layout: BoardLayout) => void;
  notices: HubNotice[];
  markNotice: (id: string, read: boolean) => void;
  markAllNotices: () => void;
  channels: { urgent: boolean; info: boolean; success: boolean };
  setChannel: (key: "urgent" | "info" | "success", on: boolean) => void;
  comments: StaffComment[];
  addComment: (studentId: string, author: string, text: string) => void;
  reminders: { fees: boolean; homework: boolean; meetings: boolean };
  setReminder: (key: "fees" | "homework" | "meetings", on: boolean) => void;
  templates: DocTemplate[];
  updateTemplate: (id: string, body: string) => void;
  filters: SavedFilter[];
  saveFilter: (filter: SavedFilter) => void;
  removeFilter: (name: string) => void;
  queue: OfflineAction[];
  enqueue: (label: string) => void;
  setQueueStatus: (id: string, status: QueueStatus) => void;
  removeQueueItem: (id: string) => void;
  sessions: DeviceSession[];
  revokeSession: (id: string) => void;
  twoFactor: boolean;
  setTwoFactor: (on: boolean) => void;
  quietHours: { enabled: boolean; from: string; to: string; holdNonUrgent: boolean };
  setQuietHours: (patch: Partial<{ enabled: boolean; from: string; to: string; holdNonUrgent: boolean }>) => void;
  feedback: FeedbackEntry[];
  addFeedback: (entry: Omit<FeedbackEntry, "id" | "at" | "resolved">) => void;
  resolveFeedback: (id: string, resolved: boolean) => void;
  insights: { id: string; title: string; description: string }[];
};

const seedNotices: HubNotice[] = demoNotifications.map((item) => ({
  id: item.id,
  title: item.title,
  body: item.body,
  kind: item.type === "fee_reminder" || item.type === "attendance" ? "urgent" : item.type === "result" ? "success" : "info",
  read: item.read,
  at: item.date,
}));

export const useExperience = create<ExperienceState>()(
  persist(
    (set) => ({
      seenTours: [],
      tourRequest: null,
      completeTour: (role) =>
        set((state) => ({
          seenTours: state.seenTours.includes(role) ? state.seenTours : [...state.seenTours, role],
          tourRequest: null,
        })),
      replayTour: (role) =>
        set((state) => ({
          seenTours: state.seenTours.filter((item) => item !== role),
          tourRequest: role,
        })),
      clearTourRequest: () => set({ tourRequest: null }),
      setupSteps: [],
      markSetupStep: (id) =>
        set((state) => ({
          setupSteps: state.setupSteps.includes(id) ? state.setupSteps : [...state.setupSteps, id],
        })),
      recent: [],
      rememberSearch: (item) =>
        set((state) => ({
          recent: [item, ...state.recent.filter((entry) => entry.href !== item.href || entry.title !== item.title)].slice(0, 5),
        })),
      clearRecent: () => set({ recent: [] }),
      layouts: {},
      setLayout: (board, layout) => set((state) => ({ layouts: { ...state.layouts, [board]: layout } })),
      notices: seedNotices,
      markNotice: (id, read) =>
        set((state) => ({
          notices: state.notices.map((item) => (item.id === id ? { ...item, read } : item)),
        })),
      markAllNotices: () => set((state) => ({ notices: state.notices.map((item) => ({ ...item, read: true })) })),
      channels: { urgent: true, info: true, success: true },
      setChannel: (key, on) => set((state) => ({ channels: { ...state.channels, [key]: on } })),
      comments: [
        {
          id: "c1",
          studentId: "s1",
          author: "Rohan Mehta",
          text: "Aisha asked for an extra practice set before the mathematics check.",
          at: "8 Nov 2026",
        },
      ],
      addComment: (studentId, author, text) =>
        set((state) => ({
          comments: [
            { id: `c-${Date.now()}`, studentId, author, text, at: "Today" },
            ...state.comments,
          ],
        })),
      reminders: { fees: true, homework: true, meetings: false },
      setReminder: (key, on) => set((state) => ({ reminders: { ...state.reminders, [key]: on } })),
      templates: [
        { id: "fee", name: "Fee receipt", body: "{{school}} received {{amount}} from {{parent}} for {{student}}." },
        { id: "notice", name: "Notice", body: "{{school}} â€” {{title}}\n\n{{body}}\n\nOffice of the principal" },
        { id: "certificate", name: "Certificate", body: "This certifies that {{student}} of {{class}} has completed the term in good standing." },
      ],
      updateTemplate: (id, body) =>
        set((state) => ({
          templates: state.templates.map((item) => (item.id === id ? { ...item, body } : item)),
        })),
      filters: [],
      saveFilter: (filter) =>
        set((state) => ({
          filters: [filter, ...state.filters.filter((item) => item.name !== filter.name)].slice(0, 6),
        })),
      removeFilter: (name) => set((state) => ({ filters: state.filters.filter((item) => item.name !== name) })),
      queue: [],
      enqueue: (label) =>
        set((state) => ({
          queue: [{ id: `q-${Date.now()}`, label, at: new Date().toLocaleTimeString(), status: "pending" }, ...state.queue],
        })),
      setQueueStatus: (id, status) =>
        set((state) => ({ queue: state.queue.map((item) => (item.id === id ? { ...item, status } : item)) })),
      removeQueueItem: (id) => set((state) => ({ queue: state.queue.filter((item) => item.id !== id) })),
      sessions: [
        { id: "this", device: "This browser", place: "Bengaluru", current: true },
        { id: "phone", device: "Phone", place: "Bengaluru", current: false },
      ],
      revokeSession: (id) => set((state) => ({ sessions: state.sessions.filter((item) => item.id !== id || item.current) })),
      twoFactor: false,
      setTwoFactor: (on) => set({ twoFactor: on }),
      quietHours: { enabled: false, from: "21:00", to: "07:00", holdNonUrgent: true },
      setQuietHours: (patch) => set((state) => ({ quietHours: { ...state.quietHours, ...patch } })),
      feedback: [
        { id: "fb1", kind: "idea", message: "Could the attendance register remember yesterday's absences?", page: "/teacher/attendance", role: "teacher", at: "14 Nov 2026", resolved: false },
        { id: "fb2", kind: "praise", message: "The fee receipt with the QR code is exactly what we needed.", page: "/parent/fees", role: "parent", at: "13 Nov 2026", resolved: true },
      ],
      addFeedback: (entry) =>
        set((state) => ({
          feedback: [{ id: `fb-${Date.now()}`, at: "Just now", resolved: false, ...entry }, ...state.feedback],
        })),
      insights: [],
      resolveFeedback: (id, resolved) =>
        set((state) => ({ feedback: state.feedback.map((item) => (item.id === id ? { ...item, resolved } : item)) })),
    }),
    { name: "kinbridge-experience" }
  )
);
