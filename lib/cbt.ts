export type CbtQuestion = {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  answer: number;
};

export type CbtPaper = {
  id: string;
  title: string;
  subject: string;
  className: string;
  durationMinutes: number;
  opensOn: string;
  questions: CbtQuestion[];
};

export type CbtAttempt = {
  id: string;
  paperId: string;
  studentId: string;
  answers: Array<number | null>;
  score: number;
  max: number;
  submittedAt: string;
  released?: boolean;
};

export type CbtDraft = {
  paperId: string;
  studentId: string;
  practice: boolean;
  answers: Array<number | null>;
  flagged: number[];
  index: number;
  startedAt: string;
};

export type ReleaseMode = "immediate" | "hold";

const STORAGE_KEY = "kinbridge_cbt_attempts";
const DRAFT_KEY = "kinbridge_cbt_drafts";
const RELEASE_KEY = "kinbridge_cbt_release";
const EXTRA_KEY = "kinbridge_cbt_extra";

export const cbtPapers: CbtPaper[] = [
  {
    id: "cbt-g8-math",
    title: "Grade 8 mathematics check",
    subject: "Mathematics",
    className: "Grade 8",
    durationMinutes: 10,
    opensOn: "9 Nov 2026",
    questions: [
      {
        id: "q1",
        prompt: "What is 7 Ã— 8?",
        options: ["54", "56", "64", "48"],
        answer: 1,
      },
      {
        id: "q2",
        prompt: "The angles inside a triangle add up to",
        options: ["90Â°", "180Â°", "270Â°", "360Â°"],
        answer: 1,
      },
      {
        id: "q3",
        prompt: "What is 1/2 + 1/4?",
        options: ["1/6", "2/6", "3/4", "2/4"],
        answer: 2,
      },
      {
        id: "q4",
        prompt: "What is the square root of 81?",
        options: ["8", "9", "18", "27"],
        answer: 1,
      },
      {
        id: "q5",
        prompt: "What is 15% of 200?",
        options: ["15", "20", "30", "35"],
        answer: 2,
      },
    ],
  },
  {
    id: "cbt-g6-math",
    title: "Grade 6 number sense check",
    subject: "Mathematics",
    className: "Grade 6",
    durationMinutes: 8,
    opensOn: "9 Nov 2026",
    questions: [
      {
        id: "q1",
        prompt: "Which number is even?",
        options: ["17", "21", "24", "35"],
        answer: 2,
      },
      {
        id: "q2",
        prompt: "What is 9 + 6?",
        options: ["14", "15", "16", "17"],
        answer: 1,
      },
      {
        id: "q3",
        prompt: "How many sides does a hexagon have?",
        options: ["5", "6", "7", "8"],
        answer: 1,
      },
    ],
  },
];

export function papersForClass(className: string) {
  return cbtPapers.filter((paper) => paper.className === className);
}

export function findPaper(id: string) {
  return cbtPapers.find((paper) => paper.id === id) ?? null;
}

export function scoreAttempt(paper: CbtPaper, answers: Array<number | null>) {
  const score = paper.questions.reduce((total, question, index) => {
    return answers[index] === question.answer ? total + 1 : total;
  }, 0);
  return { score, max: paper.questions.length };
}

export function readAttempts(): CbtAttempt[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is CbtAttempt => {
      if (!item || typeof item !== "object") return false;
      const attempt = item as Partial<CbtAttempt>;
      return typeof attempt.paperId === "string" && typeof attempt.studentId === "string" && typeof attempt.score === "number";
    });
  } catch {
    return [];
  }
}

export function attemptFor(studentId: string, paperId: string) {
  return readAttempts().find((attempt) => attempt.studentId === studentId && attempt.paperId === paperId) ?? null;
}

