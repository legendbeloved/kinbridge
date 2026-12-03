import Link from "next/link";
import { Button } from "@/components/Button";
import { demoTeachers } from "@/lib/demo-data";

export default function TeachersPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="font-display font-semibold text-2xl">Teachers</h1>
        <Link href="/admin/teachers/new">
          <Button>Add teacher</Button>
        </Link>
      </div>

      <div className="glass-panel overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3.5">Name</th>
              <th className="font-medium p-3.5">Employee ID</th>
              <th className="font-medium p-3.5">Subject</th>
              <th className="font-medium p-3.5">Qualification</th>
              <th className="font-medium p-3.5">Joined</th>
            </tr>
          </thead>
          <tbody>
            {demoTeachers.map((t) => (
              <tr key={t.id} className="border-b border-ink/10 dark:border-mist/10 last:border-0">
                <td className="p-3.5 font-medium">{t.name}</td>
                <td className="p-3.5 font-mono text-xs">{t.employeeId}</td>
                <td className="p-3.5">{t.subject}</td>
                <td className="p-3.5 text-ink/70 dark:text-mist/70">{t.qualification}</td>
                <td className="p-3.5 text-ink/60 dark:text-mist/60">
                  {new Date(t.joiningDate).toLocaleDateString("en-IN", { year: "numeric", month: "short" })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
