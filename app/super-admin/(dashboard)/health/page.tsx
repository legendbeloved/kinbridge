"use client";

import { useState } from "react";
import { useEffect } from "react";

const HEALTH_METRICS = [
  { id: "db", label: "Database", status: "healthy" as const, metric: "12ms avg", detail: "Connected · 37 tables", sparkPoints: [3, 8, 5, 12, 7, 11, 9, 14, 10, 12, 8, 12] },
  { id: "storage", label: "Storage", status: "healthy" as const, metric: "2.3 GB / 10 GB", detail: "23% used", sparkPoints: [10, 12, 15, 18, 20, 21, 22, 22, 23, 23, 23, 23] },
  { id: "functions", label: "Edge Functions", status: "healthy" as const, metric: "9 / 9 healthy", detail: "Last deploy: 2 days ago", sparkPoints: [9, 9, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9] },
  { id: "email", label: "Email Delivery", status: "warning" as const, metric: "94% delivery", detail: "3 bounces today", sparkPoints: [99, 100, 97, 100, 99, 95, 98, 100, 94, 96, 94, 94] },
  { id: "whatsapp", label: "WhatsApp API", status: "healthy" as const, metric: "Connected", detail: "Meta Business API · Active", sparkPoints: [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1] },
  { id: "sessions", label: "Active Sessions", status: "info" as const, metric: "47 active", detail: "Across 5 schools", sparkPoints: [32, 38, 41, 35, 29, 44, 50, 47, 43, 46, 48, 47] },
];

const RECENT_ERRORS = [
  { id: 1, time: "2026-11-24 14:32", fn: "mark-attendance-bulk", error: "Timeout (502) — resolved automatically", resolved: true },
  { id: 2, time: "2026-11-24 11:08", fn: "send-notification", error: "WhatsApp rate limit hit — retried after 60s", resolved: true },
  { id: 3, time: "2026-11-23 16:44", fn: "generate-document", error: "Storage quota warning at 80% — cleared old cache", resolved: true },
  { id: 4, time: "2026-11-23 09:15", fn: "process-payment-webhook", error: "Signature mismatch — invalid test payload, ignored", resolved: true },
  { id: 5, time: "2026-11-22 13:21", fn: "ai-report-summary", error: "Gemini API 503 — fell back to cached response", resolved: true },
];

function Sparkline({ points, color }: { points: number[]; color: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const W = 80, H = 24, PAD = 2;
  const pts = points.map((v, i) => {
    const x = PAD + (i / (points.length - 1)) * (W - PAD * 2);
    const y = PAD + (1 - (v - min) / range) * (H - PAD * 2);
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={W} height={H} className="shrink-0">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StatusDot({ status }: { status: "healthy" | "warning" | "info" }) {
  const colors = { healthy: "bg-sage", warning: "bg-marigold animate-pulse-ring", info: "bg-bridgewater" };
  return <span className={`status-dot ${colors[status]}`} />;
}

export default function HealthPage() {
  const [lastRefresh, setLastRefresh] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setLastRefresh(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Platform Health</h1>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">
            Live status across all infrastructure · Last refreshed {lastRefresh.toLocaleTimeString()}
          </p>
        </div>
        <button onClick={() => setLastRefresh(new Date())} className="h-9 px-4 rounded-lg border border-ink/15 dark:border-mist/15 text-sm font-medium hover:bg-ink/5 dark:hover:bg-mist/8 transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>

      {/* Status grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {HEALTH_METRICS.map((m) => (
          <div key={m.id} className={`glass-panel p-5 ${m.status === "warning" ? "border-marigold/40" : m.status === "info" ? "border-bridgewater/30" : ""}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <StatusDot status={m.status} />
                <span className="text-sm font-semibold">{m.label}</span>
              </div>
              <Sparkline points={m.sparkPoints} color={m.status === "healthy" ? "#6B8F71" : m.status === "warning" ? "#E9A23B" : "#2A6F73"} />
            </div>
            <p className="font-display font-bold text-xl">{m.metric}</p>
            <p className="text-xs text-ink/55 dark:text-mist/55 mt-1">{m.detail}</p>
          </div>
        ))}
      </div>

      {/* Recent errors */}
      <div className="glass-panel overflow-x-auto">
        <div className="px-6 py-4 border-b border-ink/8 dark:border-mist/8">
          <h2 className="font-display font-semibold text-base">Recent Issues</h2>
          <p className="text-sm text-ink/55 dark:text-mist/55 mt-0.5">Last 5 errors — all resolved</p>
        </div>
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="border-b border-ink/5 dark:border-mist/5">
              {["Time", "Function", "Error", "Status"].map((h) => (
                <th key={h} className="text-left px-6 py-3 section-label">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RECENT_ERRORS.map((err) => (
              <tr key={err.id} className="border-b border-ink/4 dark:border-mist/4 hover:bg-ink/2 dark:hover:bg-mist/3 transition-colors">
                <td className="px-6 py-3 font-mono text-xs text-ink/55 dark:text-mist/55 whitespace-nowrap">{err.time}</td>
                <td className="px-6 py-3 font-mono text-xs text-bridgewater dark:text-bridgewaterDark">{err.fn}</td>
                <td className="px-6 py-3 text-ink/70 dark:text-mist/70 max-w-xs">{err.error}</td>
                <td className="px-6 py-3">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-sage/15 text-sage font-semibold uppercase tracking-wide">Resolved</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
