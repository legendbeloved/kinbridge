"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const nextErrors: Record<string, string> = {};

    if (!name) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (message.length < 10) nextErrors.message = "Say a little more — at least 10 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 600);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-16 grid md:grid-cols-2 gap-8 md:gap-12">
      <div>
        <h1 className="font-display font-semibold text-3xl mb-4">Get in touch</h1>
        <p className="text-ink/70 dark:text-mist/70 mb-8">
          For admissions questions, use the form or drop by the office — we&apos;re usually
          quickest to respond on WhatsApp.
        </p>
        <div className="glass-panel p-6 space-y-3 text-sm">
          <div>
            <p className="text-ink/50 dark:text-mist/50 text-xs mb-0.5">Address</p>
            <p>14 Lakeview Road, near Central Park, Bengaluru 560034</p>
          </div>
          <div>
            <p className="text-ink/50 dark:text-mist/50 text-xs mb-0.5">Phone</p>
            <p>+91 80 4012 3456</p>
          </div>
          <div>
            <p className="text-ink/50 dark:text-mist/50 text-xs mb-0.5">Email</p>
            <p>office@kinbridgedemoschool.example</p>
          </div>
          <div>
            <p className="text-ink/50 dark:text-mist/50 text-xs mb-0.5">Office hours</p>
            <p>Mon–Sat, 8:00 AM – 3:30 PM</p>
          </div>
        </div>
      </div>

      <div>
        {sent ? (
          <div className="glass-panel p-6">
            <p className="font-display font-medium text-lg mb-2">Message sent.</p>
            <p className="text-sm text-ink/70 dark:text-mist/70">
              The office typically replies within one working day.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1.5">Your name</label>
              <input id="name" name="name" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
              {errors.name && <p role="alert" className="text-xs text-ember mt-1.5">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
              <input id="email" name="email" type="email" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
              {errors.email && <p role="alert" className="text-xs text-ember mt-1.5">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
              <textarea id="message" name="message" rows={5} className="w-full px-4 py-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
              {errors.message && <p role="alert" className="text-xs text-ember mt-1.5">{errors.message}</p>}
            </div>
            <Button type="submit" size="lg" loading={sending} className="w-full">Send message</Button>
          </form>
        )}
      </div>
    </div>
  );
}
