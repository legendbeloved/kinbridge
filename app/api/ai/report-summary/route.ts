import { NextRequest, NextResponse } from "next/server";
import { callGemini } from "@/lib/gemini";
import { demoStudents, demoResults, demoBehaviorRecords, demoResultHistory } from "@/lib/demo-data";

const SYSTEM_PROMPT = `You are a warm, factual teacher's aide summarizing a student's exam performance for their family. Given the subject marks provided, write a 3-4 sentence plain-language summary: name the strongest subject, name the one needing the most attention, and end with one concrete, encouraging next step tied to an actual number. If a term-over-term trend is included, mention the clearest improvement or decline naturally — don't list every subject's movement. If behavior/merit notes are included, weave in at most one relevant one naturally — don't just list them. Never use generic praise without tying it to a specific mark. Do not invent information not present in the data. Plain prose only, no headers or bullet points.`;

export async function POST(req: NextRequest) {
  const { studentId } = await req.json();
  const student = demoStudents.find((s) => s.id === studentId);
  const results = demoResults[studentId];
  const behavior = demoBehaviorRecords.filter((r) => r.studentId === studentId);
  const history = demoResultHistory[studentId];

  if (!student) {
    return NextResponse.json({ error: "Student not found" }, { status: 404 });
  }
  if (!results || results.length === 0) {
    return NextResponse.json({ error: "No results published for this student yet" }, { status: 404 });
  }

  const marksText = results.map((r) => `${r.subject}: ${r.marks}/${r.max}`).join(", ");
  const behaviorText = behavior.length
    ? ` Behavior/merit notes this term: ${behavior.map((b) => `${b.type} (${b.points > 0 ? "+" : ""}${b.points}) — ${b.description}`).join("; ")}.`
    : "";

  let trendText = "";
  let biggestMove: { subject: string; delta: number } | null = null;
  if (history) {
    const exams = Array.from(new Set(history.map((h) => h.examName)));
    if (exams.length >= 2) {
      const [earlier, later] = exams;
      const subjects = Array.from(new Set(history.map((h) => h.subject)));
      const moves = subjects
        .map((subject) => {
          const early = history.find((h) => h.examName === earlier && h.subject === subject);
          const late = history.find((h) => h.examName === later && h.subject === subject);
          return early && late ? { subject, delta: late.marks - early.marks } : null;
        })
        .filter((m): m is { subject: string; delta: number } => m !== null);
      biggestMove = moves.reduce((a, b) => (Math.abs(b.delta) > Math.abs(a?.delta ?? 0) ? b : a), moves[0] ?? null);
      trendText = biggestMove
        ? ` Term-over-term (${earlier} → ${later}): ${moves.map((m) => `${m.subject} ${m.delta >= 0 ? "+" : ""}${m.delta}`).join(", ")}.`
        : "";
    }
  }

  const userPrompt = `Student: ${student.firstName} ${student.lastName}, ${student.className}-${student.section}. Marks: ${marksText}.${behaviorText}${trendText}`;

  try {
    const summary = await callGemini(SYSTEM_PROMPT, userPrompt);
    return NextResponse.json({ summary: summary.trim(), source: "gemini" });
  } catch {
    const ranked = [...results].sort((a, b) => b.marks / b.max - a.marks / a.max);
    const best = ranked[0];
    const weakest = ranked[ranked.length - 1];
    const topMerit = behavior.find((b) => b.type === "merit");
    const meritNote = topMerit ? ` Outside the classroom, a nice moment worth noting: ${topMerit.description.toLowerCase()}.` : "";
    const trendNote =
      biggestMove && biggestMove.delta !== 0
        ? ` ${biggestMove.delta > 0 ? "Worth celebrating" : "Worth a closer look"}: ${biggestMove.subject} moved ${biggestMove.delta > 0 ? "up" : "down"} ${Math.abs(biggestMove.delta)} points since last term.`
        : "";
    const summary =
      best && weakest
        ? `${student.firstName} did strongest in ${best.subject} this term, scoring ${best.marks}/${best.max}. ${weakest.subject} (${weakest.marks}/${weakest.max}) is the one to focus on next — a few extra practice sessions before the next assessment should help close the gap.${trendNote}${meritNote}`
        : `${student.firstName}'s results are recorded — not enough subjects yet for a comparative summary.`;
    return NextResponse.json({ summary, source: "demo" });
  }
}
