"use client";

import { useState, useRef } from "react";
import { GlassSeal } from "@/components/GlassSeal";

type Step = 1 | 2 | 3 | 4;

const RECOVERY_CODES = [
  "K9P2-MX7Q-TR4N", "BV8J-LD3F-YC6W", "HG5A-NZ1E-QP9R",
  "WM4T-SK8U-FD2X", "CJ7Y-RB6L-AE3V", "PX1N-TH9G-MK5S",
  "ZQ8F-DW4C-YL7B", "NR3E-JV6P-BT2M",
];

export default function SecurityPage() {
  const [enabled, setEnabled] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [codeInputs, setCodeInputs] = useState(["", "", "", "", "", ""]);
  const [toast, setToast] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  function handleOTPInput(index: number, value: string) {
    if (!/^\d*$/.test(value)) return;
    const next = [...codeInputs];
    next[index] = value.slice(-1);
    setCodeInputs(next);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function downloadCodes() {
    const content = "Kinbridge 2FA Recovery Codes\n\n" + RECOVERY_CODES.join("\n") + "\n\nStore these codes safely. Each can only be used once.";
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kinbridge-recovery-codes.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  function confirmSetup() {
    setEnabled(true);
    showToast("Two-factor authentication enabled");
  }

  if (enabled) {
    return (
      <div className="max-w-lg space-y-6">
        <h1 className="page-title">Security</h1>
        <div className="glass-panel p-6 flex items-center gap-4 border-sage/40">
          <div className="p-3 rounded-full bg-sage/15">
            <svg className="w-6 h-6 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <p className="font-semibold">Two-factor authentication is enabled</p>
            <p className="text-sm text-ink/60 dark:text-mist/60 mt-0.5">Your account is protected with TOTP authentication</p>
          </div>
        </div>
        <button onClick={() => { setEnabled(false); setStep(1); setCodeInputs(["","","","","",""]); }} className="text-sm text-ember hover:underline">
          Disable 2FA
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="page-title">Security</h1>

      {/* Status card */}
      <div className="glass-panel p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold">Two-factor authentication</p>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-0.5">Not enabled — your account uses only a password</p>
        </div>
        <button
          onClick={() => setStep(1)}
          className="h-9 px-4 rounded-lg bg-bridgewater/10 text-bridgewater dark:text-bridgewaterDark text-sm font-semibold hover:bg-bridgewater/20 transition-colors shrink-0"
        >
          Enable 2FA
        </button>
      </div>

      {/* Step wizard */}
      {step >= 1 && (
        <div className="glass-panel p-4 sm:p-6 space-y-6 animate-slide-up">
          {/* Progress */}
          <div className="flex items-center gap-2">
            {([1, 2, 3, 4] as Step[]).map((s) => (
              <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${step >= s ? "bg-marigold" : "bg-ink/12 dark:bg-mist/12"}`} />
            ))}
          </div>
          <p className="text-xs text-ink/50 dark:text-mist/50 font-medium">Step {step} of 4</p>

          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-display font-semibold text-lg">Install an authenticator app</h2>
              <p className="text-sm text-ink/70 dark:text-mist/70">Use any TOTP app to scan the QR code on the next step.</p>
              <div className="flex flex-wrap gap-3">
                <span className="text-sm text-bridgewater dark:text-bridgewaterDark underline cursor-pointer">Google Authenticator</span>
                <span className="text-sm text-bridgewater dark:text-bridgewaterDark underline cursor-pointer">Authy</span>
                <span className="text-sm text-bridgewater dark:text-bridgewaterDark underline cursor-pointer">1Password</span>
              </div>
              <button onClick={() => setStep(2)} className="h-10 px-5 rounded-lg bg-marigold text-ink text-sm font-semibold hover:bg-marigold/90 transition-colors">
                Continue
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-display font-semibold text-lg">Scan the QR code</h2>
              <p className="text-sm text-ink/70 dark:text-mist/70">Open your authenticator app and scan this code to link your account.</p>
              {/* Fake QR code */}
              <div className="w-40 h-40 rounded-lg bg-white border-2 border-ink/15 p-2 flex items-center justify-center">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  {Array.from({ length: 11 }).map((_, row) =>
                    Array.from({ length: 11 }).map((_, col) => {
                      const on = (row + col + row * col) % 3 !== 0;
                      return on ? <rect key={`${row}-${col}`} x={col * 10 + 5} y={row * 10 + 5} width={8} height={8} fill="#16202C" /> : null;
                    })
                  )}
                </svg>
              </div>
              <p className="text-xs font-mono bg-ink/5 dark:bg-mist/5 p-2 rounded-lg text-ink/60 dark:text-mist/60 break-all">
                JBSWY3DPEHPK3PXP (demo key — not real)
              </p>
              <button onClick={() => setStep(3)} className="h-10 px-5 rounded-lg bg-marigold text-ink text-sm font-semibold hover:bg-marigold/90 transition-colors">
                I&apos;ve scanned it
              </button>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-display font-semibold text-lg">Enter the 6-digit code</h2>
              <p className="text-sm text-ink/70 dark:text-mist/70">Enter the code shown in your authenticator app to verify setup.</p>
              <div className="flex gap-1.5 sm:gap-2">
                {codeInputs.map((val, i) => (
                  <input
                    key={i}
                    ref={(el) => { inputRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOTPInput(i, e.target.value)}
                    className="flex-1 max-w-[2.75rem] h-12 sm:h-14 text-center text-lg sm:text-xl font-mono font-bold rounded-lg border-2 border-ink/15 dark:border-mist/15 bg-white/60 dark:bg-white/5 focus:outline-none focus:border-marigold transition-colors"
                  />
                ))}
              </div>
              <button
                onClick={() => setStep(4)}
                disabled={codeInputs.some((c) => !c)}
                className="h-10 px-5 rounded-lg bg-marigold text-ink text-sm font-semibold hover:bg-marigold/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Verify
              </button>
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-display font-semibold text-lg">Save your recovery codes</h2>
              <p className="text-sm text-ink/70 dark:text-mist/70">If you lose your phone, use one of these codes to sign in. Each code works once.</p>
              <div className="grid grid-cols-2 gap-2 p-4 bg-ink/4 dark:bg-mist/4 rounded-lg">
                {RECOVERY_CODES.map((code) => (
                  <span key={code} className="font-mono text-sm text-ink/80 dark:text-mist/80">{code}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={downloadCodes} className="h-10 px-4 rounded-lg border border-ink/15 dark:border-mist/15 text-sm font-medium hover:bg-ink/5 dark:hover:bg-mist/8 transition-colors">
                  Download codes
                </button>
                <button onClick={confirmSetup} className="h-10 px-5 rounded-lg bg-marigold text-ink text-sm font-semibold hover:bg-marigold/90 transition-colors">
                  I&apos;ve saved them — Enable 2FA
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 left-4 sm:left-auto z-50 glass-panel px-4 py-3 text-sm bg-mist dark:bg-ink animate-slide-up flex items-center gap-3">
          <span className="text-sage">✓</span> {toast}
        </div>
      )}
    </div>
  );
}
