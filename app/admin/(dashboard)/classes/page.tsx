"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { demoClasses } from "@/lib/demo-data";

export default function ClassesPage() {
  const [query, setQuery] = useState("");

  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl">Classes</h1>

      <div className="glass-panel rounded-lg p-4 mb-6 divide-y divide-ink/10 dark:divide-mist/10">
        <div className="flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by class name"
            className="flex-1 h-12 px-4 rounded-lg border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
          />
          <Button>Add class</Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3">Class</th>
              <th className="font-medium p-3">Students</th>
              <th className="font-medium p-3"></th>
            </tr>
          </thead>
          <tbody>
            {demoClasses.map((c) => (
              <tr
                className="border-b border-ink/10 dark:border-mist/10 last:border-0 transition-colors hover:bg-ink/5 dark:hover:bg-mist/10"
              >
                <td className="p-3 font-medium">{c.name}</td>
                <td className="p-3">
                  <span className="text-ember font-medium">
                    {Math.floor(Math.random() * 50) + 20} students
                  </span>
                </td>
                <td className="p-3 text-right">
                  <Link
                    href={`/admin/classes`}
                    className="text-bridgewater dark:text-bridgewaterDark hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {demoClasses.length === 0 && (
              <tr>
                <td colSpan={3} className="p-8 text-center text-ink/50 dark:text-mist/50">
                  No classes match that search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}