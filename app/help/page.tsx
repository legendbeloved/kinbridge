"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { helpArticles, helpQuestions } from "@/lib/help-content";

export default function HelpCentrePage() {
  const [query, setQuery] = useState("");

  const needle = query.trim().toLowerCase();
  const questions = useMemo(() => {
    if (!needle) return helpQuestions;
    return helpQuestions.filter(
      (question) =>
        question.question.toLowerCase().includes(needle) || question.steps.join(" ").toLowerCase().includes(needle)
    );
  }, [needle]);
  const articles = useMemo(() => {
    if (!needle) return helpArticles;
    return helpArticles.filter(
      (article) => article.title.toLowerCase().includes(needle) || article.content.toLowerCase().includes(needle)
    );
  }, [needle]);

  return (
    <main className="mx-auto w-full max-w-3xl p-5 sm:p-8">
      <Link href="/" className="font-display font-medium text-lg">
        kinbridge
      </Link>
      <h1 className="font-display font-semibold text-3xl mt-6 mb-2">Help centre</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        Every task in one place. Inside the dashboard, the same answers appear next to the page you are on, and the
        Ask button answers questions about a specific child.
      </p>

      <label className="sr-only" htmlFor="help-search">Search help</label>
      <input
        id="help-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search a task or topic"
        className="w-full h-12 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent mb-8"
      />

      <section className="mb-10">
        <h2 className="font-display font-medium text-xl mb-4">How do I…</h2>
        {questions.length === 0 ? (
          <p className="text-sm text-ink/50 dark:text-mist/50">No task matches that search.</p>
        ) : (
          <div className="space-y-3">
            {questions.map((question) => (
              <details key={question.id} className="glass-panel p-4">
                <summary className="cursor-pointer font-medium">{question.question}</summary>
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
        <h2 className="font-display font-medium text-xl mb-4">Topics</h2>
        {articles.length === 0 ? (
          <p className="text-sm text-ink/50 dark:text-mist/50">No topic matches that search.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {articles.map((article) => (
              <div key={article.id} className="glass-panel p-4">
                <h3 className="font-medium mb-1">{article.title}</h3>
                <p className="text-sm text-ink/60 dark:text-mist/60">{article.content}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
