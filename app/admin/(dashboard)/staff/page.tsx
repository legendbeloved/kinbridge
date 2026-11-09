"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoStaff } from "@/lib/demo-data";

export default function StaffPage() {
  const [staff, setStaff] = useState(demoStaff);
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    if (!name) return;
    setStaff((prev) => [
      {
        id: crypto.randomUUID(),
        employeeId: `STF-${200 + prev.length + 1}`,
        name,
        department: String(form.get("department") || "Front Office"),
        roleTitle: String(form.get("roleTitle") || "").trim() || "Staff",
        phone: String(form.get("phone") || "").trim(),
      },
      ...prev,
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Staff</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Add staff"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="name" placeholder="Full name" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <input name="roleTitle" placeholder="Role, e.g. Accountant" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select name="department" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {["Accounts", "Library", "Transport", "Front Office", "Maintenance"].map((d) => <option key={d}>{d}</option>)}
            </select>
            <input name="phone" placeholder="Phone" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <Button type="submit" size="sm">Save</Button>
        </form>
      )}

      <div className="glass-panel overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3.5">Name</th>
              <th className="font-medium p-3.5">Employee ID</th>
              <th className="font-medium p-3.5">Department</th>
              <th className="font-medium p-3.5">Role</th>
              <th className="font-medium p-3.5">Phone</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.id} className="border-b border-ink/10 dark:border-mist/10 last:border-0">
                <td className="p-3.5 font-medium">{s.name}</td>
                <td className="p-3.5 font-mono text-xs">{s.employeeId}</td>
                <td className="p-3.5">{s.department}</td>
                <td className="p-3.5">{s.roleTitle}</td>
                <td className="p-3.5 text-ink/60 dark:text-mist/60">{s.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
