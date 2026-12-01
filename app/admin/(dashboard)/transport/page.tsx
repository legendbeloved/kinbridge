"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoTransportRoutes } from "@/lib/demo-data";

export default function TransportPage() {
  const [routes, setRoutes] = useState(demoTransportRoutes);
  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl">Transport</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">
        Manage transport routes
      </p>
      <div className="glass-panel rounded-lg p-4 mb-6 divide-y divide-ink/10 dark:divide-mist/10">
        <div className="flex gap-3">
          <input
            placeholder="Route name"
            className="flex-1 h-12 px-4 rounded-lg border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
          />
          <Button>Add route</Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3">Route</th>
              <th className="font-medium p-3">Vehicle</th>
              <th className="font-medium p-3">Driver</th>
              <th className="font-medium p-3">Seats</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr
                key={r.id}
                className="border-b border-ink/10 dark:border-mist/10 last:border-0 transition-colors hover:bg-ink/5 dark:hover:bg-mist/10"
              >
                <td className="p-3">{r.routeName}</td>
                <td className="p-3">{r.vehicleNumber}</td>
                <td className="p-3">{r.driverName}</td>
                <td className="p-3">{r.capacity} seats</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}