export type StoredDocument = {
  id: string;
  studentId: string;
  studentName: string;
  docType: string;
  issuedAt: string;
  qrToken: string;
};

const STORAGE_KEY = "kinbridge_issued_documents";

export function readIssuedDocuments(): StoredDocument[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveIssuedDocument(doc: StoredDocument) {
  const next = [doc, ...readIssuedDocuments().filter((item) => item.qrToken !== doc.qrToken)];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function findIssuedDocument(token: string): StoredDocument | null {
  return readIssuedDocuments().find((doc) => doc.qrToken === token.trim()) ?? null;
}
