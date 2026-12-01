"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoInventory } from "@/lib/demo-data";

export default function InventoryPage() {
  const [items, setItems] = useState(demoInventory);
  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl">Inventory</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">
        Manage school inventory
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {items.map((i) => (
          <div
            key={i.id}
            className="glass-panel rounded-md p-4 border border-ink/10 dark:border-mist/10 hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors"
          >
            <div>
              <p className="font-medium text-sm">{i.name}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{i.category}</p>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <button
                className="h-8 w-8 rounded-md bg-ink/5 dark:bg-mist/10 hover:bg-ember/15 hover:text-ember transition-colors"
              >
                −
              </button>
              <span className="text-sm font-medium w-8 text-center">{i.quantity}</span>
              <button
                className="h-8 w-8 rounded-md bg-ink/5 dark:bg-mist/10 hover:bg-sage/15 hover:text-sage transition-colors"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}