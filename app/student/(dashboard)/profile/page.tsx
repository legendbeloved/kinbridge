"use client";

import { demoStudents } from "@/lib/demo-data";
import { CbtExtraTime } from "@/components/CbtExtraTime";

const STUDENT_ID = "s1";

export default function StudentProfilePage() {
  const student = demoStudents.find((s) => s.id === STUDENT_ID)!;

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-6">My profile</h1>
      <div className="glass-panel p-6 space-y-4">
        <div className="text-center mb-6">
          <img
            src={student.picture ?? "/images/avatars/default-student.png"}
            alt="Student profile picture"
            className="w-24 h-24 rounded-full object-cover border-2 border-marigold"
          />
          <p className="text-sm text-marigold mt-2">Click edit to update profile</p>
        </div>
        <p className="text-sm text-ink/60 dark:text-mist/60 line-clamp-3">
          {student.bio || "No biography yet. Add one to introduce yourself!"}
        </p>
      </div>
      <CbtExtraTime studentId={student.id} />
      <p className="text-xs text-ink/50 dark:text-mist/50 mt-4">
        Profile data loaded from demo records.
      </p>
    </div>
  );
}