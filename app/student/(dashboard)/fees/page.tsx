"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { demoStudents, demoFees, demoFeeInstallments, type FeeInstallment } from "@/lib/demo-data";

const STUDENT_ID = "s1";

export default function StudentFeesPage() {
  const student = demoStudents.find((s) => s.id === STUDENT_ID)!;
  const fee = demoFees[student.id];
  const installmentPlan = demoFeeInstallments[student.id];

  const [installments, setInstallments] = useState<FeeInstallment[] | undefined>(installmentPlan);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(fee?.status === "paid");

  function payInstallment(id: string) {
    setPayingId(id);
    setTimeout(() => {
      setInstallments((prev) => prev?.map((i) => (i.id === id ? { ...i, status: "paid" } : i)));
      setPayingId(null);
    }, 900);
  }

  function handlePay() {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setPaid(true);
    }, 900);
  }

  if (installments) {
    const paidSoFar = installments.filter((i) => i.status === "paid").reduce((sum, i) => sum + i.amount, 0);
    const total = installments.reduce((sum, i) => sum + i.amount, 0);
    return (
      <div className="max-w-lg">
        <h1 className="font-display font-semibold text-2xl mb-1">Fees</h1>
        <p className="text-ink/60 dark:text-mist/60 mb-6">
          {fee?.feeName} · ₹{paidSoFar.toLocaleString("en-IN")} of ₹{total.toLocaleString("en-IN")} paid, split into {installments[0]?.totalInstallments} installments.
        </p>

        <div className="space-y-3">
          {installments.map((inst) => (
            <div key={inst.id} className="glass-panel p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Installment {inst.installmentNumber} of {inst.totalInstallments}</p>
                <p className="text-xs text-ink/60 dark:text-mist/60">₹{inst.amount.toLocaleString("en-IN")} · due {inst.dueDate}</p>
              </div>
              {inst.status === "paid" ? (
                <span className="text-xs px-2.5 py-1 rounded-full bg-sage/20 text-sage dark:text-sageDark">Paid</span>
              ) : (
                <Button size="sm" loading={payingId === inst.id} onClick={() => payInstallment(inst.id)}>
                  Pay now
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!fee) {
    return <p className="text-sm text-ink/50 dark:text-mist/50">No fees on record.</p>;
  }

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-6">Fees</h1>

      {paid ? (
        <div className="glass-panel p-6 flex items-center gap-5">
          <GlassSeal size={64} label="Paid" />
          <div>
            <p className="font-display font-medium text-lg mb-1">{fee.feeName} — paid</p>
            <p className="text-sm text-ink/70 dark:text-mist/70">
              Receipt sent to your parent&apos;s WhatsApp and email.
            </p>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-6">
          <p className="text-sm text-ink/60 dark:text-mist/60 mb-1">{fee.feeName}</p>
          <p className="font-display font-semibold text-3xl text-marigold mb-1">
            ₹{fee.amount.toLocaleString("en-IN")}
          </p>
          <p className="text-xs text-ink/50 dark:text-mist/50 mb-5">Due {fee.dueDate}</p>
          <Button size="lg" loading={paying} onClick={handlePay} className="w-full">
            Pay now
          </Button>
        </div>
      )}
    </div>
  );
}
