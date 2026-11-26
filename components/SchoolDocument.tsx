"use client";

import { demoAttendanceSummary, demoFees, demoResults, demoStudents } from "@/lib/demo-data";
import { formatCurrency, formatDate } from "@/lib/format";
import { usePreferences } from "@/lib/preferences";

const titles: Record<string, string> = {
  id_card: "Student identity card",
  marksheet: "Statement of marks",
  bonafide: "Bonafide certificate",
  transfer_certificate: "Transfer certificate",
  admit_card: "Admit card",
  fee_receipt: "Fee receipt",
  certificate: "Certificate of merit",
};

export function SchoolDocument({
  studentId,
  docType,
  issuedAt,
  qrToken,
}: {
  studentId: string;
  docType: string;
  issuedAt: string;
  qrToken: string;
}) {
  const language = usePreferences((state) => state.language);
  const student = demoStudents.find((item) => item.id === studentId);
  if (!student) return null;
  const results = demoResults[student.id] ?? [];
  const attendance = demoAttendanceSummary[student.id];
  const fee = demoFees[student.id];
  const total = results.reduce((sum, row) => sum + row.marks, 0);
  const max = results.reduce((sum, row) => sum + row.max, 0);
  const title = titles[docType] ?? docType.replaceAll("_", " ");
  const attendancePct = attendance ? Math.round((attendance.present / attendance.total) * 100) : null;

  return (
    <article className="mt-3 rounded-md border border-neutral-300 bg-white text-neutral-900 p-4 sm:p-5 text-sm print:border-0">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-200 pb-3">
        <div>
          <p className="text-[11px] uppercase tracking-wide text-neutral-500">Kinbridge Demo School</p>
          <h3 className="font-display text-lg leading-tight">{title}</h3>
          <p className="text-xs text-neutral-500">14 Lakeview Road, Bengaluru 560034</p>
        </div>
        <p className="text-xs text-right">
          Issued {issuedAt}
          <span className="block font-mono mt-1">{qrToken}</span>
        </p>
      </header>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-4">
        <div><dt className="text-xs text-neutral-500">Student</dt><dd>{student.firstName} {student.lastName}</dd></div>
        <div><dt className="text-xs text-neutral-500">Admission number</dt><dd className="font-mono">{student.admissionNumber}</dd></div>
        <div><dt className="text-xs text-neutral-500">Class</dt><dd>{student.className}-{student.section}</dd></div>
        <div><dt className="text-xs text-neutral-500">Date of birth</dt><dd>{student.dob}</dd></div>
        <div><dt className="text-xs text-neutral-500">Parent / guardian</dt><dd>{student.parentName}</dd></div>
        <div><dt className="text-xs text-neutral-500">Phone</dt><dd>{student.parentPhone}</dd></div>
      </dl>

      {docType === "marksheet" && (
        <table className="w-full mt-4 text-left">
          <thead>
            <tr className="text-xs text-neutral-500 border-b border-neutral-200">
              <th className="py-1 font-medium">Subject</th>
              <th className="py-1 font-medium">Marks</th>
              <th className="py-1 font-medium">Out of</th>
            </tr>
          </thead>
          <tbody>
            {results.map((row) => (
              <tr key={row.subject} className="border-b border-neutral-100">
                <td className="py-1">{row.subject}</td>
                <td className="py-1">{row.marks}</td>
                <td className="py-1">{row.max}</td>
              </tr>
            ))}
            {results.length === 0 && (
              <tr><td colSpan={3} className="py-2 text-neutral-500">Marks have not been published for this student.</td></tr>
            )}
          </tbody>
          {max > 0 && (
            <tfoot>
              <tr>
                <td className="pt-2 font-medium">Total</td>
                <td className="pt-2 font-medium">{total}</td>
                <td className="pt-2 font-medium">{max}</td>
              </tr>
            </tfoot>
          )}
        </table>
      )}

      {docType === "id_card" && (
        <p className="mt-4">This card identifies {student.firstName} {student.lastName} as a {student.status === "alumni" ? "former student" : "current student"} of Kinbridge Demo School.</p>
      )}

      {docType === "bonafide" && (
        <p className="mt-4 leading-relaxed">
          This is to certify that {student.firstName} {student.lastName}, admission number {student.admissionNumber},
          {student.status === "active" ? ` is a bonafide student of ${student.className}-${student.section}` : ` was a student of ${student.className}-${student.section}`}.
          {attendancePct !== null ? ` Attendance this term is ${attendancePct}% (${attendance?.present} of ${attendance?.total} days).` : ""}
        </p>
      )}

      {docType === "transfer_certificate" && (
        <p className="mt-4 leading-relaxed">
          {student.firstName} {student.lastName} is granted this transfer certificate. Last class studied: {student.className}-{student.section}.
          Conduct has been satisfactory. The school has no fee dues recorded against this certificate.
        </p>
      )}

      {docType === "admit_card" && (
        <p className="mt-4 leading-relaxed">
          {student.firstName} is permitted to sit the term examination for {student.className}-{student.section}.
          Bring this card to every paper. The invigilator will match the admission number {student.admissionNumber}.
        </p>
      )}

      {(docType === "fee_receipt" || docType === "certificate") && fee && (
        <p className="mt-4 leading-relaxed">
          {docType === "fee_receipt"
            ? `${fee.feeName}: ${formatCurrency(fee.amount, language)} — ${fee.status === "paid" ? "received" : `due ${formatDate(fee.dueDate, language)}`}.`
            : `${student.firstName} is recognised for steady work in ${student.className}. ${max ? `Latest published total is ${total} / ${max}.` : ""}`}
        </p>
      )}

      <p className="mt-4 text-xs text-neutral-500">Confirm this document at kinbridge /verify with the code above.</p>
    </article>
  );
}
