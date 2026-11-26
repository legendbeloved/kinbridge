import { NextResponse } from "next/server";
import { cbtPapers } from "@/lib/cbt";

// Demo-mode API route — no Supabase required.
// Returns in-memory CBT papers and accepts POST to acknowledge sync.

export async function GET() {
  return NextResponse.json({
    ok: true,
    mode: "local" as const,
    papers: cbtPapers.map((p) => ({
      id: p.id,
      title: p.title,
      className: p.className,
      subject: p.subject,
      opensOn: p.opensOn,
      questionCount: p.questions.length,
    })),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { paper?: { id?: string; title?: string }; schoolId?: string };
    const paper = body.paper;
    if (!paper?.id) {
      return NextResponse.json({ ok: false, error: "Missing paper.id" }, { status: 400 });
    }
    // Demo mode: acknowledge without persisting to remote
    return NextResponse.json({
      ok: true,
      mode: "local" as const,
      message: `Demo mode — paper "${paper.title ?? paper.id}" acknowledged (no remote sync).`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }
}
