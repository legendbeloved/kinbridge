export type AdmissionStep = "received" | "review" | "documents" | "offered" | "enrolled";

export type AdmissionApplication = {
  ref: string;
  childName: string;
  grade: string;
  phone: string;
  step: AdmissionStep;
  submittedAt: string;
};

const KEY = "kinbridge_admissions";

export const ADMISSION_STEPS: { id: AdmissionStep; label: string; detail: string }[] = [
  { id: "received", label: "Received", detail: "The office has your application." },
  { id: "review", label: "Under review", detail: "A staff member is reading it." },
  { id: "documents", label: "Documents needed", detail: "Birth certificate and a photo, when asked." },
  { id: "offered", label: "Offered", detail: "A place has been offered." },
  { id: "enrolled", label: "Enrolled", detail: "The child is on the school roll." },
];

export function readApplications(): AdmissionApplication[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveApplication(app: AdmissionApplication) {
  const next = [app, ...readApplications().filter((item) => item.ref !== app.ref)];
  window.localStorage.setItem(KEY, JSON.stringify(next));
}

export function updateApplicationStep(ref: string, step: AdmissionStep) {
  const next = readApplications().map((item) => (item.ref === ref ? { ...item, step } : item));
  window.localStorage.setItem(KEY, JSON.stringify(next));
}

export function findApplication(ref: string) {
  return readApplications().find((item) => item.ref.toLowerCase() === ref.trim().toLowerCase()) ?? null;
}
