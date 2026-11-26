"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoStudents } from "@/lib/demo-data";

export default function CbtAccommodationsPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    studentId: "",
    extraTimePercent: 0,
    reason: "",
    validUntil: "",
  });

  // Demo accommodations - in production, this would come from Supabase
  const [accommodations] = useState([
    {
      id: "acc1",
      studentId: "s1",
      studentName: "Aisha Rahman",
      extraTimePercent: 25,
      reason: "Documented learning disability",
      approvedBy: "Admin",
      approvedAt: "2026-10-15",
      validUntil: "2027-06-30",
    },
  ]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: Save to Supabase
    console.log("Adding accommodation:", formData);
    alert("Accommodation added!");
    setShowForm(false);
    setFormData({
      studentId: "",
      extraTimePercent: 0,
      reason: "",
      validUntil: "",
    });
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-semibold text-2xl mb-1">Test accommodations</h1>
          <p className="text-sm text-ink/60 dark:text-mist/60">
            Manage extra time and other accommodations for students
          </p>
        </div>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "+ Add accommodation"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-panel p-6 mb-6 space-y-4">
          <h2 className="font-display font-medium text-lg">Add accommodation</h2>

          <div>
            <label className="block text-sm font-medium mb-2">Student</label>
            <select
              value={formData.studentId}
              onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              required
            >
              <option value="">Select a student</option>
              {demoStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.firstName} {s.lastName} ({s.className}-{s.section})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Extra time</label>
            <select
              value={formData.extraTimePercent}
              onChange={(e) => setFormData({ ...formData, extraTimePercent: parseInt(e.target.value) })}
              className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              required
            >
              <option value={0}>No extra time</option>
              <option value={25}>25% extra time</option>
              <option value={50}>50% extra time</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Reason</label>
            <textarea
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              placeholder="Document the reason for this accommodation..."
              rows={2}
              className="w-full px-3 py-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Valid until (optional)</label>
            <input
              type="date"
              value={formData.validUntil}
              onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
            />
          </div>

          <Button type="submit">Add accommodation</Button>
        </form>
      )}

      <div className="glass-panel divide-y divide-ink/10 dark:border-mist/10">
        {accommodations.map((acc) => (
          <div key={acc.id} className="p-5">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <p className="font-medium text-sm">{acc.studentName}</p>
                <p className="text-xs text-ink/60 dark:text-mist/60">{acc.reason}</p>
              </div>
              <span className={`text-sm font-medium ${
                acc.extraTimePercent === 25 ? "text-marigold" :
                acc.extraTimePercent === 50 ? "text-ember" : "text-ink"
              }`}>
                {acc.extraTimePercent === 0 ? "No extra time" : `+${acc.extraTimePercent}% time`}
              </span>
            </div>
            <div className="flex gap-4 text-xs text-ink/50 dark:text-mist/50">
              <span>Approved by {acc.approvedBy} on {acc.approvedAt}</span>
              {acc.validUntil && <span>· Valid until {acc.validUntil}</span>}
            </div>
          </div>
        ))}
        {accommodations.length === 0 && (
          <p className="p-6 text-sm text-ink/50 dark:text-mist/50 text-center">No accommodations configured.</p>
        )}
      </div>
    </div>
  );
}
