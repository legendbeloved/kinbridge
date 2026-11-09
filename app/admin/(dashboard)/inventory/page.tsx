"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoInventory } from "@/lib/demo-data";

export default function InventoryPage() {
  const [items, setItems] = useState(demoInventory);
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    if (!name) return;
    setItems((prev) => [
      { id: crypto.randomUUID(), name, quantity: Number(form.get("quantity")) || 0, category: String(form.get("category") || "").trim() || "General" },
      ...prev,
    ]);
    setShowForm(false);
  }

  function adjust(id: string, delta: number) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i)));
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Inventory</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Add item"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-end">
          <input name="name" placeholder="Item name" className="col-span-2 h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="quantity" type="number" placeholder="Qty" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="category" placeholder="Category" className="col-span-3 h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <Button type="submit" size="sm" className="col-span-3">Save</Button>
        </form>
      )}

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
        {items.map((i) => (
          <div key={i.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium text-sm">{i.name}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{i.category}</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => adjust(i.id, -1)} className="h-7 w-7 rounded-md bg-ink/5 dark:bg-mist/10 hover:bg-ember/15 hover:text-ember">−</button>
              <span className="text-sm font-medium w-8 text-center">{i.quantity}</span>
              <button onClick={() => adjust(i.id, 1)} className="h-7 w-7 rounded-md bg-ink/5 dark:bg-mist/10 hover:bg-sage/15 hover:text-sage">+</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
