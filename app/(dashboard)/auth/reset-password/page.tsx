"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords don't match");
      setLoading(false);
      return;
    }

    // In a real app, this would verify the token and update the password
    // For demo mode, we'll just show success
    setLoading(false);
    setSuccess(true);

    // Redirect to login after 2 seconds
    setTimeout(() => {
      router.push("/login");
    }, 2000);
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="font-display font-semibold text-3xl mb-6">Reset Your Password</h1>

      {success ? (
        <div className="bg-marigold/10 p-6 rounded-lg mb-6">
          <h2 className="font-display font-medium text-lg mb-4">Password Reset Successful</h2>
          <p>Your password has been reset. You can now log in with your new password.</p>
          <p className="text-sm text-ink/60">You'll be redirected to the login page shortly...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full px-3 py-2 border border-ink/20 dark:border-mist/20 rounded-md focus:outline-none focus:ring-2 focus:ring-marigold"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={loading}
              className="w-full px-3 py-2 border border-ink/20 dark:border-mist/20 rounded-md focus:outline-none focus:ring-2 focus:ring-marigold"
              minLength={6}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              className="w-full px-3 py-2 border border-ink/20 dark:border-mist/20 rounded-md focus:outline-none focus:ring-2 focus:ring-marigold"
              minLength={6}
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
            disabled={loading}
            className="w-full py-3 bg-marigold text-ink font-medium rounded-md hover:bg-marigold/90 transition-colors"
          >
            {loading ? "Updating..." : "Reset Password"}
          </button>
        </form>
      )}
    </div>
  );
}