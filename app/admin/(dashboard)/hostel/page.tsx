"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoHostelRooms } from "@/lib/demo-data";

export default function HostelPage() {
  const [rooms, setRooms] = useState(demoHostelRooms);
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const roomNumber = String(form.get("roomNumber") || "").trim();
    if (!roomNumber) return;
    setRooms((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        roomNumber,
        capacity: Number(form.get("capacity")) || 4,
        occupied: 0,
        wardenName: String(form.get("wardenName") || "").trim(),
      },
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Hostel</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Add room"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-end">
          <input name="roomNumber" placeholder="Room number" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="capacity" type="number" placeholder="Capacity" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="wardenName" placeholder="Warden" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <Button type="submit" size="sm" className="col-span-3">Save</Button>
        </form>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {rooms.map((r) => (
          <div key={r.id} className="glass-panel p-4">
            <div className="flex items-center justify-between mb-1.5">
              <p className="font-display font-medium">{r.roomNumber}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full ${r.occupied >= r.capacity ? "bg-ember/20 text-ember" : "bg-sage/20 text-sage dark:text-sageDark"}`}>
                {r.occupied}/{r.capacity}
              </span>
            </div>
            <p className="text-xs text-ink/60 dark:text-mist/60">Warden: {r.wardenName}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
