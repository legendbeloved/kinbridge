"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { demoStudents, demoClasses } from "@/lib/demo-data";

export default function StudentsPage() {
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState("all");

  const filtered = useMemo(() => {
    return demoStudents.filter((s) => {
      if (s.status !== "active") return false;
      const matchesClass = classFilter === "all" || s.className === classFilter;
      const fullName = `${s.firstName} ${s.lastName}`.toLowerCase();
      const matchesQuery =
        !query ||
        fullName.includes(query.toLowerCase()) ||
        s.admissionNumber.toLowerCase().includes(query.toLowerCase());
      return matchesClass && matchesQuery;
    });
  }, [query, classFilter]);

  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl">Students</h1>

      <div className="glass-panel rounded-lg p-4 mb-6 divide-y divide-ink/10 dark:divide-mist/10">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or admission number"
            className="flex-1 h-12 px-4 rounded-lg border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
          />
          <Link href="/admin/alumni" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
            View alumni
          </Link>
          <Link href="/admin/students/import" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
            Import CSV
          </Link>
          <Link href="/admin/students/new">
            <Button>Add student</Button>
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3">Name</th>
              <th className="font-medium p-3">Admission #</th>
              <th className="font-medium p-3">Class</th>
              <th className="font-medium p-3">Parent</th>
              <th className="font-medium p-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr
                key={s.id}
                className="border-b border-ink/10 dark:border-mist/10 last:border-0 transition-colors hover:bg-ink/5 dark:hover:bg-mist/10"
              >
                <td className="p-3">{s.firstName} {s.lastName}</td>
                <td className="p-3 font-mono text-xs">{s.admissionNumber}</td>
                <td className="p-3">{s.className}-{s.section}</td>
                <td className="p-3 text-ink/70 dark:text-mist/70">{s.parentName}</td>
                <td className="p-3 text-right">
                  <Link
                    href={`/admin/students/${s.id}`}
                    className="text-bridgewater dark:text-bridgewaterDark hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-ink/50 dark:text-mist/50">
                  No students match that search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}