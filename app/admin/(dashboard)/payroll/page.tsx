"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoPayroll } from "@/lib/demo-data";

export default function PayrollPage() {
  const [records, setRecords] = useState(demoPayroll);

  function markPaid(id: string) {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, status: "paid" } : r)));
  }

  const totalPending = records.filter((r) => r.status === "pending").reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Payroll</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        {totalPending > 0 ? `₹${totalPending.toLocaleString("en-IN")} pending this cycle.` : "Everyone's paid for this cycle."}
      </p>

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
        {records.map((r) => (
          <div key={r.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium text-sm">{r.staffName}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{r.month}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-medium text-sm">₹{r.amount.toLocaleString("en-IN")}</span>
              {r.status === "paid" ? (
                <span className="text-xs px-2 py-0.5 rounded-full bg-sage/20 text-sage dark:text-sageDark">Paid</span>
              ) : (
                <Button size="sm" onClick={() => markPaid(r.id)}>Mark paid</Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
