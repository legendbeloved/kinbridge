"use client";

import { useState } from "react";
import { demoStudents, demoFees } from "@/lib/demo-data";

const DEMO_DEFAULTERS = demoStudents
  .filter((s) => s.status === "active")
  .slice(0, 12)
  .map((s, i) => ({
    id: s.id,
    name: `${s.firstName} ${s.lastName}`,
    className: `${s.className}-${s.section}`,
    feeType: ["Tuition Fee", "Transport Fee", "Library Fee", "Sports Fee"][i % 4],
    amountDue: [4500, 1200, 800, 600, 3200, 5000, 2100, 900, 4800, 1500, 3600, 2800][i],
    daysOverdue: [5, 12, 34, 7, 45, 2, 28, 15, 62, 3, 19, 41][i],
  }))
  .sort((a, b) => (b.daysOverdue ?? 0) - (a.daysOverdue ?? 0));

export default function FeeDefaultersPage() {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [reminded, setReminded] = useState<Set<string>>(new Set());
  const [toastMsg, setToastMsg] = useState("");

  const classes = ["All", ...Array.from(new Set(DEMO_DEFAULTERS.map((d) => d.className)))];

  const filtered = DEMO_DEFAULTERS.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchClass = classFilter === "All" || d.className === classFilter;
    return matchSearch && matchClass;
  });

  const totalOwed = filtered.reduce((sum, d) => sum + (d.amountDue ?? 0), 0);

  function sendReminder(id: string, name: string) {
    setReminded((prev) => new Set([...prev, id]));
    setToastMsg(`Reminder sent to ${name.split(" ")[0]}'s family`);
    setTimeout(() => setToastMsg(""), 3000);
  }

  function downloadCSV() {
    const rows = [
      ["Name", "Class", "Fee Type", "Amount Due (₹)", "Days Overdue"],
      ...filtered.map((d) => [d.name, d.className, d.feeType, d.amountDue, d.daysOverdue]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fee-defaulters.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="page-title">Fee Defaulters</h1>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">Students with overdue fee payments</p>
        </div>
        <button onClick={downloadCSV} className="h-9 px-4 rounded-lg border border-ink/15 dark:border-mist/15 text-sm font-medium hover:bg-ink/5 dark:hover:bg-mist/8 transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export CSV
        </button>
      </div>

      {/* Summary */}
      <div className="glass-panel p-4 sm:p-5 border-l-[3px] border-ember">
        <p className="text-sm text-ink/60 dark:text-mist/60">Total outstanding</p>
        <p className="font-display font-bold text-2xl text-ember mt-1">
          ₹{totalOwed.toLocaleString("en-IN")}
          <span className="text-sm font-normal text-ink/50 dark:text-mist/50 ml-2">across {filtered.length} students</span>
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input w-full sm:max-w-xs"
        />
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="input w-full sm:max-w-[160px]"
        >
          {classes.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="glass-panel overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-ink/8 dark:border-mist/8">
              {["Student", "Class", "Fee Type", "Amount Due", "Days Overdue", "Action"].map((h) => (
                <th key={h} className="text-left px-4 py-3 section-label">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((d) => (
              <tr
                key={d.id}
                className={`border-b border-ink/5 dark:border-mist/5 hover:bg-ink/2 dark:hover:bg-mist/4 transition-colors ${(d.daysOverdue ?? 0) >= 30 ? "border-l-[3px] border-ember" : ""}`}
              >
                <td className="px-4 py-3 font-medium">{d.name}</td>
                <td className="px-4 py-3 text-ink/60 dark:text-mist/60">{d.className}</td>
                <td className="px-4 py-3 text-ink/60 dark:text-mist/60">{d.feeType}</td>
                <td className="px-4 py-3 font-mono font-semibold">₹{(d.amountDue ?? 0).toLocaleString("en-IN")}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${(d.daysOverdue ?? 0) >= 30 ? "bg-ember/15 text-ember" : (d.daysOverdue ?? 0) >= 14 ? "bg-marigold/15 text-marigold" : "bg-ink/8 dark:bg-mist/8 text-ink/60 dark:text-mist/60"}`}>
                    {(d.daysOverdue ?? 0)}d
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => sendReminder(d.id, d.name)}
                    disabled={reminded.has(d.id)}
                    className={`h-8 px-3 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-150 ${reminded.has(d.id) ? "bg-sage/15 text-sage cursor-default" : "bg-bridgewater/10 text-bridgewater dark:text-bridgewaterDark hover:bg-bridgewater/20"}`}
                  >
                    {reminded.has(d.id) ? "✓ Sent" : "Send reminder"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {toastMsg && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 left-4 sm:left-auto z-50 glass-panel px-4 py-3 text-sm bg-mist dark:bg-ink animate-slide-up flex items-center gap-3">
          <span className="text-sage">✓</span> {toastMsg}
        </div>
      )}
    </div>
  );
}
