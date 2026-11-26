"use client";

import { useState } from "react";

type LogEntry = {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  target: string;
  ip: string;
  sensitive?: boolean;
  diff?: { before: string; after: string };
};

const DEMO_LOG: LogEntry[] = [
  { id: "1", timestamp: "2026-11-24 09:14:32", actor: "Kavitha Sharma", role: "Admin", action: "Marked attendance", target: "Grade 8-A · 28 students", ip: "192.168.1.14" },
  { id: "2", timestamp: "2026-11-24 09:52:11", actor: "Rohan Mehta", role: "Teacher", action: "Entered exam marks", target: "Grade 7-A · Mathematics", ip: "192.168.1.22" },
  { id: "3", timestamp: "2026-11-24 10:08:45", actor: "Kavitha Sharma", role: "Admin", action: "Generated document", target: "Transfer Certificate · Aisha Rahman", ip: "192.168.1.14", sensitive: true },
  { id: "4", timestamp: "2026-11-24 10:33:19", actor: "Kavitha Sharma", role: "Admin", action: "Updated fee record", target: "KB2026-014 · Term 2 fee", ip: "192.168.1.14", sensitive: true, diff: { before: "Status: Pending", after: "Status: Paid" } },
  { id: "5", timestamp: "2026-11-24 11:02:07", actor: "Kavitha Sharma", role: "Admin", action: "Posted notice", target: "\"School reopens Monday\" · Public board", ip: "192.168.1.14" },
  { id: "6", timestamp: "2026-11-24 11:15:30", actor: "owner@kinbridge.example", role: "Super Admin", action: "Approved school", target: "Delhi Model School", ip: "10.0.0.1", sensitive: true },
  { id: "7", timestamp: "2026-11-24 11:44:58", actor: "Kavitha Sharma", role: "Admin", action: "Added student", target: "Riya Patel · Grade 6-A", ip: "192.168.1.14" },
  { id: "8", timestamp: "2026-11-24 12:21:14", actor: "Fatima Noor", role: "Teacher", action: "Assigned homework", target: "Grade 8-A · Science Chapter 4", ip: "192.168.1.31" },
  { id: "9", timestamp: "2026-11-24 13:05:03", actor: "Kavitha Sharma", role: "Admin", action: "Sent emergency broadcast", target: "All parents · \"School closed tomorrow\"", ip: "192.168.1.14", sensitive: true },
  { id: "10", timestamp: "2026-11-24 13:29:47", actor: "Kavitha Sharma", role: "Admin", action: "Updated student record", target: "Aisha Rahman · contact info", ip: "192.168.1.14", sensitive: true, diff: { before: "Phone: +91 98765 43210", after: "Phone: +91 98765 43211" } },
  { id: "11", timestamp: "2026-11-24 14:08:22", actor: "Rohan Mehta", role: "Teacher", action: "Logged PTM slot", target: "Dec 10 · 10:00–10:15", ip: "192.168.1.22" },
  { id: "12", timestamp: "2026-11-24 14:35:50", actor: "owner@kinbridge.example", role: "Super Admin", action: "Suspended user", target: "Staff account · Rajan Kumar", ip: "10.0.0.1", sensitive: true },
  { id: "13", timestamp: "2026-11-24 15:02:18", actor: "Kavitha Sharma", role: "Admin", action: "Generated document", target: "ID Card · Zainab Rahman", ip: "192.168.1.14" },
  { id: "14", timestamp: "2026-11-24 15:30:41", actor: "Arjun Nair", role: "Teacher", action: "Posted study material", target: "Grade 9-A · Physics Notes", ip: "192.168.1.45" },
  { id: "15", timestamp: "2026-11-24 16:00:09", actor: "Kavitha Sharma", role: "Admin", action: "Processed fee payment", target: "KB2026-012 · ₹4,500", ip: "192.168.1.14", sensitive: true, diff: { before: "Payment: Pending", after: "Payment: Confirmed" } },
  { id: "16", timestamp: "2026-11-24 16:11:33", actor: "Suresh Kumar", role: "Teacher", action: "Scheduled online class", target: "Grade 7-B · History · Dec 12 09:00", ip: "192.168.1.56" },
  { id: "17", timestamp: "2026-11-24 16:44:02", actor: "Kavitha Sharma", role: "Admin", action: "Promoted students", target: "Grade 8 → Grade 9 · 24 students", ip: "192.168.1.14", sensitive: true },
  { id: "18", timestamp: "2026-11-24 17:02:19", actor: "owner@kinbridge.example", role: "Super Admin", action: "Updated school status", target: "Pune International School → Active", ip: "10.0.0.1" },
  { id: "19", timestamp: "2026-11-24 17:21:55", actor: "Kavitha Sharma", role: "Admin", action: "Deleted homework", target: "Grade 7-A · Math assignment (duplicate)", ip: "192.168.1.14", sensitive: true },
  { id: "20", timestamp: "2026-11-24 17:40:30", actor: "Kavitha Sharma", role: "Admin", action: "Changed fee structure", target: "Transport Fee 2026-27 · ₹1,200/term", ip: "192.168.1.14", sensitive: true, diff: { before: "Amount: ₹1,000", after: "Amount: ₹1,200" } },
];

