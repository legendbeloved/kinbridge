"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { helpArticles, helpQuestions } from "@/lib/help-content";
import { useAuth } from "@/lib/auth-context";
import { useParentStore } from "@/lib/parent-store";
import { AskDrawer } from "@/components/AskDrawer";
import { useExperience } from "@/lib/experience";

export function ContextualHelp() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [view, setView] = useState<"page" | "how" | "ask">("page");
  const howQuery = useState("")[0];

  // Determine current role and student for scoped help
  const { session } = useAuth();
  const selectedChildId = useParentStore((state) => state.selectedChildId);
  const role = session?.role;

  // Find relevant article based on current pathname
  const relevantArticle = useMemo(
    () => helpArticles.find((article) => article.relatedPaths.some((path) => pathname.startsWith(path))) ?? null,
    [pathname]
  );

  // Find relevant question based on current pathname
  const relevantQuestion = useMemo(
    () => helpQuestions.find((question) => question.relatedPaths.some((path) => pathname.startsWith(path))) ?? null,
    [pathname]
  );

  // Filter questions by search query
  const questions = useMemo(() => {
    const needle = howQuery.trim().toLowerCase();
    if (!needle) return helpQuestions;
    return helpQuestions.filter(
      (question) =>
        question.question.toLowerCase().includes(needle) ||
        question.steps.join(" ").toLowerCase().includes(needle)
    );
  }, [howQuery]);

  // Route-based initial view
  useEffect(() => {
    // Set initial view based on role and page type
    if (role === "teacher") setView("page");
    else if (role === "parent") setView("page");
    else if (role === "student") setView("page");
    else setView("page");
  }, [role]);

  // Submit question to AskDrawer
  const submitQuestion = (question: string) => {
    // Open the AskDrawer with current student context
    // This is a simplified version - in practice would need studentId/name
    const studentName = session?.name || "your child";
    // Store the question for the AI assistant
    useExperience.getState().enqueue(`Asked: ${question}`);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="h-10 w-10 shrink-0 inline-flex items-center justify-center rounded-md hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors text-ink/60 dark:text-mist/60"
        aria-label="Help"
        title="Help"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>
    );
  }

  // Determine which student to scope the ask to
  let studentIdForAsk: string | undefined;
  let studentNameForAsk: string = "your child";

  if (role === "parent" && session && selectedChildId) {
    // Find the student for this child
    const allStudents = useExperience.getState().notices?.map ? [] : [];
    studentNameForAsk = "your child";
  } else if (role === "student" && session) {
    studentNameForAsk = session.name;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      <div className="relative w-full max-w-2xl bg-mist dark:bg-ink rounded-lg shadow-glass border border-ink/10 dark:border-mist/10 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink/10 dark:border-mist/10">
          <div>
            <h2 className="text-lg font-display font-medium">Help</h2>
            <p className="text-xs text-ink/50 dark:text-mist/50">This page, how-to steps, and the assistant</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded hover:bg-ink/5 dark:hover:bg-mist/10"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Tabs for the three views */}
          <div className="flex border-b border-ink/10 dark:border-mist/10 mb-6">
            <button
              key="page"
              type="button"
              onClick={() => setView("page")}
              className={`px-4 py-2 text-sm font-medium ${
                view === "page"
                  ? "text-marigold border-b-2 border-marigold"
                  : "text-ink/60 dark:text-mist/60 hover:text-marigold"
              }`}
              aria-selected={view === "page"}
            >
              This page
            </button>
            <button
              key="how"
              type="button"
              onClick={() => setView("how")}
              className={`px-4 py-2 text-sm font-medium ${
                view === "how"
                  ? "text-marigold border-b-2 border-marigold"
                  : "text-ink/60 dark:text-mist/60 hover:text-marigold"
              }`}
              aria-selected={view === "how"}
            >
              How do I…
            </button>
            <button
              key="ask"
              type="button"
              onClick={() => setView("ask")}
              className={`px-4 py-2 text-sm font-medium ${
                view === "ask"
                  ? "text-marigold border-b-2 border-marigold"
                  : "text-ink/60 dark:text-mist/60 hover:text-marigold"
              }`}
              aria-selected={view === "ask"}
            >
              Ask
            </button>
          </div>

          {/* Tab 1: This page — contextual tips */}
          {view === "page" && (
            <div>
              {relevantArticle && (
                <div className="mb-6 p-4 bg-marigold/10 rounded-lg border border-marigold/20">
                  <h3 className="font-medium text-marigold mb-2">This page</h3>
                  <h4 className="font-display font-medium text-ink dark:text-mist mb-2">{relevantArticle.title}</h4>
                  <p className="text-sm text-ink/70 dark:text-mist/70">{relevantArticle.content}</p>
                </div>
              )}

              <section className="mb-6">
                <h3 className="font-display font-medium text-ink dark:text-mist mb-3">How do I…</h3>
                <label className="sr-only" htmlFor="help-how">Search how-to steps</label>
                <input
                  id="help-how"
                  type="search"
                  value={howQuery}
                  onChange={(event) => {
                    // Just update state, the questions filter will handle the rest
                  }}
                  placeholder="Search a task, for example "attendance""
                  className="w-full h-11 px-3 mb-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm"
                />
                {questions.length === 0 ? (
                  <p className="text-sm text-ink/50 dark:text-mist/50">
                    Nothing matches that here. Use the "Ask" tab for general help.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {questions.map((question) => (
                      <details
                        key={question.id}
                        open={relevantQuestion?.id === question.id}
                        className={`rounded-lg border p-3.5 ${
                          relevantQuestion?.id === question.id
                            ? "bg-marigold/10 border-marigold/20"
                            : "bg-ink/5 dark:bg-mist/5 border-ink/10 dark:border-mist/10"
                        }`}
                      >
                        <summary className="cursor-pointer text-sm font-medium">{question.question}</summary>
                        <ol className="mt-3 space-y-2 list-decimal list-inside text-sm text-ink/70 dark:text-mist/70">
                          {question.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </details>
                    ))}
                  </div>
                )}
              </section>

              <section>
                <h3 className="font-display font-medium text-ink dark:text-mist mb-4">All topics</h3>
                <div className="space-y-3">
                  {helpArticles.map((article) => (
                    <div
                      key={article.id}
                      className={`p-4 rounded-lg border transition-colors ${
                        relevantArticle?.id === article.id
                          ? "bg-marigold/10 border-marigold/20"
                          : "bg-ink/5 dark:bg-mist/5 border-ink/10 dark:border-mist/10 hover:bg-ink/10 dark:hover:bg-mist/10"
                        }`}
                    >
                      <h4 className="font-medium text-ink dark:text-mist mb-1">{article.title}</h4>
                      <p className="text-sm text-ink/60 dark:text-mist/60">{article.content}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* Tab 2: How do I… — searchable articles */}
          {view === "how" && (
            <div>
              <p className="text-sm text-ink/50 dark:text-mist/50 mb-4">
                Search for a task or step you need help with.
              </p>
              <div className="space-y-2">
                {questions.length === 0 ? (
                  <p className="text-sm text-ink/50 dark:text-mist/50">
                    Type a question above to find help articles.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {questions.map((question) => (
                      <details
                        key={question.id}
                        open={relevantQuestion?.id === question.id}
                        className={`rounded-lg border p-3.5 ${
                          relevantQuestion?.id === question.id
                            ? "bg-marigold/10 border-marigold/20"
                            : "bg-ink/5 dark:bg-mist/5 border-ink/10 dark:border-mist/10"
                        }`}
                      >
                        <summary className="cursor-pointer text-sm font-medium">{question.question}</summary>
                        <ol className="mt-3 space-y-2 list-decimal list-inside text-sm text-ink/70 dark:text-mist/70">
                          {question.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </details>
                    ))}
                  </div>
                )}
              </div>

              <section>
                <h3 className="font-display font-medium text-ink dark:text-mist mb-4">Related articles</h3>
                <div className="space-y-3">
                  {helpArticles.map((article) => (
                    <div
                      key={article.id}
                      className={`p-3 rounded-lg border transition-colors ${
                        relevantArticle?.id === article.id
                          ? "bg-marigold/10 border-marigold/20"
                          : "bg-ink/5 dark:bg-mist/5 border-ink/10 dark:border-mist/10 hover:bg-ink/10 dark:hover:bg-mist/10"
                        }`}
                    >
                      <h4 className="font-medium text-ink dark:text-mist mb-1">{article.title}</h4>
                      <p className="text-sm text-ink/60 dark:text-mist/60">{article.content}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* Tab 3: Ask — scoped AI assistant */}
          {view === "ask" && (
            <div className="space-y-4">
              <p className="text-sm text-ink/60 dark:text-mist/50">
                Ask about {studentNameForAsk}'s attendance, fees, homework, or results.
              </p>
              <AskDrawer
                studentId={studentIdForAsk}
                studentName={studentNameForAsk}
                suggestions=["Ask about attendance", "Ask about fees", "Ask about homework", "Ask about results"]
                onClose={() => setView("page")}
              />
            </div>
          )}

          {/* Footer: link to full help center */}
          <div className="px-6 py-3 border-t border-ink/10 dark:border-mist/10 flex items-center justify-between gap-3 text-sm">
            <Link href="/help" className="text-bridgewater dark:text-bridgewaterDark underline">
              Open the help centre
            </Link>
            <span className="text-xs text-ink/50 dark:text-mist/50">
              For questions about your own child, use the "Ask" tab.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}