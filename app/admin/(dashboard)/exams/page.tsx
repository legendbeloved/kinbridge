"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { demoExams } from "@/lib/demo-data";

export default function ExamsPage() {
  const [exams, setExams] = useState(demoExams);
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    if (!name) return;
    setExams((prev) => [
      {
        id: crypto.randomUUID(),
        name,
        academicYear: String(form.get("academicYear") || "2026-27"),
        startDate: String(form.get("startDate") || ""),
        endDate: String(form.get("endDate") || ""),
      },
      ...prev,
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="font-display font-semibold text-2xl">Exams</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Create exam"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 space-y-3">
          <input name="name" placeholder="Exam name, e.g. Term 2 Mid-term" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="startDate" type="date" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <input name="endDate" type="date" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <Button type="submit" size="sm">Create</Button>
        </form>
      )}

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
        {exams.map((e) => (
          <div key={e.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-medium text-sm">{e.name}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{e.academicYear}</p>
            </div>
            <Link href={`/admin/exams/${e.id}`} className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
              Enter results
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
