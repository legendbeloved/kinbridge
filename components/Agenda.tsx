"use client";

import Link from "next/link";

export type AgendaEvent = {
  id: string;
  when: string;
  title: string;
  detail: string;
  href?: string;
};

export function Agenda({ events, empty }: { events: AgendaEvent[]; empty: string }) {
  const days = new Map<string, AgendaEvent[]>();
  events.forEach((event) => {
    const list = days.get(event.when) ?? [];
    list.push(event);
    days.set(event.when, list);
  });

  if (events.length === 0) {
    return <p className="text-sm text-ink/60 dark:text-mist/60">{empty}</p>;
  }

  return (
    <div className="space-y-6">
      {Array.from(days.entries()).map(([when, items]) => (
        <section key={when}>
          <h2 className="font-mono text-xs text-bridgewater dark:text-bridgewaterDark mb-2">{when}</h2>
          <ul className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
            {items.map((item) => (
              <li key={item.id} className="p-4">
                {item.href ? (
                  <Link href={item.href} className="block hover:text-marigold">
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">{item.detail}</p>
                  </Link>
                ) : (
                  <>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">{item.detail}</p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
