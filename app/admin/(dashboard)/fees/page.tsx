"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoFeeStructures } from "@/lib/demo-data";

export default function FeesAdminPage() {
  const [structures, setStructures] = useState(demoFeeStructures);
  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl">Fees</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">
        Manage fee structures
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <h2 className="font-display font-medium text-lg mb-3">Fee structures</h2>
          <div className="glass-panel rounded-lg p-4 divide-y divide-ink/10 dark:divide-mist/10">
            {structures.map((f) => (
              <div
                key={f.id}
                className="flex items-center justify-between px-3 py-2 text-sm"
              >
                <div>
                  <p className="font-medium">{f.name}</p>
                  <p className="text-xs text-ink/60 dark:text-mist/60">
                    {f.className} · due {f.dueDate}
                  </p>
                </div>
                <span className="font-display font-medium">₹{f.amount.toLocaleString(
                  "en-IN"
                )}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display font-medium text-lg mb-3">Pending</h2>
          <div className="glass-panel rounded-lg p-4 divide-y divide-ink/10 dark:divide-mist/10">
            <p className="text-sm text-ink/50 dark:text-mist/50">
              Nothing pending — fully collected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}