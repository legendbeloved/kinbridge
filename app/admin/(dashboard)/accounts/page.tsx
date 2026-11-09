"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoLedger } from "@/lib/demo-data";

export default function AccountsPage() {
  const [entries, setEntries] = useState(demoLedger);
  const [showForm, setShowForm] = useState(false);

  const income = entries.filter((e) => e.entryType === "income").reduce((sum, e) => sum + e.amount, 0);
  const expense = entries.filter((e) => e.entryType === "expense").reduce((sum, e) => sum + e.amount, 0);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const category = String(form.get("category") || "").trim();
    const amount = Number(form.get("amount"));
    if (!category || !amount) return;
    setEntries((prev) => [
      { id: crypto.randomUUID(), entryType: form.get("entryType") as "income" | "expense", category, amount, date: "Today" },
      ...prev,
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Accounts</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Add entry"}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="glass-panel p-4">
          <p className="font-display font-semibold text-xl text-sage dark:text-sageDark">₹{income.toLocaleString("en-IN")}</p>
          <p className="text-xs text-ink/60 dark:text-mist/60">Income</p>
        </div>
        <div className="glass-panel p-4">
          <p className="font-display font-semibold text-xl text-ember">₹{expense.toLocaleString("en-IN")}</p>
          <p className="text-xs text-ink/60 dark:text-mist/60">Expense</p>
        </div>
        <div className="glass-panel p-4">
          <p className="font-display font-semibold text-xl">₹{(income - expense).toLocaleString("en-IN")}</p>
          <p className="text-xs text-ink/60 dark:text-mist/60">Net</p>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-end">
          <select name="entryType" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <input name="category" placeholder="Category" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="amount" type="number" placeholder="Amount (₹)" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <Button type="submit" size="sm" className="col-span-3">Save</Button>
        </form>
      )}

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
        {entries.map((e) => (
          <div key={e.id} className="flex items-center justify-between p-4 text-sm">
            <div>
              <p className="font-medium">{e.category}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{e.date}</p>
            </div>
            <span className={e.entryType === "income" ? "text-sage dark:text-sageDark" : "text-ember"}>
              {e.entryType === "income" ? "+" : "−"}₹{e.amount.toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
