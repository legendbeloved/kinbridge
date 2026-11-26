"use client";

import { demoStudents, demoResults } from "@/lib/demo-data";

type Params = { params: { id: string } };

function gradeLabel(pct: number) {
  if (pct >= 90) return { grade: "A+", color: "#2A6F73" };
  if (pct >= 80) return { grade: "A", color: "#6B8F71" };
  if (pct >= 70) return { grade: "B+", color: "#6B8F71" };
  if (pct >= 60) return { grade: "B", color: "#E9A23B" };
  if (pct >= 50) return { grade: "C", color: "#E9A23B" };
  return { grade: "D", color: "#C4573E" };
}

export default function ReportCardPage({ params }: Params) {
  const student = demoStudents.find((s) => s.id === params.id) ?? demoStudents[0];
  const subjects = demoResults[params.id] ?? demoResults[demoStudents[0]?.id ?? ""] ?? [];
  const totalMarks = subjects.reduce((s, r) => s + r.marks, 0);
  const totalMax = subjects.reduce((s, r) => s + r.max, 0);
  const overallPct = totalMax > 0 ? Math.round((totalMarks / totalMax) * 100) : 0;
  const { grade: overallGrade, color: gradeColor } = gradeLabel(overallPct);

  if (!student) return <div className="p-8 text-center text-ink/50">Student not found</div>;

  const studentName = `${student.firstName} ${student.lastName}`;

  return (
    <div className="min-h-screen bg-mist dark:bg-ink p-6">
      {/* Print button — hidden in print */}
      <div className="max-w-2xl mx-auto mb-4 flex justify-end gap-2 print:hidden">
        <button
          onClick={() => window.history.back()}
          className="px-4 py-2 text-sm border border-ink/15 dark:border-mist/15 rounded-lg hover:bg-ink/5 dark:hover:bg-mist/5 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={() => window.print()}
          className="px-4 py-2 text-sm bg-bridgewater text-white rounded-lg hover:bg-bridgewater/90 transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print / Save PDF
        </button>
      </div>

      {/* Report Card */}
      <div className="max-w-2xl mx-auto bg-white dark:bg-ink/95 rounded-xl shadow-glass border border-ink/10 dark:border-mist/10 overflow-hidden print:shadow-none print:border-none print:rounded-none">
        {/* Header */}
        <div
          className="px-8 py-6 text-white"
          style={{ background: "linear-gradient(135deg, #2A6F73 0%, #16202C 100%)" }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Academic Report Card</p>
              <h1 className="text-2xl font-bold">{studentName}</h1>
              <p className="text-white/70 text-sm mt-1">
                {student.className}-{student.section} &nbsp;·&nbsp; Admission: {student.admissionNumber}
              </p>
            </div>
            <div className="text-right">
              <div
                className="text-5xl font-black"
                style={{ color: "#E9A23B" }}
              >
                {overallGrade}
              </div>
              <p className="text-white/60 text-xs mt-1">{overallPct}% overall</p>
            </div>
          </div>
        </div>

        {/* Meta row */}
        <div className="grid grid-cols-3 divide-x divide-ink/10 dark:divide-mist/10 border-b border-ink/10 dark:border-mist/10 text-sm">
          {[
            ["Academic Year", "2025–26"],
            ["Term", "Term 2"],
            ["School", "Kinbridge International"],
          ].map(([label, value]) => (
            <div key={label} className="px-6 py-3">
              <p className="text-xs text-ink/40 dark:text-mist/40 uppercase tracking-wide">{label}</p>
              <p className="font-medium mt-0.5">{value}</p>
            </div>
          ))}
        </div>

        {/* Marks table */}
        <div className="px-8 py-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ink/40 dark:text-mist/40 mb-4">
            Subject Performance
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink/10 dark:border-mist/10">
                {["Subject", "Marks", "Max", "Grade", ""].map((h) => (
                  <th key={h} className="pb-3 text-left font-medium text-ink/50 dark:text-mist/50 first:text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {subjects.length > 0 ? subjects.map((r) => {
                const pct = Math.round((r.marks / r.max) * 100);
                const { grade, color } = gradeLabel(pct);
                return (
                  <tr key={r.subject} className="border-b border-ink/5 dark:border-mist/5">
                    <td className="py-3 font-medium">{r.subject}</td>
                    <td className="py-3">{r.marks}</td>
                    <td className="py-3 text-ink/40 dark:text-mist/40">{r.max}</td>
                    <td className="py-3">
                      <span className="font-semibold" style={{ color }}>{grade}</span>
                    </td>
                    <td className="py-3 w-28">
                      <div className="h-1.5 rounded-full bg-ink/8 dark:bg-mist/10 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${pct}%`, background: color }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-ink/40 dark:text-mist/40">
                    No results available for this term
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-ink/15 dark:border-mist/15 font-semibold">
                <td className="pt-4">Total</td>
                <td className="pt-4">{totalMarks}</td>
                <td className="pt-4 text-ink/40 dark:text-mist/40">{totalMax}</td>
                <td className="pt-4" style={{ color: gradeColor }}>{overallGrade}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 bg-ink/3 dark:bg-mist/3 border-t border-ink/10 dark:border-mist/10 flex items-center justify-between">
          <p className="text-xs text-ink/40 dark:text-mist/40">
            Generated by Kinbridge School Management System · {new Date().toLocaleDateString("en-IN")}
          </p>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-bridgewater/20 flex items-center justify-center">
              <span className="text-bridgewater text-[8px] font-bold">KB</span>
            </div>
            <span className="text-xs font-medium text-bridgewater">Kinbridge</span>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body { background: white; }
          .print-hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
}
