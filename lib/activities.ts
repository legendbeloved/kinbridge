import { demoActivities, type Activity } from "@/lib/demo-data";

const TEACHER_TYPES = new Set(["attendance", "homework", "notice", "document"]);
const STUDENT_TYPES = new Set(["homework", "result", "notice", "document"]);
const PARENT_TYPES = new Set(["fees", "homework", "result", "notice", "attendance"]);

export function activitiesForRole(role: string | undefined): Activity[] {
  const filter = (types: Set<string>) => demoActivities.filter((item) => types.has(item.type));
  switch (role) {
    case "teacher":
      return filter(TEACHER_TYPES);
    case "student":
      return filter(STUDENT_TYPES);
    case "parent":
      return filter(PARENT_TYPES);
    case "school_admin":
    default:
      return demoActivities;
  }
}
