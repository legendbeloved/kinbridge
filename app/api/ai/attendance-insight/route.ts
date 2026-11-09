import { NextRequest, NextResponse } from "next/server";
import { callGemini } from "@/lib/gemini";
import { demoStudents, demoAttendanceSummary } from "@/lib/demo-data";

const SYSTEM_PROMPT = `You are analyzing classroom attendance data for a teacher. Given each student's days-present and days-total, identify anyone below 85% attendance and describe the overall section trend. Write 2-3 sentences, factual and calm, never alarm-toned. If everyone is fine, say so plainly and briefly. Plain prose only.`;

export async function POST(req: NextRequest) {
  const { section } = await req.json();
  if (!section) {
    return NextResponse.json({ error: "Section required" }, { status: 400 });
  }

  const [className, sectionName] = String(section).split("-");
  const roster = demoStudents.filter((s) => s.className === className && s.section === sectionName);
  const withAttendance = roster.map((s) => ({
    student: s,
    summary: demoAttendanceSummary[s.id],
  }));

  const rows = withAttendance
    .filter((r) => r.summary)
    .map((r) => `${r.student.firstName} ${r.student.lastName}: ${r.summary!.present}/${r.summary!.total} days`)
    .join(", ");

  if (!rows) {
    return NextResponse.json({ error: "No attendance data for this section yet" }, { status: 404 });
  }

  try {
    const insight = await callGemini(SYSTEM_PROMPT, `Section ${section} attendance: ${rows}.`);
    return NextResponse.json({ insight: insight.trim(), source: "gemini" });
  } catch {
    const flagged = withAttendance.filter(
      (r) => r.summary && r.summary.present / r.summary.total < 0.85
    );
    const insight =
      flagged.length > 0
        ? `${flagged.map((r) => r.student.firstName).join(" and ")} ${
            flagged.length === 1 ? "is" : "are"
          } below 85% attendance this term — worth a quiet check-in. The rest of ${section} is tracking fine.`
        : `Everyone in ${section} is at or above 85% attendance this term — no flags.`;
    return NextResponse.json({ insight, source: "demo" });
  }
}
