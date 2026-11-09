"use client";

import { useEffect, useState } from "react";
import { findPaper, isReleased, papersForClass, readAttempts } from "@/lib/cbt";

export function CbtTodayLine({ studentId, className }: { studentId: string; className: string }) {
  const [line, setLine] = useState("Checking open tests…");

  useEffect(() => {
    const papers = papersForClass(className);
    const recorded = readAttempts().filter((attempt) => attempt.studentId === studentId && isReleased(attempt));
    const latest = recorded[0];
    if (latest) {
      const paper = findPaper(latest.paperId);
      setLine(`${paper?.title ?? "Test"} · ${latest.score} / ${latest.max}`);
      return;
    }
    const open = papers[0];
    setLine(open ? `${papers.length === 1 ? "1 test is open" : `${papers.length} tests are open`}. ${open.title}.` : "Nothing to sit right now.");
  }, [studentId, className]);

  return <p className="text-sm mt-2 text-ink/70 dark:text-mist/70">{line}</p>;
}
