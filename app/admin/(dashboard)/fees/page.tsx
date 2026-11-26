"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoFeeStructures, demoStudents, demoFees } from "@/lib/demo-data";
import { FeeReminderConfig } from "@/components/FeeReminderConfig";

export default function FeesAdminPage() {
  const [structures, setStructures] = useState(demoFeeStructures);
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const amount = Number(form.get("amount"));
    if (!name || !amount) return;
    const totalInstallments = Number(form.get("totalInstallments")) || 1;
    setStructures((prev) => [
      { id: crypto.randomUUID(), name, className: String(form.get("className") || "Grade 6"), amount, dueDate: String(form.get("dueDate") || ""), academicYear: "2026-27", totalInstallments },
      ...prev,
    ]);
    setShowForm(false);
  }

  const pending = demoStudents.filter((s) => demoFees[s.id]?.status === "pending");

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Fees</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "New fee structure"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-8 space-y-3">
          <input name="name" placeholder="e.g. Term 3 Tuition Fee" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <select name="className" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {["Grade 6", "Grade 7", "Grade 8"].map((c) => <option key={c}>{c}</option>)}
            </select>
            <input name="amount" type="number" placeholder="Amount (₹)" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <input name="dueDate" type="date" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label htmlFor="totalInstallments" className="block text-xs text-ink/60 dark:text-mist/60 mb-1.5">Split into installments (leave at 1 to pay in full)</label>
            <select name="totalInstallments" id="totalInstallments" defaultValue="1" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <Button type="submit" size="sm">Save</Button>
        </form>
      )}

      <h2 className="font-display font-medium text-lg mb-3">Fee structures</h2>
      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10 mb-8">
        {structures.map((f) => (
          <div key={f.id} className="flex items-center justify-between p-4 text-sm">
            <div>
              <p className="font-medium">{f.name}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">
                {f.className} · due {f.dueDate}
                {f.totalInstallments && f.totalInstallments > 1 && ` · split into ${f.totalInstallments} installments`}
              </p>
            </div>
            <span className="font-display font-medium">₹{f.amount.toLocaleString("en-IN")}</span>
          </div>
        ))}
      </div>

      <h2 className="font-display font-medium text-lg mb-3">Pending payments ({pending.length})</h2>
      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
        {pending.map((s) => (
          <div key={s.id} className="flex items-center justify-between p-4 text-sm">
            <span>{s.firstName} {s.lastName} · {s.className}-{s.section}</span>
            <span className="text-ember font-medium">₹{(demoFees[s.id]?.amount ?? 0).toLocaleString("en-IN")}</span>
          </div>
        ))}
        {pending.length === 0 && (
          <p className="p-6 text-center text-sm text-ink/50 dark:text-mist/50">Nothing pending — fully collected.</p>
        )}
      </div>

      <div className="mt-10">
        <FeeReminderConfig />
      </div>
    </div>
  );
}
