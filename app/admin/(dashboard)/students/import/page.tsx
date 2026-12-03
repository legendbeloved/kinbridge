"use client";

import { useState, useRef } from "react";

type ParsedRow = {
  firstName: string;
  lastName: string;
  dob: string;
  className: string;
  section: string;
  parentEmail: string;
  error?: string;
};

function parseCSV(text: string): ParsedRow[] {
  const lines = text.trim().split("\n").slice(1); // skip header
  return lines.map((line) => {
    const [firstName = "", lastName = "", dob = "", className = "", section = "", parentEmail = ""] = line
      .split(",")
      .map((v) => v.trim().replace(/^"|"$/g, ""));
    const error =
      !firstName || !lastName
        ? "First name and last name are required"
        : !className
        ? "Class is required"
        : undefined;
    return { firstName, lastName, dob, className, section, parentEmail, error };
  });
}

const CSV_TEMPLATE = `First Name,Last Name,Date of Birth,Class,Section,Parent Email
Aisha,Rahman,2012-03-15,8,A,parent@example.com
Rohan,Sharma,2011-09-22,9,B,rohan.parent@example.com`;

export default function StudentImportPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [importing, setImporting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const hasErrors = rows.some((r) => r.error);
  const validRows = rows.filter((r) => !r.error);

  function handleFile(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setRows(parseCSV(text));
      setStep(2);
    };
    reader.readAsText(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleImport() {
    setImporting(true);
    setTimeout(() => {
      setImporting(false);
      setStep(3);
    }, 1500);
  }

  function downloadTemplate() {
    const blob = new Blob([CSV_TEMPLATE], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kinbridge-student-import-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="page-title">Import Students from CSV</h1>
        <p className="text-sm text-ink/50 dark:text-mist/50 mt-1">
          Upload a CSV file to bulk-add students. Download the template to get started.
        </p>
      </div>

      {/* Steps indicator */}
      <div className="flex flex-wrap items-center gap-2">
        {["Upload", "Preview & Fix", "Confirm"].map((label, i) => {
          const idx = i + 1;
          const done = step > idx;
          const active = step === idx;
          return (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-semibold ${
                  done
                    ? "bg-sage text-white"
                    : active
                    ? "bg-bridgewater text-white"
                    : "bg-ink/10 dark:bg-mist/10 text-ink/40 dark:text-mist/40"
                }`}
              >
                {done ? "✓" : idx}
              </div>
              <span
                className={`text-xs sm:text-sm ${
                  active ? "font-semibold text-ink dark:text-mist" : "text-ink/40 dark:text-mist/40"
                }`}
              >
                {label}
              </span>
              {i < 2 && <div className="hidden sm:block w-8 h-px bg-ink/10 dark:bg-mist/10" />}
            </div>
          );
        })}
      </div>

      {/* Step 1: Upload */}
      {step === 1 && (
        <div className="glass-panel rounded-xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <p className="font-medium">Upload your CSV file</p>
            <button
              onClick={downloadTemplate}
              className="text-sm text-bridgewater hover:underline flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download template
            </button>
          </div>

          {/* Drop zone */}
          <div
            className="border-2 border-dashed border-bridgewater/30 rounded-xl p-6 sm:p-12 text-center cursor-pointer hover:border-bridgewater/60 hover:bg-bridgewater/5 transition-colors"
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileRef.current?.click()}
          >
            <svg className="w-10 h-10 text-bridgewater/40 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-sm font-medium">Drop your CSV here or click to browse</p>
            <p className="text-xs text-ink/40 dark:text-mist/40 mt-1">.csv files only</p>
            <input
              ref={fileRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
            />
          </div>

          <div className="text-xs text-ink/40 dark:text-mist/40 space-y-1">
            <p>Required columns: <code className="bg-ink/5 dark:bg-mist/5 px-1 rounded">First Name</code>, <code className="bg-ink/5 dark:bg-mist/5 px-1 rounded">Last Name</code>, <code className="bg-ink/5 dark:bg-mist/5 px-1 rounded">Class</code></p>
            <p>Optional: <code className="bg-ink/5 dark:bg-mist/5 px-1 rounded">Date of Birth</code>, <code className="bg-ink/5 dark:bg-mist/5 px-1 rounded">Section</code>, <code className="bg-ink/5 dark:bg-mist/5 px-1 rounded">Parent Email</code></p>
          </div>
        </div>
      )}

      {/* Step 2: Preview & Fix */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-ink/60 dark:text-mist/60">
              {rows.length} rows found · {validRows.length} valid · {rows.length - validRows.length} errors
            </p>
            <button onClick={() => setStep(1)} className="text-sm text-bridgewater hover:underline">
              ← Re-upload
            </button>
          </div>

          <div className="glass-panel rounded-xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-ink/10 dark:border-mist/10">
                <tr>
                  {["Name", "DOB", "Class", "Section", "Parent Email", "Status"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 font-medium text-ink/50 dark:text-mist/50 text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className={`border-b border-ink/5 dark:border-mist/5 ${row.error ? "bg-ember/5" : ""}`}>
                    <td className="px-4 py-2.5 font-medium">{row.firstName} {row.lastName}</td>
                    <td className="px-4 py-2.5 text-ink/60 dark:text-mist/60">{row.dob || "—"}</td>
                    <td className="px-4 py-2.5">{row.className}</td>
                    <td className="px-4 py-2.5">{row.section || "—"}</td>
                    <td className="px-4 py-2.5 text-ink/60 dark:text-mist/60 truncate max-w-[140px]">{row.parentEmail || "—"}</td>
                    <td className="px-4 py-2.5">
                      {row.error ? (
                        <span className="text-xs text-ember">{row.error}</span>
                      ) : (
                        <span className="text-xs text-sage font-medium">✓ OK</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            {hasErrors && (
              <p className="text-xs text-ember self-center">
                {rows.length - validRows.length} row(s) with errors will be skipped
              </p>
            )}
            <button
              onClick={handleImport}
              disabled={validRows.length === 0}
              className="px-5 py-2 bg-bridgewater text-white text-sm font-medium rounded-lg hover:bg-bridgewater/90 transition-colors disabled:opacity-50"
            >
              Import {validRows.length} student{validRows.length !== 1 ? "s" : ""}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Done */}
      {step === 3 && (
        <div className="glass-panel rounded-xl p-6 sm:p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-sage/15 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold font-display">Import Successful</h2>
          <p className="text-ink/60 dark:text-mist/60 text-sm">
            {validRows.length} student{validRows.length !== 1 ? "s" : ""} have been added to Kinbridge.
            Login credentials will be emailed to parents.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a href="/admin/students" className="px-5 py-2 bg-bridgewater text-white text-sm font-medium rounded-lg hover:bg-bridgewater/90 transition-colors">
              View Students
            </a>
            <button
              onClick={() => { setStep(1); setRows([]); }}
              className="px-5 py-2 border border-ink/15 dark:border-mist/15 text-sm rounded-lg hover:bg-ink/5 dark:hover:bg-mist/5 transition-colors"
            >
              Import More
            </button>
          </div>
        </div>
      )}

      {importing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm">
          <div className="glass-panel rounded-xl p-8 text-center space-y-3">
            <div className="w-10 h-10 mx-auto rounded-full border-2 border-bridgewater border-t-transparent animate-spin" />
            <p className="font-medium">Importing students…</p>
            <p className="text-xs text-ink/50 dark:text-mist/50">Please wait</p>
          </div>
        </div>
      )}
    </div>
  );
}
