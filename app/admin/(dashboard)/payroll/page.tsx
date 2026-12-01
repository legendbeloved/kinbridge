"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoPayroll } from "@/lib/demo-data";

export default function PayrollPage() {
  const [records, setRecords] = useState(demoPayroll);
  const totalPending = records.filter((r) => r.status === "pending").reduce(
    (sum, r) => sum + r.amount,
    0
  );
  const totalPaid = records.filter((r) => r.status === "paid").reduce(
    (sum, r) => sum + r.amount,
    0
  );

  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Payroll</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        {totalPending > 0 ? `${totalPending.toLocaleString("en-IN")} pending.` : "Everyone paid."}
      </p>
      <div className="glass-panel rounded-lg p-6 divide-y divide-ink/10 dark:divide-mist/10">
        {records.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between p-4 rounded-md transition-colors hover:bg-ink/5 dark:hover:bg-mist/10"
          >
            <div>
              <p className="font-medium text-sm">{r.staffName}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{r.month}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-medium">₹{r.amount.toLocaleString("en-IN")}</span>
              <span className={r.status === "paid" ? "bg-sage/20 text-sage text-xs px-2 py-1 rounded" : "bg-ember/20 text-ember text-xs px-2 py-1 rounded"}>
                {r.status === "paid" ? "Paid" : "Pending"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}