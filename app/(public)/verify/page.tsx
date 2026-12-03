"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { demoDocuments, demoStudents } from "@/lib/demo-data";
import { findIssuedDocument } from "@/lib/issued-documents";

type VerifyResult = {
  doc_type: string;
  student_name: string;
  school_name: string;
  issued_at: string;
  valid: boolean;
} | null;

// Demo-mode lookup runs against the real demo dataset — not one hardcoded
// token — so it can actually demonstrate verifying an alumna's certificate
// from a previous year, not just a current student's.
function demoLookup(token: string): VerifyResult {
  const trimmed = token.trim();
  const issued = findIssuedDocument(trimmed);
  if (issued) {
    return {
      doc_type: issued.docType,
      student_name: issued.studentName,
      school_name: "Kinbridge Demo School",
      issued_at: issued.issuedAt,
      valid: true,
    };
  }
  const doc = demoDocuments.find((d) => d.qrToken === trimmed);
  if (!doc) return null;
  const student = demoStudents.find((s) => s.id === doc.studentId);
  if (!student) return null;
  return {
    doc_type: doc.docType,
    student_name: `${student.firstName} ${student.lastName}`,
    school_name: "Kinbridge Demo School",
    issued_at: doc.issuedAt,
    valid: true,
  };
}

function formatIssuedDate(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default function VerifyPage() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<VerifyResult>(null);
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  async function handleVerify(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setChecked(false);
    try {
      if (supabaseUrl && supabaseKey) {
        const res = await fetch(`${supabaseUrl}/rest/v1/rpc/verify_document`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
          },
          body: JSON.stringify({ token }),
        });
        const data = await res.json();
        setResult(Array.isArray(data) && data.length > 0 ? data[0] : null);
      } else {
        await new Promise((r) => setTimeout(r, 500));
        setResult(demoLookup(token));
      }
    } catch {
      setResult(null);
    } finally {
      setLoading(false);
      setChecked(true);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-3xl mb-2">Verify a document</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-8">
        Every certificate, marksheet, and admit card Kinbridge issues carries a QR code.
        Scan it, or enter the code printed beneath it, to confirm it&apos;s real — current
        student or alumni, it works the same either way.
      </p>

      <form onSubmit={handleVerify} className="flex gap-3 mb-4">
        <input
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Enter document code"
          className="flex-1 h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          aria-label="Document verification code"
        />
        <Button type="submit" loading={loading}>
          Verify
        </Button>
      </form>

      {!supabaseUrl && (
        <p className="text-xs text-ink/50 dark:text-mist/50 mb-8">
          Demo mode — no live database connected yet. Try{" "}
          <span className="font-mono">f6e5d4c3b2a1</span> (a current student&apos;s marksheet) or{" "}
          <span className="font-mono">alum2025rhea</span> (an alumna&apos;s transfer certificate
          from last year).
        </p>
      )}

      {checked && result && (
        <div className="glass-panel p-6 flex items-center gap-5 mt-4">
          <GlassSeal size={72} label="Verified" />
          <div className="text-sm">
            <p className="font-medium text-lg font-display mb-1 capitalize">
              {result.doc_type.replace(/_/g, " ")}
            </p>
            <p>
              {result.student_name} · {result.school_name}
            </p>
            <p className="text-ink/60 dark:text-mist/60">Issued {formatIssuedDate(result.issued_at)}</p>
          </div>
        </div>
      )}

      {checked && !result && (
        <div className="glass-panel p-6 mt-4 border-ember/40">
          <p className="font-medium text-ember">This code didn&apos;t match a Kinbridge record.</p>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">
            Double-check the code beneath the QR, or contact the school office directly.
          </p>
        </div>
      )}
    </div>
  );
}
