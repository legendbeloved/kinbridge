"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoClassDetail, demoTeachers } from "@/lib/demo-data";

export default function ClassesPage() {
  const [classes, setClasses] = useState(demoClassDetail);
  const [showForm, setShowForm] = useState(false);

  function handleAddSection(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const className = String(form.get("className") || "").trim();
    const sectionName = String(form.get("sectionName") || "").trim();
    const classTeacher = String(form.get("classTeacher") || "");
    if (!className || !sectionName) return;

    setClasses((prev) => {
      const existing = prev.find((c) => c.name === className);
      if (existing) {
        return prev.map((c) =>
          c.name === className ? { ...c, sections: [...c.sections, { name: sectionName, classTeacher }] } : c
        );
      }
      return [...prev, { name: className, sections: [{ name: sectionName, classTeacher }] }];
    });
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Classes &amp; sections</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Add section"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAddSection} className="glass-panel p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-end">
          <div>
            <label htmlFor="className" className="block text-xs font-medium mb-1.5">Class name</label>
            <input id="className" name="className" placeholder="e.g. Grade 9" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label htmlFor="sectionName" className="block text-xs font-medium mb-1.5">Section</label>
            <input id="sectionName" name="sectionName" placeholder="e.g. A" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label htmlFor="classTeacher" className="block text-xs font-medium mb-1.5">Class teacher</label>
            <select id="classTeacher" name="classTeacher" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {demoTeachers.map((t) => <option key={t.id}>{t.name}</option>)}
            </select>
          </div>
          <Button type="submit" size="sm" className="col-span-3">Save</Button>
        </form>
      )}

      <div className="space-y-4">
        {classes.map((c) => (
          <div key={c.name} className="glass-panel p-5">
            <h2 className="font-display font-medium text-lg mb-3">{c.name}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {c.sections.map((s) => (
                <div key={s.name} className="flex items-center justify-between bg-ink/5 dark:bg-mist/5 rounded-md px-4 py-2.5 text-sm">
                  <span className="font-medium">Section {s.name}</span>
                  <span className="text-ink/60 dark:text-mist/60 text-xs">{s.classTeacher}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
