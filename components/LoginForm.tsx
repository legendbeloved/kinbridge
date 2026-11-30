"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { loginFailureMessage, useAuth, type Role } from "@/lib/auth-context";

export interface LoginFormProps {
  roleLabel: string;
  expectedRole: Role;
  redirectPath: string;
  demoEmail: string;
  demoHint: string;
}

export function LoginForm({
  roleLabel,
  expectedRole,
  redirectPath,
  demoEmail,
  demoHint,
}: LoginFormProps) {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const result = login(email, password, expectedRole);
      setLoading(false);
      if (result.ok) {
        router.push(redirectPath);
      } else {
        setError(loginFailureMessage(result));
      }
    }, 400);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-mist dark:bg-ink px-6">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <h1 className="font-display font-semibold text-3xl text-ink dark:text-mist mb-2">
            Welcome back.
          </h1>
          <p className="text-sm text-ink/50 dark:text-mist/50">
            Log in with the credentials provided by {roleLabel}.
          </p>
        </div>

        {/* Form card */}
        <form onSubmit={handleSubmit} className="glass-panel p-8 space-y-6">
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-ink/60 dark:text-mist/50 mb-2 uppercase tracking-wider">
              Work email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 px-4 rounded-lg border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold transition-colors"
              autoComplete="email"
              placeholder="you@company.com"
              required
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label htmlFor="password" className="block text-xs font-medium text-ink/60 dark:text-mist/50 mb-2 uppercase tracking-wider">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold transition-colors"
                autoComplete="current-password"
                required
              />
            </div>
            <a
              href="/auth/reset"
              className="text-xs text-marigold hover:text-ember underline"
            >
              Forgot?
            </a>
          </div>

          <div className="flex items-center gap-3">
            <input
              id="remember"
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 rounded border-ink/20 dark:border-mist/20 text-marigold focus:ring-marigold bg-transparent transition-colors"
            />
            <label htmlFor="remember" className="text-xs text-ink/60 dark:text-mist/50 cursor-pointer select-none">
              Keep me signed in
            </label>
          </div>

          {error && (
            <p role="alert" className="text-sm text-ember bg-ember/10 px-3 py-2 rounded-lg border border-ember/20">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" loading={loading} className="w-full">
            Log in
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-ink/20 dark:border-mist/10"></span>
            <span className="px-2 text-xs text-ink/40 dark:text-mist/40 bg-mist dark:bg-ink">
              OR
            </span>
          </div>
        </div>

        {/* Demo mode hint */}
        <div className="bg-marigold/5 p-4 rounded-lg border border-marigold/10">
          <p className="text-xs text-marigold/90 font-medium mb-1">
            Demo mode — {demoEmail}
          </p>
          <p className="text-xs text-marigold/70">
            Password: {demoHint}
          </p>
        </div>

        <p className="text-xs text-ink/50 dark:text-mist/50 text-center mt-4">
          <a
            href="/auth/reset"
            className="text-marigold hover:text-ember underline"
          >
            Forgot password?
          </a>
        </p>
      </div>
    </div>
  );
}
