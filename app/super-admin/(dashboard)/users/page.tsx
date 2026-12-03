"use client";

import { useState } from "react";
import { demoPlatformUsers, type PlatformUser } from "@/lib/demo-data";

const roleLabels: Record<PlatformUser["role"], string> = {
  super_admin: "Super Admin",
  school_admin: "School Admin",
  teacher: "Teacher",
  student: "Student",
  parent: "Parent",
};

export default function UsersPage() {
  const [users, setUsers] = useState<PlatformUser[]>(demoPlatformUsers);
  const [roleFilter, setRoleFilter] = useState<"all" | PlatformUser["role"]>("all");

  function toggleStatus(id: string) {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === "active" ? "suspended" : "active" } : u))
    );
  }

  const filtered = users.filter((u) => roleFilter === "all" || u.role === roleFilter);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="font-display font-semibold text-2xl">Users</h1>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          <option value="all">All roles</option>
          {Object.entries(roleLabels).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      <div className="glass-panel overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3.5">Name</th>
              <th className="font-medium p-3.5">Role</th>
              <th className="font-medium p-3.5">School</th>
              <th className="font-medium p-3.5">Status</th>
              <th className="font-medium p-3.5"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-ink/10 dark:border-mist/10 last:border-0">
                <td className="p-3.5">
                  <p className="font-medium">{u.name}</p>
                  <p className="text-xs text-ink/50 dark:text-mist/50">{u.email}</p>
                </td>
                <td className="p-3.5">{roleLabels[u.role]}</td>
                <td className="p-3.5">{u.schoolName}</td>
                <td className="p-3.5">
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${u.status === "active" ? "bg-sage/20 text-sage dark:text-sageDark" : "bg-ember/20 text-ember dark:text-emberDark"}`}>
                    {u.status}
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  {u.role !== "super_admin" && (
                    <button
                      onClick={() => toggleStatus(u.id)}
                      className="text-xs text-bridgewater dark:text-bridgewaterDark hover:underline"
                    >
                      {u.status === "active" ? "Suspend" : "Reactivate"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
