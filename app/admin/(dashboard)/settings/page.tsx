"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";

type Tab = "website" | "whatsapp" | "email" | "payments";

const tabs: { id: Tab; label: string }[] = [
  { id: "website", label: "Website" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "email", label: "Email" },
  { id: "payments", label: "Payment Gateway" },
];

function StatusBadge({ connected }: { connected: boolean }) {
  return (
    <span className={`text-xs px-2.5 py-1 rounded-full ${connected ? "bg-sage/20 text-sage dark:text-sageDark" : "bg-ink/10 dark:bg-mist/10 text-ink/50 dark:text-mist/50"}`}>
      {connected ? "Connected" : "Not connected"}
    </span>
  );
}

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("website");

  const [website, setWebsite] = useState({
    name: "Kinbridge Demo School",
    tagline: "Kin, kept in the loop.",
    email: "office@kinbridgedemoschool.example",
    phone: "+91 80 4012 3456",
    address: "14 Lakeview Road, near Central Park, Bengaluru 560034",
  });
  const [websiteSaved, setWebsiteSaved] = useState(false);

  const [whatsapp, setWhatsapp] = useState({ phoneNumberId: "", accessToken: "" });
  const [email, setEmail] = useState({ provider: "Resend", apiKey: "", fromAddress: "" });
  const [payments, setPayments] = useState({ keyId: "", keySecret: "", mode: "test" });

  function handleWebsiteSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setWebsiteSaved(true);
    setTimeout(() => setWebsiteSaved(false), 2000);
  }

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Settings</h1>

      <div className="flex gap-1.5 mb-6 border-b border-ink/10 dark:border-mist/10 pb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`text-sm px-3 py-1.5 rounded-full transition-colors ${
              tab === t.id ? "bg-marigold/15 text-marigold font-medium" : "text-ink/60 dark:text-mist/60 hover:bg-ink/5 dark:hover:bg-mist/10"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "website" && (
        <form onSubmit={handleWebsiteSave} className="glass-panel p-5 space-y-4">
          <p className="text-xs text-ink/50 dark:text-mist/50">
            Feeds the public site&apos;s About and Contact pages — no external account needed.
          </p>
          <div>
            <label className="block text-sm font-medium mb-1.5">School name</label>
            <input value={website.name} onChange={(e) => setWebsite({ ...website, name: e.target.value })} className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Tagline</label>
            <input value={website.tagline} onChange={(e) => setWebsite({ ...website, tagline: e.target.value })} className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1.5">Contact email</label>
              <input value={website.email} onChange={(e) => setWebsite({ ...website, email: e.target.value })} className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Contact phone</label>
              <input value={website.phone} onChange={(e) => setWebsite({ ...website, phone: e.target.value })} className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Address</label>
            <textarea value={website.address} onChange={(e) => setWebsite({ ...website, address: e.target.value })} rows={2} className="w-full px-3 py-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" size="sm">Save</Button>
            {websiteSaved && <span className="text-xs text-sage dark:text-sageDark">Saved.</span>}
          </div>
        </form>
      )}

      {tab === "whatsapp" && (
        <div className="glass-panel p-5 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-ink/50 dark:text-mist/50 max-w-[75%]">
              Needs a Meta Business-verified WhatsApp Business API number, usually through a BSP
              (Twilio, Gupshup, 360dialog). Saving here stores the configuration for when that
              exists — it doesn&apos;t create the account for you.
            </p>
            <StatusBadge connected={!!whatsapp.phoneNumberId && !!whatsapp.accessToken} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Phone number ID</label>
            <input value={whatsapp.phoneNumberId} onChange={(e) => setWhatsapp({ ...whatsapp, phoneNumberId: e.target.value })} placeholder="From your Meta Business account" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Access token</label>
            <input type="password" value={whatsapp.accessToken} onChange={(e) => setWhatsapp({ ...whatsapp, accessToken: e.target.value })} placeholder="••••••••" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <Button size="sm">Save</Button>
        </div>
      )}

      {tab === "email" && (
        <div className="glass-panel p-5 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-ink/50 dark:text-mist/50 max-w-[75%]">
              Needs an account with a transactional email provider. Saving here stores the
              configuration for when that exists.
            </p>
            <StatusBadge connected={!!email.apiKey && !!email.fromAddress} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Provider</label>
            <select value={email.provider} onChange={(e) => setEmail({ ...email, provider: e.target.value })} className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              <option>Resend</option>
              <option>SendGrid</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">API key</label>
            <input type="password" value={email.apiKey} onChange={(e) => setEmail({ ...email, apiKey: e.target.value })} placeholder="••••••••" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">From address</label>
            <input value={email.fromAddress} onChange={(e) => setEmail({ ...email, fromAddress: e.target.value })} placeholder="office@yourschool.example" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <Button size="sm">Save</Button>
        </div>
      )}

      {tab === "payments" && (
        <div className="glass-panel p-5 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-ink/50 dark:text-mist/50 max-w-[75%]">
              Needs a Razorpay account with business KYC completed. Test-mode keys let you try the
              fee-payment flow end to end before going live.
            </p>
            <StatusBadge connected={!!payments.keyId && !!payments.keySecret} />
          </div>
          <div className="flex gap-1.5">
            {(["test", "live"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setPayments({ ...payments, mode: m })}
                className={`text-xs px-3 py-1 rounded-full capitalize ${payments.mode === m ? "bg-marigold/20 text-marigold font-medium" : "text-ink/50 dark:text-mist/50 hover:bg-ink/5 dark:hover:bg-mist/10"}`}
              >
                {m} mode
              </button>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Key ID</label>
            <input value={payments.keyId} onChange={(e) => setPayments({ ...payments, keyId: e.target.value })} placeholder={payments.mode === "test" ? "rzp_test_..." : "rzp_live_..."} className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Key secret</label>
            <input type="password" value={payments.keySecret} onChange={(e) => setPayments({ ...payments, keySecret: e.target.value })} placeholder="••••••••" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <Button size="sm">Save</Button>
        </div>
      )}
    </div>
  );
}
