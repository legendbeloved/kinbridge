"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoTransportRoutes } from "@/lib/demo-data";

export default function TransportPage() {
  const [routes, setRoutes] = useState(demoTransportRoutes);
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const routeName = String(form.get("routeName") || "").trim();
    if (!routeName) return;
    setRoutes((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        routeName,
        vehicleNumber: String(form.get("vehicleNumber") || "").trim(),
        driverName: String(form.get("driverName") || "").trim(),
        capacity: Number(form.get("capacity")) || 40,
        ridersCount: 0,
      },
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Transport</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Add route"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 space-y-3">
          <input name="routeName" placeholder="Route name, e.g. Route 3 — Koramangala" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <input name="vehicleNumber" placeholder="Vehicle number" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <input name="driverName" placeholder="Driver name" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <input name="capacity" type="number" placeholder="Capacity" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <Button type="submit" size="sm">Save</Button>
        </form>
      )}

      <div className="space-y-3">
        {routes.map((r) => (
          <div key={r.id} className="glass-panel p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-sm">{r.routeName}</p>
              <span className="text-xs font-mono text-ink/50 dark:text-mist/50">{r.vehicleNumber}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-ink/60 dark:text-mist/60">
              <span>Driver: {r.driverName}</span>
              <span>{r.ridersCount} / {r.capacity} seats</span>
            </div>
            <div className="h-1.5 rounded-full bg-ink/5 dark:bg-mist/10 overflow-hidden mt-2">
              <div className="h-full bg-bridgewater rounded-full" style={{ width: `${(r.ridersCount / r.capacity) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