export function saveAttempt(attempt: CbtAttempt) {
  const next = [
    attempt,
    ...readAttempts().filter((item) => !(item.studentId === attempt.studentId && item.paperId === attempt.paperId)),
  ];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function passed(attempt: Pick<CbtAttempt, "score" | "max">) {
  return attempt.max > 0 && attempt.score / attempt.max >= 0.5;
}

export function isReleased(attempt: CbtAttempt) {
  return attempt.released !== false;
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function readDrafts(): CbtDraft[] {
  const parsed = readJson<unknown>(DRAFT_KEY, []);
  return Array.isArray(parsed) ? parsed.filter((item): item is CbtDraft => {
    if (!item || typeof item !== "object") return false;
    const draft = item as Partial<CbtDraft>;
    return typeof draft.paperId === "string" && typeof draft.studentId === "string" && Array.isArray(draft.answers);
  }) : [];
}

export function draftFor(studentId: string, paperId: string, practice: boolean) {
  return readDrafts().find((draft) => draft.studentId === studentId && draft.paperId === paperId && draft.practice === practice) ?? null;
}

export function saveDraft(draft: CbtDraft) {
  const next = [draft, ...readDrafts().filter((item) => !(item.studentId === draft.studentId && item.paperId === draft.paperId && item.practice === draft.practice))];
  window.localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
}

export function clearDraft(studentId: string, paperId: string, practice: boolean) {
  const next = readDrafts().filter((item) => !(item.studentId === studentId && item.paperId === paperId && item.practice === practice));
  window.localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
}

export function readReleaseModes(): Record<string, ReleaseMode> {
  const parsed = readJson<Record<string, ReleaseMode>>(RELEASE_KEY, {});
  return parsed && typeof parsed === "object" ? parsed : {};
}

export function paperRelease(paperId: string): ReleaseMode {
  return readReleaseModes()[paperId] ?? "immediate";
}

export function setPaperRelease(paperId: string, mode: ReleaseMode) {
  const next = { ...readReleaseModes(), [paperId]: mode };
  window.localStorage.setItem(RELEASE_KEY, JSON.stringify(next));
}

export function releaseAttempt(studentId: string, paperId: string) {
  const next = readAttempts().map((attempt) => (
    attempt.studentId === studentId && attempt.paperId === paperId ? { ...attempt, released: true } : attempt
  ));
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function readExtraTime(): Record<string, number> {
  const parsed = readJson<Record<string, number>>(EXTRA_KEY, {});
  return parsed && typeof parsed === "object" ? parsed : {};
}

export function extraTimePercent(studentId: string) {
  const value = readExtraTime()[studentId];
  return value === 25 ? 25 : 0;
}

export function setExtraTime(studentId: string, percent: number) {
  const next = { ...readExtraTime(), [studentId]: percent === 25 ? 25 : 0 };
  window.localStorage.setItem(EXTRA_KEY, JSON.stringify(next));
}

export function allowanceSeconds(paper: CbtPaper, studentId: string) {
  return Math.round(paper.durationMinutes * 60 * (1 + extraTimePercent(studentId) / 100));
}

export function secondsLeft(startedAt: string, allowance: number, now = Date.now()) {
  const elapsed = Math.floor((now - new Date(startedAt).getTime()) / 1000);
  return Math.max(0, allowance - elapsed);
}

export function formatClock(seconds: number) {
  const safe = Math.max(0, seconds);
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}


// --- Extended types for question bank and paper editor ---
export type BankQuestion = CbtQuestion & {
  topic?: string;
  subject?: string;
  difficulty?: "easy" | "medium" | "hard";
  explanation?: string;
  tags?: string[];
};

export function readBank(): BankQuestion[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("kinbridge_cbt_bank");
    return raw ? (JSON.parse(raw) as BankQuestion[]) : [];
  } catch { return []; }
}

export function saveBank(questions: BankQuestion[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("kinbridge_cbt_bank", JSON.stringify(questions));
}

export type ExtendedCbtPaper = CbtPaper & {
  closesOn?: string;
  instructions?: string;
  shuffleQuestions?: boolean;
  shuffleOptions?: boolean;
  maxAttempts?: number;
  status?: "draft" | "published" | "closed";
};

export function savePaper(paper: ExtendedCbtPaper): void {
  if (typeof window === "undefined") return;
  const existing: ExtendedCbtPaper[] = JSON.parse(
    window.localStorage.getItem("kinbridge_cbt_papers_ext") ?? "[]"
  );
  const idx = existing.findIndex((p) => p.id === paper.id);
  if (idx >= 0) existing[idx] = paper; else existing.push(paper);
  window.localStorage.setItem("kinbridge_cbt_papers_ext", JSON.stringify(existing));
}
