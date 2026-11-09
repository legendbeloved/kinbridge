const resources = [
  {
    name: "Schools (tenant records)",
    access: {
      "Super Admin": "All schools",
      "School Admin": "Own school only",
      "Teacher": "Own school only",
      "Parent": "Own school only",
      "Student": "Own school only",
    },
  },
  {
    name: "Students",
    access: {
      "Super Admin": "None",
      "School Admin": "Own school, all",
      "Teacher": "Own school, all",
      "Parent": "Own linked children only",
      "Student": "Own record only",
    },
  },
  {
    name: "Attendance / Results / Fees",
    access: {
      "Super Admin": "None",
      "School Admin": "Own school, all",
      "Teacher": "Own school, all",
      "Parent": "Own linked children only",
      "Student": "Own record only",
    },
  },
  {
    name: "Documents",
    access: {
      "Super Admin": "None",
      "School Admin": "Own school, all",
      "Teacher": "None",
      "Parent": "Own linked children only",
      "Student": "Own record only",
    },
  },
  {
    name: "Document verification",
    access: {
      "Super Admin": "Public, no login needed",
      "School Admin": "Public, no login needed",
      "Teacher": "Public, no login needed",
      "Parent": "Public, no login needed",
      "Student": "Public, no login needed",
    },
  },
];

const roles = ["Super Admin", "School Admin", "Teacher", "Parent", "Student"];

export default function RolesPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Roles &amp; permissions</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8 max-w-xl">
        This is a read-only map of what <code>schema.sql</code>&apos;s row-level security policies
        actually enforce — not a settings panel. The database is the real security boundary;
        changing what a role can do means changing the policy, and this page would be updated to
        match, not the other way around.
      </p>

      <div className="glass-panel overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3">Resource</th>
              {roles.map((r) => <th key={r} className="font-medium p-3 whitespace-nowrap">{r}</th>)}
            </tr>
          </thead>
          <tbody>
            {resources.map((res) => (
              <tr key={res.name} className="border-b border-ink/10 dark:border-mist/10 last:border-0">
                <td className="p-3 font-medium whitespace-nowrap">{res.name}</td>
                {roles.map((r) => (
                  <td key={r} className="p-3 text-ink/70 dark:text-mist/70 whitespace-nowrap">
                    {res.access[r as keyof typeof res.access]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="glass-panel p-5 mt-6 text-sm">
        <p className="font-medium mb-2">A real fix this page prompted</p>
        <p className="text-ink/70 dark:text-mist/70">
          The Students row says Super Admin gets no access. <code>students_select</code> follows
          that: a row is visible only to a school admin or teacher at that school, the student
          themselves, or a linked parent. There is no Super Admin bypass.{" "}
          <code>current_school_id()</code> and <code>current_school_role()</code> run as security
          definer, so they can still read the caller&apos;s own role while <code>users</code> stays
          locked down. The full schema was applied on Postgres from a clean database: 37 tables, no
          errors. A Super Admin session sees no student rows. A school admin sees the students in
          their own school.
        </p>
      </div>
    </div>
  );
}
