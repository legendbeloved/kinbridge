"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ResetRequestPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    const result = await fetch("/api/auth/reset", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    }).then((res) => res.json());

    setSending(false);

    if (result.success) {
      setSuccess(true);
      // Auto-redirect after 3 seconds
      const timer = setTimeout(() => {
        router.push("/login");
      }, 3000);
      // Clean up timer on unmount
      return () => clearTimeout(timer);
    } else {
      setError(result.error || "Something went wrong");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="font-display font-semibold text-3xl mb-6">Reset Password</h1>

      {success ? (
        <div className="bg-marigold/10 p-6 rounded-lg mb-6">
          <h2 className="font-display font-medium text-lg mb-4">Check Your Email</h2>
          <p>We've sent a password reset link to <strong>{email}</strong>.</p>
          <p className="text-sm text-ink/60">If you don't see the email, check your spam folder.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={sending}
              className="w-full px-3 py-2 border border-ink/20 dark:border-mist/20 rounded-md focus:outline-none focus:ring-2 focus:ring-marigold"
              placeholder="your@email.com"
              required
            />
          </div>

          {error && (
            <div className="bg-ember/10 p-3 rounded-md mb-4 text-ember">
              <p className="font-medium">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 bg-marigold text-ink font-medium rounded-md hover:bg-marigold/90 transition-colors">
            {sending ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      )}
    </div>
  );
}