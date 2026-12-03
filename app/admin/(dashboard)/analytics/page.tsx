"use client";

import { useState } from "react";
import { demoStudents, demoFees, demoHomework } from "@/lib/demo-data";

const DATE_RANGES = ["Last 7 days", "Last 30 days", "This term", "This year"] as const;

const CLASS_ATTENDANCE = [
  { name: "Grade 6-A", pct: 92 },
  { name: "Grade 7-A", pct: 88 },
  { name: "Grade 7-B", pct: 85 },
  { name: "Grade 8-A", pct: 91 },
  { name: "Grade 8-B", pct: 79 },
  { name: "Grade 9-A", pct: 94 },
];

const SUBJECT_PERF: { subject: string; classes: Record<string, number> }[] = [
  { subject: "Mathematics", classes: { "Gr 6": 82, "Gr 7": 78, "Gr 8": 88, "Gr 9": 91 } },
  { subject: "Science", classes: { "Gr 6": 90, "Gr 7": 85, "Gr 8": 73, "Gr 9": 88 } },
  { subject: "English", classes: { "Gr 6": 76, "Gr 7": 92, "Gr 8": 85, "Gr 9": 79 } },
  { subject: "Social Studies", classes: { "Gr 6": 88, "Gr 7": 71, "Gr 8": 94, "Gr 9": 86 } },
  { subject: "Hindi", classes: { "Gr 6": 95, "Gr 7": 89, "Gr 8": 82, "Gr 9": 77 } },
];

function scoreColor(score: number) {
  if (score >= 90) return "bg-sage/25 text-sage dark:text-sageDark";
  if (score >= 75) return "bg-marigold/20 text-marigold";
  return "bg-ember/20 text-ember dark:text-emberDark";
}

export default function AnalyticsPage() {
  const [range, setRange] = useState<(typeof DATE_RANGES)[number]>("Last 30 days");

  const activeStudents = demoStudents.filter((s) => s.status === "active").length;
  const pendingFees = Object.values(demoFees).filter((f) => f.status === "pending").length;
  const totalFees = Object.values(demoFees).length;
  const feeRate = Math.round(((totalFees - pendingFees) / totalFees) * 100);
  const openHw = demoHomework.filter((h) => h.submittedCount < h.totalCount).length;
  const attendedDays = 0; // demo placeholder

  const stats = [
    { label: "Active Students", value: activeStudents, unit: "enrolled", color: "text-bridgewater dark:text-bridgewaterDark" },
    { label: "Avg Attendance", value: 88, unit: "%", color: "text-sage dark:text-sageDark" },
    { label: "Fee Collection", value: feeRate, unit: "% collected", color: "text-marigold" },
    { label: "Open Homework", value: openHw, unit: "pending", color: "text-ember dark:text-emberDark" },
  ];

  const classKeys = ["Gr 6", "Gr 7", "Gr 8", "Gr 9"];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">School-wide performance at a glance</p>
        </div>
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-ink/5 dark:bg-mist/8">
          {DATE_RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 ${
                range === r
                  ? "bg-mist dark:bg-ink shadow-sm text-ink dark:text-mist"
                  : "text-ink/55 dark:text-mist/55 hover:text-ink dark:hover:text-mist"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-panel p-4 sm:p-5">
            <p className="section-label">{stat.label}</p>
            <p className={`font-display font-bold text-2xl sm:text-3xl mt-2 ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-ink/50 dark:text-mist/50 mt-1">{stat.unit}</p>
          </div>
        ))}
      </div>

      {/* Attendance by class */}
      <div className="glass-panel p-4 sm:p-6">
        <h2 className="font-display font-semibold text-base mb-5">Attendance by Class</h2>
        <div className="space-y-4">
          {CLASS_ATTENDANCE.map((cls) => (
            <div key={cls.name} className="flex items-center gap-3 sm:gap-4">
              <span className="text-xs sm:text-sm w-20 sm:w-24 shrink-0 text-ink/70 dark:text-mist/70">{cls.name}</span>
              <div className="flex-1 bg-ink/8 dark:bg-mist/8 rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full transition-all duration-500 ${cls.pct >= 90 ? "bg-sage" : cls.pct >= 85 ? "bg-bridgewater" : "bg-ember"}`}
                  style={{ width: `${cls.pct}%` }}
                />
              </div>
              <span className="text-xs sm:text-sm font-semibold w-10 text-right">{cls.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subject performance heatmap */}
      <div className="glass-panel p-4 sm:p-6 overflow-x-auto">
        <h2 className="font-display font-semibold text-base mb-5">Subject Performance Heatmap</h2>
        <table className="w-full text-sm min-w-[480px]">
          <thead>
            <tr>
              <th className="text-left pb-3 text-ink/50 dark:text-mist/50 font-medium pr-4">Subject</th>
              {classKeys.map((k) => (
                <th key={k} className="text-center pb-3 text-ink/50 dark:text-mist/50 font-medium px-2">{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SUBJECT_PERF.map((row) => (
              <tr key={row.subject} className="border-t border-ink/6 dark:border-mist/6">
                <td className="py-3 pr-4 font-medium">{row.subject}</td>
                {classKeys.map((k) => (
                  <td key={k} className="py-3 px-2 text-center">
                    <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold ${scoreColor(row.classes[k] ?? 0)}`}>
                      {row.classes[k]}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-wrap gap-3 sm:gap-4 mt-4 text-xs text-ink/50 dark:text-mist/50">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-sage/40 inline-block" /> 90+ Excellent</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-marigold/40 inline-block" /> 75–89 Good</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-ember/40 inline-block" /> Below 75</span>
        </div>
      </div>
    </div>
  );
}
