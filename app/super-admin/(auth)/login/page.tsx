"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { loginFailureMessage, useAuth } from "@/lib/auth-context";

export default function SuperAdminLoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const result = login(email, password, "super_admin");
      setLoading(false);
      if (result.ok) {
        router.push("/super-admin");
      } else {
        setError(loginFailureMessage(result));
      }
    }, 400);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-mist dark:bg-ink px-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <GlassSeal size={72} glowing={false} />
          <h1 className="font-display font-medium text-xl mt-4">Kinbridge Super Admin</h1>
          <p className="text-sm text-ink/60 dark:text-mist/60">Platform operations</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-panel p-6 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1.5">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
              autoComplete="current-password"
            />
          </div>
          {error && <p role="alert" className="text-sm text-ember">{error}</p>}
          <Button type="submit" size="lg" loading={loading} className="w-full">
            Log in
          </Button>
        </form>

        <p className="text-xs text-ink/50 dark:text-mist/50 text-center mt-4">
          Demo mode — owner@kinbridge.example / demo1234
        </p>
        <p className="text-sm text-marigold text-center mt-2">
          <a
            href="/auth/reset?type=super-admin"
            className="underline hover:text-ember"
          >
            Forgot password?
          </a>
        </p>
      </div>
    </div>
  );
}
