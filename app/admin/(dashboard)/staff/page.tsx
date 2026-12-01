"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { demoStaff } from "@/lib/demo-data";

export default function StaffPage() {
  const [query, setQuery] = useState("");

  const filtered = demoStaff.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl">Staff</h1>

      <div className="glass-panel rounded-lg p-4 mb-6 divide-y divide-ink/10 dark:divide-mist/10">
        <div className="flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or employee ID"
            className="flex-1 h-12 px-4 rounded-lg border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
          />
          <Button>Add staff</Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3">Name</th>
              <th className="font-medium p-3">Employee ID</th>
              <th className="font-medium p-3">Department</th>
              <th className="font-medium p-3">Phone</th>
              <th className="font-medium p-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr
                key={s.id}
                className="border-b border-ink/10 dark:border-mist/10 last:border-0 transition-colors hover:bg-ink/5 dark:hover:bg-mist/10"
              >
                <td className="p-3">{s.name}</td>
                <td className="p-3 font-mono text-xs">{s.employeeId}</td>
                <td className="p-3">{s.department}</td>
                <td className="p-3">{s.phone}</td>
                <td className="p-3 text-right">
                  <Link
                    href={`/admin/staff/${s.id}`}
                    className="text-bridgewater dark:text-bridgewaterDark hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-ink/50 dark:text-mist/50">
                  No staff match that search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}