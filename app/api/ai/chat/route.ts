import { NextRequest, NextResponse } from "next/server";
import { callGemini } from "@/lib/gemini";
import { demoStudents, demoAttendanceSummary, demoFees, demoResults, demoHomework } from "@/lib/demo-data";

function buildContext(studentId: string) {
  const student = demoStudents.find((s) => s.id === studentId);
  if (!student) return null;

  const attendance = demoAttendanceSummary[studentId];
  const fee = demoFees[studentId];
  const results = demoResults[studentId];
  const homework = demoHomework.filter((h) => h.className === `${student.className}-${student.section}`);

  const attendanceText = attendance
    ? `${attendance.present}/${attendance.total} days (${Math.round((attendance.present / attendance.total) * 100)}%)`
    : "no data yet";
  const feeText = fee ? `${fee.feeName}, ₹${fee.amount.toLocaleString("en-IN")}, ${fee.status}, due ${fee.dueDate}` : "no record";
  const resultsText = results?.length ? results.map((r) => `${r.subject} ${r.marks}/${r.max}`).join(", ") : "not published yet";
  const homeworkText = homework.length ? homework.map((h) => `${h.title} (due ${h.dueDate})`).join("; ") : "none pending";

  return { student, attendance, fee, results, homework, attendanceText, feeText, resultsText, homeworkText };
}

export async function POST(req: NextRequest) {
  const { studentId, message } = await req.json();
  const ctx = buildContext(studentId);
  if (!ctx) return NextResponse.json({ error: "Unknown student" }, { status: 404 });
  if (!message?.trim()) return NextResponse.json({ error: "Message required" }, { status: 400 });

  const { student, attendanceText, feeText, resultsText, homeworkText } = ctx;

  const systemPrompt = `You are Kinbridge's assistant, answering questions for ${student.firstName}'s family at Kinbridge Demo School. You may ONLY discuss the data given below, about this one student. If asked about anything else — other students, school-wide policy not in this data, anything outside this scope — say plainly you don't have that information and suggest contacting the school office. Be warm, brief, and specific: cite the actual numbers given rather than vague reassurance.

Student: ${student.firstName} ${student.lastName}, ${student.className}-${student.section}.
Attendance: ${attendanceText}.
Fees: ${feeText}.
Results: ${resultsText}.
Homework: ${homeworkText}.`;

  try {
    const reply = await callGemini(systemPrompt, message);
    return NextResponse.json({ reply: reply.trim(), source: "gemini" });
  } catch {
    // Demo-mode fallback — simple keyword routing over the same data, so the
    // widget still feels real without a Gemini API key configured.
    const lower = message.toLowerCase();
    let reply: string;
    if (lower.includes("attend")) {
      reply = `${student.firstName} has attended ${attendanceText}.`;
    } else if (lower.includes("fee") || lower.includes("pay")) {
      reply = `${feeText}.`;
    } else if (lower.includes("homework") || lower.includes("assignment")) {
      reply = `Pending homework: ${homeworkText}.`;
    } else if (lower.includes("result") || lower.includes("mark") || lower.includes("grade") || lower.includes("exam")) {
      reply = `Latest results: ${resultsText}.`;
    } else {
      reply = `I can help with ${student.firstName}'s attendance, fees, homework, or results — what would you like to know?`;
    }
    return NextResponse.json({ reply, source: "demo" });
  }
}
