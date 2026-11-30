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
    <div className="min-h-screen w-full flex bg-mist dark:bg-ink">
      {/* Left panel — login form (dark Bridgewater/Sage background) */}
      <div className="flex-1 max-w-[32rem] bg-bridgeware/95 dark:bg-bridgewareDark/95 p-8 sm:p-12 md:p-16 relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-start max-w-md sm:max-w-lg">
          <div className="flex items-center gap-2 mb-8">
            <GlassSeal size={40} glowing={false} />
            <span className="font-display font-semibold text-mist text-lg">kinbridge</span>
          </div>

          <h1 className="font-display font-semibold text-3xl sm:text-4xl text-mist mb-3 tracking-tight">
            Welcome back.
          </h1>
          <p className="text-bridgewater/70 dark:text-bridgewareDark/70 text-sm mb-10 max-w-sm">
            {subtitle}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5 w-full">
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-medium text-mist/90 uppercase tracking-wider">
                Work email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 px-3 py-2 rounded-lg border border-mist/30 dark:border-mist/20 bg-mist/30 dark:bg-mist/10 text-mist dark:text-mist focus:outline-none focus:ring-2 focus:ring-marigold transition-all"
                placeholder="you@school.example"
                autoComplete="email"
                required
              />
            </div>

            <div className="flex items-center justify-between space-y-2 sm:space-y-0 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <label htmlFor="password" className="text-xs font-medium text-mist/90 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative w-full">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-10 px-3 py-2 rounded-lg border border-mist/30 dark:border-mist/20 bg-mist/30 dark:bg-mist/10 text-mist dark:text-mist focus:outline-none focus:ring-2 focus:ring-marigold transition-all pr-10"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-mist/60 hover:text-mist transition-colors"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => router.push(`/auth/reset?type=${resetType}`)}
                  className="text-xs text-marigold hover:text-marigold/80 underline"
                >
                  Forgot?
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                id="keep-signed-in"
                type="checkbox"
                checked={keepSignedIn}
                onChange={() => setKeepSignedIn(!keepSignedIn)}
                className="rounded border-mist/40 dark:border-mist/20 text-marigold focus:ring-marigold bg-mist/30 dark:bg-mist/10"
              />
              <label htmlFor="keep-signed-in" className="text-xs text-mist/80">
                Keep me signed in
              </label>
            </div>

            {error && (
              <p role="alert" className="text-sm text-ember bg-ember/10 px-3 py-2 rounded-lg">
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

          <div className="mt-10 pt-6 border-t border-mist/20 dark:border-mist/10">
            <p className="text-xs text-mist/70 text-center">
              Don&apos;t have a login yet?{" "}
              <a href="/admissions" className="text-marigold hover:text-marigold/80 underline">
                Request access
              </a>
            </p>
          </div>

          <p className="text-[10px] text-mist/50 text-center mt-8">
            Demo mode — {demoEmail} / {demoPassword}
          </p>
        </div>
      </div>

      {/* Right panel — branded gradient (Image 2 split-screen style) */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-bridgewater via-sage/60 to-bridgewareDark dark:from-bridgewareDark dark:via-bridgewater/80 dark:to-bridgewareDark"></div>
        <div className="absolute inset-0 bg-ink/30 dark:bg-mist/30" />
        <div className="absolute inset-0 flex items-end justify-center p-8">
          <div className="text-center text-mist/60 dark:text-mist/40">
            <span className="font-display font-semibold text-xl">kinbridge</span>
            <p className="text-xs mt-1 opacity-80">School Management Platform</p>
          </div>
        </div>
      </div>
    </div>
  );
}
