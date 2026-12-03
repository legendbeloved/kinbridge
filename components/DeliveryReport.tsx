"use client";

import { useState } from "react";
import { demoStudents } from "@/lib/demo-data";

const DEMO_NOTICES = [
  { id: "n1", title: "Term 2 Fee Due", date: "2026-11-01", channel: "WhatsApp+Email", recipients: 420 },
  { id: "n2", title: "Sports Day Reminder", date: "2026-11-10", channel: "Email", recipients: 318 },
  { id: "n3", title: "PTM Schedule", date: "2026-11-15", channel: "WhatsApp+Email", recipients: 420 },
];

type DeliveryStatus = {
  studentId: string;
  name: string;
  whatsapp: "delivered" | "failed" | "pending";
  email: "delivered" | "failed" | "pending";
};

function generateStatuses(noticeId: string): DeliveryStatus[] {
  return demoStudents.slice(0, 8).map((s, i) => ({
    studentId: s.id,
    name: `${s.firstName} ${s.lastName}`,
    whatsapp: i === 2 ? "failed" : i === 5 ? "pending" : "delivered",
    email: i === 4 ? "failed" : "delivered",
  }));
}

type DeliveryReportProps = {
  noticeId?: string;
  onClose: () => void;
};

export function DeliveryReport({ noticeId, onClose }: DeliveryReportProps) {
  const notice = DEMO_NOTICES.find((n) => n.id === noticeId) ?? DEMO_NOTICES[0]!;
  const statuses = generateStatuses(notice.id);
  const [retried, setRetried] = useState<string[]>([]);

  const delivered = statuses.filter((s) => s.whatsapp === "delivered" || s.email === "delivered").length;
  const failed = statuses.filter((s) => s.whatsapp === "failed" || s.email === "failed").length;

  const statusDot = (val: DeliveryStatus["whatsapp"]) => {
    const cls =
      val === "delivered"
        ? "bg-sage"
        : val === "failed"
        ? "bg-ember"
        : "bg-marigold";
    return <span className={`inline-block w-2 h-2 rounded-full ${cls}`} />;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-mist dark:bg-ink h-full overflow-y-auto shadow-glass border-l border-ink/10 dark:border-mist/10 flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-ink/10 dark:border-mist/10">
          <div className="min-w-0">
            <h2 className="font-display font-semibold text-lg">Delivery Report</h2>
            <p className="text-xs text-ink/50 dark:text-mist/50 mt-0.5 truncate">{notice.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors shrink-0"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 px-4 sm:px-6 py-4 border-b border-ink/10 dark:border-mist/10">
          {[
            { label: "Sent", value: notice.recipients, color: "text-bridgewater" },
            { label: "Delivered", value: delivered, color: "text-sage" },
            { label: "Failed", value: failed, color: "text-ember" },
          ].map((card) => (
            <div key={card.label} className="glass-panel p-2.5 sm:p-3 rounded-lg text-center">
              <p className={`text-xl sm:text-2xl font-semibold font-display ${card.color}`}>{card.value}</p>
              <p className="text-xs text-ink/50 dark:text-mist/50 mt-0.5">{card.label}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="flex-1 px-4 sm:px-6 py-4">
          <p className="text-xs font-medium text-ink/40 dark:text-mist/40 uppercase tracking-wide mb-3">
            Per-student status
          </p>
          <div className="space-y-2">
            {statuses.map((s) => (
              <div
                key={s.studentId}
                className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-ink/5 dark:bg-mist/5 border border-ink/5 dark:border-mist/10"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{s.name}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-ink/50 dark:text-mist/50">
                      {statusDot(s.whatsapp)} WhatsApp
                    </span>
                    <span className="flex items-center gap-1 text-xs text-ink/50 dark:text-mist/50">
                      {statusDot(s.email)} Email
                    </span>
                  </div>
                </div>
                {(s.whatsapp === "failed" || s.email === "failed") && !retried.includes(s.studentId) && (
                  <button
                    onClick={() => setRetried((r) => [...r, s.studentId])}
                    className="text-xs text-bridgewater border border-bridgewater/30 rounded px-2 py-1 hover:bg-bridgewater/5 transition-colors"
                  >
                    Retry
                  </button>
                )}
                {retried.includes(s.studentId) && (
                  <span className="text-xs text-sage">Queued</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export { DEMO_NOTICES };
