"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { loginFailureMessage, useAuth } from "@/lib/auth-context";

interface LoginShellProps {
  role: "teacher" | "student" | "parent" | "school_admin" | "super_admin";
  title: string;
  subtitle: string;
  redirectPath: string;
  demoEmail: string;
  demoPassword: string;
  resetType: string;
}

export function LoginShell({
  role,
  title,
  subtitle,
  redirectPath,
  demoEmail,
  demoPassword,
  resetType,
}: LoginShellProps) {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const result = login(email, password, role);
      setLoading(false);
      if (result.ok) {
        router.push(redirectPath);
      } else {
        setError(loginFailureMessage(result));
      }
    }, 400);
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-mist dark:bg-ink">
      {/* Left panel — login form */}
      <div className="w-full lg:max-w-[32rem] flex-1 bg-bridgewater dark:bg-ink p-6 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden flex flex-col justify-center">
        <div className="relative z-10 flex flex-col items-start w-full max-w-md mx-auto lg:mx-0">
          <div className="flex items-center gap-2 mb-6 sm:mb-8">
            <GlassSeal size={40} glowing={false} />
            <span className="font-display font-semibold text-mist text-lg">kinbridge</span>
          </div>

          <h1 className="font-display font-semibold text-2xl sm:text-4xl text-mist mb-2 sm:mb-3 tracking-tight">
            {title || "Welcome back."}
          </h1>
          <p className="text-mist/75 text-sm mb-8 sm:mb-10 max-w-sm">
            {subtitle}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5 w-full">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-xs font-medium text-mist/90 uppercase tracking-wider">
                Work email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3 py-2 rounded-lg border border-mist/30 dark:border-mist/20 bg-mist/15 dark:bg-mist/10 text-mist placeholder:text-mist/50 focus:outline-none focus:ring-2 focus:ring-marigold transition-all text-sm"
                placeholder="you@school.example"
                autoComplete="email"
                required
              />
            </div>

            <div className="space-y-2 w-full">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="password" className="text-xs font-medium text-mist/90 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => router.push(`/auth/reset?type=${resetType}`)}
                  className="text-xs text-marigold hover:text-marigold/80 underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative w-full">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-3 py-2 rounded-lg border border-mist/30 dark:border-mist/20 bg-mist/15 dark:bg-mist/10 text-mist placeholder:text-mist/50 focus:outline-none focus:ring-2 focus:ring-marigold transition-all pr-14 text-sm"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-mist/70 hover:text-mist transition-colors py-1 px-1.5"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                id="keep-signed-in"
                type="checkbox"
                checked={keepSignedIn}
                onChange={() => setKeepSignedIn(!keepSignedIn)}
                className="w-4 h-4 rounded border-mist/40 dark:border-mist/20 text-marigold focus:ring-marigold bg-mist/20 dark:bg-mist/10"
              />
              <label htmlFor="keep-signed-in" className="text-xs text-mist/80">
                Keep me signed in
              </label>
            </div>

            {error && (
              <p role="alert" className="text-sm text-white bg-ember/90 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              loading={loading}
              className="w-full flex justify-center"
            >
              Log in →
            </Button>
          </form>

          <div className="mt-8 sm:mt-10 pt-6 border-t border-mist/20 dark:border-mist/10 w-full">
            <p className="text-xs text-mist/75 text-center">
              Don&apos;t have a login yet?{" "}
              <a href="/admissions" className="text-marigold hover:text-marigold/80 underline">
                Request access
              </a>
            </p>
          </div>

          <p className="text-[11px] text-mist/60 text-center w-full mt-6 break-all">
            Demo mode — {demoEmail} / {demoPassword}
          </p>
        </div>
      </div>

      {/* Right panel — branded gradient (desktop split-screen) */}
      <div className="hidden lg:flex flex-1 relative">
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-bridgewater via-sage/60 to-bridgewaterDark dark:from-ink dark:via-bridgewater/40 dark:to-bridgewaterDark" />
        <div className="absolute inset-0 bg-ink/20 dark:bg-ink/40" />
        <div className="relative z-10 w-full flex items-end justify-center p-8">
          <div className="text-center text-mist/80">
            <span className="font-display font-semibold text-xl">kinbridge</span>
            <p className="text-xs mt-1 opacity-80">School Management Platform</p>
          </div>
        </div>
      </div>
    </div>
  );
}
