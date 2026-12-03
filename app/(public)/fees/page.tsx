"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";

type FeeRecord = {
  studentName: string;
  className: string;
  feeName: string;
  amount: number;
  dueDate: string;
  status: "pending" | "paid";
};

const DEMO_ADMISSION = "KB2026-014";
const DEMO_DOB = "2016-03-12";
const DEMO_FEE: FeeRecord = {
  studentName: "Aisha Rahman",
  className: "Grade 8-A",
  feeName: "Term 2 Tuition Fee",
  amount: 18500,
  dueDate: "31 Jul 2026",
  status: "pending",
};

export default function FeesPage() {
  const [admissionNumber, setAdmissionNumber] = useState("");
  const [dob, setDob] = useState("");
  const [fee, setFee] = useState<FeeRecord | null>(null);
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const [paying, setPaying] = useState(false);

  function handleLookup(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setChecked(false);
    setPaid(false);
    setTimeout(() => {
      const match = admissionNumber.trim().toUpperCase() === DEMO_ADMISSION && dob === DEMO_DOB;
      setFee(match ? DEMO_FEE : null);
      setChecked(true);
      setLoading(false);
    }, 500);
  }

  function handlePay() {
    setPaying(true);
    // In production this opens Razorpay Checkout and confirms via process-payment-webhook.
    setTimeout(() => {
      setPaying(false);
      setPaid(true);
    }, 900);
  }

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-3xl mb-2">Pay fees online</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-8">
        Enter your child&apos;s admission number and date of birth to look up what&apos;s due —
        we ask for both so fee details stay between the school and the family.
      </p>

      <form onSubmit={handleLookup} className="space-y-4 mb-4">
        <div>
          <label htmlFor="admissionNumber" className="block text-sm font-medium mb-1.5">
            Admission number
          </label>
          <input
            id="admissionNumber"
            value={admissionNumber}
            onChange={(e) => setAdmissionNumber(e.target.value)}
            placeholder="e.g. KB2026-014"
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          />
        </div>
        <div>
          <label htmlFor="dob" className="block text-sm font-medium mb-1.5">
            Child&apos;s date of birth
          </label>
          <input
            id="dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          />
        </div>
        <Button type="submit" size="lg" loading={loading} className="w-full">
          Look up fees
        </Button>
      </form>

      <p className="text-xs text-ink/50 dark:text-mist/50 mb-8">
        Demo mode — try <span className="font-mono">{DEMO_ADMISSION}</span> with date of birth{" "}
        <span className="font-mono">12 Mar 2016</span>.
      </p>

      {checked && fee && !paid && (
        <div className="glass-panel p-6">
          <p className="text-sm text-ink/60 dark:text-mist/60 mb-1">
            {fee.studentName} · {fee.className}
          </p>
          <p className="font-display font-medium text-lg mb-1">{fee.feeName}</p>
          <p className="font-display font-semibold text-3xl text-marigold mb-1">
            ₹{fee.amount.toLocaleString("en-IN")}
          </p>
          <p className="text-xs text-ink/50 dark:text-mist/50 mb-5">Due {fee.dueDate}</p>
          <Button size="lg" loading={paying} onClick={handlePay} className="w-full">
            Pay now
          </Button>
        </div>
      )}

      {checked && !fee && (
        <div className="glass-panel p-6 border-ember/40">
          <p className="font-medium text-ember">No record matched those details.</p>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">
            Double-check the admission number and date of birth, or call the school office.
          </p>
        </div>
      )}

      {paid && (
        <div className="glass-panel p-5 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5">
          <GlassSeal size={64} label="Paid" />
          <div>
            <p className="font-display font-medium text-lg mb-1">Payment received.</p>
            <p className="text-sm text-ink/70 dark:text-mist/70">
              A receipt is generated automatically and sent to your WhatsApp and email.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
