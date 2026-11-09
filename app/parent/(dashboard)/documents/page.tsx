"use client";

import { useEffect, useState } from "react";
import { useParentStore } from "@/lib/parent-store";
import { demoDocuments, demoStudents, type IssuedDocument } from "@/lib/demo-data";
import { readIssuedDocuments } from "@/lib/issued-documents";
import { useToast } from "@/lib/toast-store";

const PARENT_PHONE = "9845012345";
const docLabels: Record<string, string> = {
  id_card: "ID card",
  bonafide: "Bonafide certificate",
  transfer_certificate: "Transfer certificate",
  marksheet: "Marksheet",
  admit_card: "Admit card",
};

export default function ParentDocumentsPage() {
  const selectedChildId = useParentStore((state) => state.selectedChildId);
  const children = demoStudents.filter((student) => student.parentPhone === PARENT_PHONE);
  const child = children.find((student) => student.id === selectedChildId) ?? children[0]!;
  const [docs, setDocs] = useState<IssuedDocument[]>(demoDocuments.filter((doc) => doc.studentId === child.id));

  useEffect(() => {
    const issued = readIssuedDocuments().filter((doc) => doc.studentId === child.id);
    const seeded = demoDocuments.filter((doc) => doc.studentId === child.id);
    const tokens = new Set(seeded.map((doc) => doc.qrToken));
    setDocs([
      ...issued
        .filter((doc) => !tokens.has(doc.qrToken))
        .map((doc) => ({ id: doc.id, studentId: doc.studentId, docType: doc.docType, issuedAt: doc.issuedAt, qrToken: doc.qrToken })),
      ...seeded,
    ]);
  }, [child.id]);

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-2">{child.firstName}&apos;s documents</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">Share a code when a college or office asks for proof.</p>
      <div className="space-y-3">
        {docs.map((doc) => (
          <article key={doc.id} className="glass-panel p-4">
            <p className="font-medium">{docLabels[doc.docType] ?? doc.docType}</p>
            <p className="text-xs text-ink/60 dark:text-mist/60">Issued {doc.issuedAt}</p>
            <p className="font-mono text-lg mt-2">{doc.qrToken}</p>
            <button
              type="button"
              className="mt-3 h-11 px-4 rounded-md border border-ink/15 dark:border-mist/15 text-sm"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(doc.qrToken);
                  useToast.getState().show("Verification code copied.");
                } catch {
                  useToast.getState().show(doc.qrToken);
                }
              }}
            >
              Copy code
            </button>
          </article>
        ))}
        {docs.length === 0 && <p className="text-sm">No documents for {child.firstName} yet.</p>}
      </div>
    </div>
  );
}
