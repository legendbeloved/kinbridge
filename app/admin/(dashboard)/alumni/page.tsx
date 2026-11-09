import Link from "next/link";
import { Button } from "@/components/Button";
import { demoStudents, demoDocuments } from "@/lib/demo-data";

export default function AlumniPage() {
  const alumni = demoStudents.filter((s) => s.status === "alumni");

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Alumni</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">
        Every certificate stays QR-verifiable long after a student leaves — nothing extra needed,
        the same <code>/verify</code> flow just keeps working.
      </p>

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
        {alumni.map((s) => {
          const docs = demoDocuments.filter((d) => d.studentId === s.id);
          return (
            <div key={s.id} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium text-sm">{s.firstName} {s.lastName}</p>
                  <p className="text-xs text-ink/60 dark:text-mist/60">
                    {s.admissionNumber} · last enrolled {s.className}-{s.section}
                  </p>
                </div>
                <Link href={`/admin/documents?student=${s.id}`}>
                  <Button size="sm" variant="secondary">Generate document</Button>
                </Link>
              </div>
              {docs.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {docs.map((d) => (
                    <span key={d.id} className="text-[10px] px-2 py-0.5 rounded-full bg-bridgewater/15 text-bridgewater dark:text-bridgewaterDark capitalize">
                      {d.docType.replace(/_/g, " ")} · {d.issuedAt}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        {alumni.length === 0 && (
          <p className="p-6 text-center text-sm text-ink/50 dark:text-mist/50">No alumni on record yet.</p>
        )}
      </div>
    </div>
  );
}
