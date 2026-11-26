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
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Students</h1>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/alumni" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline self-center">
            View alumni
          </Link>
          <Link href="/admin/students/import" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline self-center">
            Import CSV
          </Link>
          <Link href="/admin/students/new">
            <Button>Add student</Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or admission number"
          className="flex-1 h-10 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          <option value="all">All classes</option>
          {demoClasses.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3.5">Name</th>
              <th className="font-medium p-3.5">Admission #</th>
              <th className="font-medium p-3.5">Class</th>
              <th className="font-medium p-3.5">Parent</th>
              <th className="font-medium p-3.5"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-b border-ink/10 dark:border-mist/10 last:border-0">
                <td className="p-3.5">{s.firstName} {s.lastName}</td>
                <td className="p-3.5 font-mono text-xs">{s.admissionNumber}</td>
                <td className="p-3.5">{s.className}-{s.section}</td>
                <td className="p-3.5 text-ink/70 dark:text-mist/70">{s.parentName}</td>
                <td className="p-3.5 text-right">
                  <Link href={`/admin/students/${s.id}`} className="text-bridgewater dark:text-bridgewaterDark hover:underline">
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
