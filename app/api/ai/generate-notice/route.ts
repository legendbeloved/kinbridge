import { NextRequest, NextResponse } from "next/server";
import { callGemini } from "@/lib/gemini";

const SYSTEM_PROMPT = `You are helping a school administrator draft a parent-facing notice for Kinbridge Demo School. Given their short instruction, write a clear, warm title (under 10 words) and a 2-3 sentence body suitable for WhatsApp, email, and the school website. Match the tone of a caring school office, not a corporate memo. Respond ONLY as JSON in exactly this shape, no other text: {"title": "...", "body": "..."}`;

export async function POST(req: NextRequest) {
  const { instruction } = await req.json();
  if (!instruction?.trim()) {
    return NextResponse.json({ error: "Instruction required" }, { status: 400 });
  }

  try {
    const raw = await callGemini(SYSTEM_PROMPT, instruction);
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    if (!parsed.title || !parsed.body) throw new Error("Malformed response");
    return NextResponse.json({ title: parsed.title, body: parsed.body, source: "gemini" });
  } catch {
    // Demo-mode fallback — template-based, still genuinely usable without a key.
    const trimmed = instruction.trim();
    const title = trimmed.length > 45 ? trimmed.slice(0, 45).trim() + "…" : trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    const body = `${trimmed.charAt(0).toUpperCase() + trimmed.slice(1)}. Reach out to the school office if you have any questions.`;
    return NextResponse.json({ title, body, source: "demo" });
  }
}
