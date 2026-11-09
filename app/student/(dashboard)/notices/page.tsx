import { demoNotices } from "@/lib/demo-data";

export default function StudentNoticesPage() {
  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Notices</h1>
      <ul className="space-y-4">
        {demoNotices.map((n) => (
          <li key={n.title} className={`glass-panel p-5 ${n.urgent ? "border-ember/50 bg-ember/5" : ""}`}>
            <div className="flex items-center gap-2 mb-1.5">
              {n.urgent && (
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-ember text-white">URGENT</span>
              )}
              <p className="font-mono text-xs text-bridgewater dark:text-bridgewaterDark">{n.date}</p>
            </div>
            <h2 className="font-medium mb-1">{n.title}</h2>
            <p className="text-sm text-ink/70 dark:text-mist/70">{n.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
