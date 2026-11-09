"use client";

import { useEffect, useState } from "react";
import { extraTimePercent, setExtraTime } from "@/lib/cbt";

export function CbtExtraTime({ studentId, editable = false }: { studentId: string; editable?: boolean }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    setPercent(extraTimePercent(studentId));
  }, [studentId]);

  if (!editable) {
    if (percent === 0) return null;
    return <p className="text-sm text-ink/70 dark:text-mist/70 mt-4">Extra time on tests: 25%.</p>;
  }

  return (
    <label className="glass-panel p-4 mb-8 flex flex-wrap items-center justify-between gap-3 text-sm">
      <span>
        <span className="font-medium block">Extra time</span>
        <span className="text-ink/60 dark:text-mist/60">Adds 25% to the clock on a computer-based test. The questions stay the same.</span>
      </span>
      <select
        value={percent}
        onChange={(event) => {
          const next = Number(event.target.value);
          setExtraTime(studentId, next);
          setPercent(next);
        }}
        className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent"
      >
        <option value={0}>No extra time</option>
        <option value={25}>Extra time: 25%</option>
      </select>
    </label>
  );
}
