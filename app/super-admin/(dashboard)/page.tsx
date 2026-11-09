import Link from "next/link";
import { demoSchools } from "@/lib/demo-data";

export default function SuperAdminHome() {
  const approved = demoSchools.filter((s) => s.status === "approved");
  const pending = demoSchools.filter((s) => s.status === "pending");
  const suspended = demoSchools.filter((s) => s.status === "suspended");
  const totalStudents = demoSchools.reduce((sum, s) => sum + s.studentCount, 0);

  const stats = [
    { label: "Schools on platform", value: demoSchools.length.toString() },
    { label: "Pending approval", value: pending.length.toString() },
    { label: "Active schools", value: approved.length.toString() },
    { label: "Students across all schools", value: totalStudents.toLocaleString("en-IN") },
  ];

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-1">Platform overview</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">Every school running on Kinbridge, in one place.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="glass-panel p-4">
            <p className="font-display font-semibold text-2xl">{s.value}</p>
            <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {pending.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-medium text-lg">Awaiting your approval</h2>
            <Link href="/super-admin/schools" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
              View all
            </Link>
          </div>
          <ul className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
            {pending.map((s) => (
              <li key={s.id} className="flex items-center justify-between p-3.5 text-sm">
                <div>
                  <p className="font-medium">{s.name}</p>
                  <p className="text-xs text-ink/60 dark:text-mist/60">{s.city} · {s.boardType} · requested {s.requestedAt}</p>
                </div>
                <Link href={`/super-admin/schools/${s.id}`} className="text-bridgewater dark:text-bridgewaterDark hover:underline text-sm">
                  Review
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {suspended.length > 0 && (
        <div>
          <h2 className="font-display font-medium text-lg mb-3">Suspended</h2>
          <ul className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
            {suspended.map((s) => (
              <li key={s.id} className="flex items-center justify-between p-3.5 text-sm">
                <span>{s.name} · {s.city}</span>
                <Link href={`/super-admin/schools/${s.id}`} className="text-bridgewater dark:text-bridgewaterDark hover:underline">
                  Review
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
