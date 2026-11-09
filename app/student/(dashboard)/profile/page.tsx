import { demoStudents } from "@/lib/demo-data";
import { CbtExtraTime } from "@/components/CbtExtraTime";

const STUDENT_ID = "s1";

export default function StudentProfilePage() {
  const student = demoStudents.find((s) => s.id === STUDENT_ID)!;

  const fields = [
    { label: "Full name", value: `${student.firstName} ${student.lastName}` },
    { label: "Admission number", value: student.admissionNumber },
    { label: "Class & section", value: `${student.className}-${student.section}` },
    { label: "Date of birth", value: new Date(student.dob).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
    { label: "Gender", value: student.gender },
    { label: "Parent/guardian", value: student.parentName },
    { label: "Parent phone", value: student.parentPhone },
  ];

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-6">My profile</h1>
      <div className="glass-panel p-6 space-y-4">
        {fields.map((f) => (
          <div key={f.label} className="flex justify-between text-sm border-b border-ink/10 dark:border-mist/10 last:border-0 pb-3 last:pb-0">
            <span className="text-ink/60 dark:text-mist/60">{f.label}</span>
            <span className="font-medium text-right">{f.value}</span>
          </div>
        ))}
      </div>
      <CbtExtraTime studentId={student.id} />
      <p className="text-xs text-ink/50 dark:text-mist/50 mt-4">
        Spotted something wrong? Profile changes go through the school office, not this page.
      </p>
    </div>
  );
}
