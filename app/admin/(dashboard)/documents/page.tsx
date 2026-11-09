"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { demoStudents } from "@/lib/demo-data";
import { saveIssuedDocument } from "@/lib/issued-documents";

const docTypes = [
  { value: "id_card", label: "ID card" },
  { value: "bonafide", label: "Bonafide certificate" },
  { value: "transfer_certificate", label: "Transfer certificate" },
  { value: "marksheet", label: "Marksheet" },
  { value: "admit_card", label: "Admit card" },
];

function DocumentsContent() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("student") ?? "";

  const [studentId, setStudentId] = useState(preselected);
  const [docType, setDocType] = useState("id_card");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<{ token: string; sentTo: string } | null>(null);

  const student = demoStudents.find((s) => s.id === studentId);

  function handleGenerate() {
    if (!student) return;
    setGenerating(true);
    setGenerated(null);
    // In production: calls the generate-document Edge Function, which renders the PDF,
    // writes the `documents` row (qr_token from gen_random_bytes), and triggers send-notification.
    const token = Math.random().toString(16).slice(2, 14);
    setTimeout(() => {
      saveIssuedDocument({
        id: `issued-${token}`,
        studentId: student.id,
        studentName: `${student.firstName} ${student.lastName}`,
        docType,
        issuedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        qrToken: token,
      });
      setGenerating(false);
      setGenerated({
        token,
        sentTo: student.parentPhone,
      });
    }, 800);
  }

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Generate a document</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">
        Every document gets a QR code and verification token automatically, and sends straight to
        the parent&apos;s WhatsApp and email once generated.
      </p>

      <div className="glass-panel p-6 space-y-4 mb-6">
        <div>
          <label htmlFor="student" className="block text-sm font-medium mb-1.5">Student</label>
          <select
            id="student"
            value={studentId}
            onChange={(e) => {
              setStudentId(e.target.value);
              setGenerated(null);
            }}
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          >
            <option value="">Select a student</option>
            {demoStudents.map((s) => (
              <option key={s.id} value={s.id}>
                {s.firstName} {s.lastName} — {s.className}-{s.section}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="docType" className="block text-sm font-medium mb-1.5">Document type</label>
          <select
            id="docType"
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          >
            {docTypes.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
        </div>
        <Button onClick={handleGenerate} loading={generating} disabled={!student} className="w-full">
          Generate &amp; send
        </Button>
      </div>

      {generated && student && (
        <div className="glass-panel p-6 flex items-center gap-5">
          <GlassSeal size={72} label="Generated" />
          <div className="text-sm">
            <p className="font-medium font-display text-lg mb-1">
              {docTypes.find((d) => d.value === docType)?.label} ready
            </p>
            <p>
              {student.firstName} {student.lastName} · code{" "}
              <span className="font-mono">{generated.token}</span>
            </p>
            <p className="text-ink/60 dark:text-mist/60">
              Sent to WhatsApp {generated.sentTo} and parent email
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DocumentsPage() {
  return (
    <Suspense fallback={null}>
      <DocumentsContent />
    </Suspense>
  );
}
