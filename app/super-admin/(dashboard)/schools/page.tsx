"use client";

import { useState } from "react";
import Link from "next/link";
import { demoSchools } from "@/lib/demo-data";

const statusStyles: Record<string, string> = {
  approved: "bg-sage/20 text-sage dark:text-sageDark",
  pending: "bg-marigold/20 text-marigold",
  suspended: "bg-ember/20 text-ember dark:text-emberDark",
};

export default function SuperAdminSchoolsPage() {
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "suspended">("all");
  const schools = demoSchools.filter((s) => filter === "all" || s.status === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="font-display font-semibold text-2xl">Schools</h1>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "pending", "approved", "suspended"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${
                filter === f ? "bg-marigold/20 text-marigold font-medium" : "text-ink/50 dark:text-mist/50 hover:bg-ink/5 dark:hover:bg-mist/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3.5">School</th>
              <th className="font-medium p-3.5">City</th>
              <th className="font-medium p-3.5">Board</th>
              <th className="font-medium p-3.5">Students</th>
              <th className="font-medium p-3.5">Status</th>
              <th className="font-medium p-3.5"></th>
            </tr>
          </thead>
          <tbody>
            {schools.map((s) => (
              <tr key={s.id} className="border-b border-ink/10 dark:border-mist/10 last:border-0">
                <td className="p-3.5 font-medium">{s.name}</td>
                <td className="p-3.5">{s.city}</td>
                <td className="p-3.5">{s.boardType}</td>
                <td className="p-3.5">{s.studentCount > 0 ? s.studentCount.toLocaleString("en-IN") : "—"}</td>
                <td className="p-3.5">
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${statusStyles[s.status]}`}>
                    {s.status}
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  <Link href={`/super-admin/schools/${s.id}`} className="text-bridgewater dark:text-bridgewaterDark hover:underline">
                    Manage
                  </Link>
                </td>
              </tr>
            ))}
            {schools.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-ink/50 dark:text-mist/50">No schools in this view.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
