import { demoNotices } from "@/lib/demo-data";

export default function NoticesPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-3xl mb-2">Notice board</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-10">
        Every notice posted here also goes out on WhatsApp and email to the families it concerns.
      </p>
      <ul className="space-y-8">
        {demoNotices.map((n) => (
          <li
            key={n.title}
            className={`glass-panel p-6 ${n.urgent ? "border-ember/50 bg-ember/5" : ""}`}
          >
            <div className="flex items-center gap-2 mb-2">
              {n.urgent && (
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-ember text-white">URGENT</span>
              )}
              <p className="font-mono text-xs text-bridgewater dark:text-bridgewaterDark">{n.date}</p>
            </div>
            <h2 className="font-display font-medium text-lg mb-2">{n.title}</h2>
            <p className="text-sm text-ink/70 dark:text-mist/70">{n.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
