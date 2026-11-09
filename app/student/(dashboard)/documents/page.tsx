"use client";

import { useEffect, useState } from "react";
import { demoStudents, demoDocuments, type IssuedDocument } from "@/lib/demo-data";
import { GlassSeal } from "@/components/GlassSeal";
import { readIssuedDocuments } from "@/lib/issued-documents";
import { useToast } from "@/lib/toast-store";

const STUDENT_ID = "s1";

const docLabels: Record<string, string> = {
  id_card: "ID card",
  bonafide: "Bonafide certificate",
  transfer_certificate: "Transfer certificate",
  marksheet: "Marksheet",
  admit_card: "Admit card",
};

export default function StudentDocumentsPage() {
  const student = demoStudents.find((s) => s.id === STUDENT_ID)!;
  const [myDocs, setMyDocs] = useState<IssuedDocument[]>(demoDocuments.filter((d) => d.studentId === student.id));

  useEffect(() => {
    const issued = readIssuedDocuments()
      .filter((doc) => doc.studentId === student.id)
      .map((doc) => ({
        id: doc.id,
        studentId: doc.studentId,
        docType: doc.docType as IssuedDocument["docType"],
        issuedAt: doc.issuedAt,
        qrToken: doc.qrToken,
      }));
    const seeded = demoDocuments.filter((d) => d.studentId === student.id);
    const tokens = new Set(seeded.map((doc) => doc.qrToken));
    setMyDocs([...issued.filter((doc) => !tokens.has(doc.qrToken)), ...seeded]);
  }, [student.id]);

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-1">My documents</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        This is your document wallet. Share a code with anyone who needs to confirm it is real.
      </p>

      <div className="space-y-3">
        {myDocs.map((d) => (
          <div key={d.id} className="glass-panel p-4">
            <div className="flex items-center gap-4">
              <GlassSeal size={48} label="" />
              <div className="flex-1">
                <p className="font-medium text-sm">{docLabels[d.docType] ?? d.docType}</p>
                <p className="text-xs text-ink/60 dark:text-mist/60">Issued {d.issuedAt}</p>
                <p className="font-mono text-lg mt-2">{d.qrToken}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button
                type="button"
                className="h-11 px-4 rounded-md border border-ink/15 dark:border-mist/15 text-sm"
                onClick={async () => {
                  const text = `${docLabels[d.docType] ?? d.docType} for ${student.firstName} ${student.lastName}. Code ${d.qrToken}. Verify at /verify.`;
                  if (navigator.share) {
                    await navigator.share({ title: "Kinbridge document", text });
                  } else {
                    await navigator.clipboard.writeText(d.qrToken);
                    useToast.getState().show("Verification code copied.");
                  }
                }}
              >
                Share
              </button>
              <a href="/verify" className="h-11 px-4 rounded-md border border-ink/15 dark:border-mist/15 text-sm inline-flex items-center">
                Verify
              </a>
            </div>
          </div>
        ))}
        {myDocs.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">No documents issued yet.</p>
        )}
      </div>
    </div>
  );
}