const ACTION_TYPES = ["All actions", "attendance", "fee", "document", "notice", "broadcast", "student", "user"] as const;

export default function AuditLogPage() {
  const [actionFilter, setActionFilter] = useState("All actions");
  const [dateSearch, setDateSearch] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const filtered = DEMO_LOG.filter((entry) => {
    const matchAction = actionFilter === "All actions" || entry.action.toLowerCase().includes(actionFilter);
    const matchDate = !dateSearch || entry.timestamp.includes(dateSearch);
    return matchAction && matchDate;
  });

  function toggleExpand(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Audit Log</h1>
        <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">Immutable record of all sensitive actions. Read-only.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select value={actionFilter} onChange={(e) => setActionFilter(e.target.value)} className="input max-w-[200px]">
          {ACTION_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
        <input type="text" placeholder="Filter by date (e.g. 2026-11-24)…" value={dateSearch} onChange={(e) => setDateSearch(e.target.value)} className="input max-w-xs" />
        <span className="text-sm text-ink/50 dark:text-mist/50 self-center">{filtered.length} entries</span>
      </div>

      {/* Table */}
      <div className="glass-panel overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-ink/8 dark:border-mist/8">
              {["Timestamp", "Actor", "Action", "Target", "IP"].map((h) => (
                <th key={h} className="text-left px-4 py-3 section-label">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => (
              <>
                <tr
                  key={entry.id}
                  onClick={() => entry.diff && toggleExpand(entry.id)}
                  className={`border-b border-ink/5 dark:border-mist/5 transition-colors ${entry.diff ? "cursor-pointer hover:bg-ink/2 dark:hover:bg-mist/3" : ""} ${entry.sensitive ? "border-l-[3px] border-marigold" : ""}`}
                >
                  <td className="px-4 py-3 font-mono text-xs text-ink/60 dark:text-mist/60 whitespace-nowrap">{entry.timestamp}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{entry.actor}</div>
                    <div className="text-xs text-ink/50 dark:text-mist/50">{entry.role}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {entry.sensitive && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-ember/12 text-ember font-semibold uppercase tracking-wide">sensitive</span>
                      )}
                      {entry.action}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink/70 dark:text-mist/70 max-w-[200px] truncate">{entry.target}</td>
                  <td className="px-4 py-3 font-mono text-xs text-ink/40 dark:text-mist/40">{entry.ip}</td>
                </tr>
                {entry.diff && expanded.has(entry.id) && (
                  <tr key={`${entry.id}-diff`} className="bg-ink/2 dark:bg-mist/3">
                    <td colSpan={5} className="px-4 py-3">
                      <div className="flex gap-6 text-xs font-mono">
                        <div>
                          <span className="text-ember font-semibold block mb-1">Before</span>
                          <span className="text-ink/60 dark:text-mist/60">{entry.diff.before}</span>
                        </div>
                        <div>
                          <span className="text-sage font-semibold block mb-1">After</span>
                          <span className="text-ink/60 dark:text-mist/60">{entry.diff.after}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
