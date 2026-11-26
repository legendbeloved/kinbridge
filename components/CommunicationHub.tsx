"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useExperience } from "@/lib/experience";
import { demoNotices, demoNotifications, demoMessages, demoStudents, demoTeachers, type Message } from "@/lib/demo-data";
import { EmptyState } from "@/components/EmptyState";

type HubKind = "urgent" | "info" | "success";
type HubType = "notice" | "reminder" | "message";

type HubItem = {
  id: string;
  type: HubType;
  kind: HubKind;
  title: string;
  body: string;
  date: string;
  href: string;
  unread?: boolean;
};

const kindStyle: Record<HubKind, string> = {
  urgent: "bg-ember/15 text-ember",
  info: "bg-bridgewater/15 text-bridgewater dark:text-bridgewaterDark",
  success: "bg-sage/15 text-sage dark:text-sageDark",
};

const TYPE_LABEL: Record<HubType, string> = { notice: "Notices", reminder: "Reminders", message: "Messages" };

const NOTIF_KIND: Record<string, HubKind> = {
  fee_reminder: "urgent",
  attendance: "urgent",
  result: "success",
  homework: "info",
  general: "info",
};

export type CommunicationPaths = { fees: string; homework: string; results: string; attendance: string };

export type CommunicationHubProps = {
  paths: CommunicationPaths;
  noticesHref: string;
  /** When set, only reminders and threads about these students appear. Omit for the whole school. */
  studentIds?: string[];
  messagesHref?: string;
  description?: string;
};

/**
 * One inbox that gathers the three ways Kinbridge talks to a person: school
 * notices, reminders, and message threads. Channels and quiet hours are the
 * single place those preferences live, so the bell and the inbox agree.
 */
export function CommunicationHub({
  paths,
  noticesHref,
  studentIds,
  messagesHref,
  description,
}: CommunicationHubProps) {
  const channels = useExperience((state) => state.channels);
  const setChannel = useExperience((state) => state.setChannel);
  const quietHours = useExperience((state) => state.quietHours);
  const setQuietHours = useExperience((state) => state.setQuietHours);
  const [typeFilter, setTypeFilter] = useState<"all" | HubType>("all");

  const items = useMemo(() => {
    const scoped = (id: string) => !studentIds || studentIds.includes(id);
    const list: HubItem[] = [];

    demoNotices.forEach((notice, index) => {
      list.push({
        id: `notice-${index}`,
        type: "notice",
        kind: notice.urgent ? "urgent" : "info",
        title: notice.title,
        body: notice.body,
        date: notice.date,
        href: noticesHref,
      });
    });

    demoNotifications
      .filter((item) => scoped(item.studentId))
      .forEach((item) => {
        const kind = NOTIF_KIND[item.type] ?? "info";
        const href =
          item.type === "fee_reminder"
            ? paths.fees
            : item.type === "homework"
              ? paths.homework
              : item.type === "result"
                ? paths.results
                : item.type === "attendance"
                  ? paths.attendance
                  : noticesHref;
        list.push({ id: item.id, type: "reminder", kind, title: item.title, body: item.body, date: item.date, href, unread: !item.read });
      });

    if (messagesHref) {
      const threads = new Map<string, Message[]>();
      demoMessages
        .filter((message) => scoped(message.studentId))
        .forEach((message) => {
          const key = `${message.teacherId}-${message.studentId}`;
          threads.set(key, [...(threads.get(key) ?? []), message]);
        });
      threads.forEach((thread, key) => {
        const last = thread[thread.length - 1];
        if (!last) return;
        const teacher = demoTeachers.find((item) => item.id === last.teacherId);
        const student = demoStudents.find((item) => item.id === last.studentId);
        list.push({
          id: `thread-${key}`,
          type: "message",
          kind: "info",
          title: `${teacher?.name ?? "Teacher"} · re: ${student?.firstName ?? "student"}`,
          body: last.body,
          date: last.timestamp,
          href: messagesHref,
          unread: thread.some((message) => !message.read),
        });
      });
    }

    return list;
  }, [paths, noticesHref, studentIds, messagesHref]);

  const presentTypes = (["notice", "reminder", "message"] as HubType[]).filter(
    (type) => items.some((item) => item.type === type)
  );

  const onChannel = items.filter((item) => channels[item.kind]);
  const visible = onChannel.filter((item) => typeFilter === "all" || item.type === typeFilter);

  const quietActive = quietHours.enabled && quietHours.holdNonUrgent;
  const isHeld = (item: HubItem) => quietActive && item.type === "reminder" && item.kind !== "urgent";
  const held = visible.filter(isHeld);
  const main = visible
    .filter((item) => !isHeld(item))
    .sort((a, b) => Number(b.kind === "urgent") - Number(a.kind === "urgent"));

  const unread = visible.filter((item) => item.unread).length;

  function renderItem(item: HubItem) {
    return (
      <li key={item.id}>
        <Link href={item.href} className="glass-panel p-4 block">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded ${kindStyle[item.kind]}`}>
              {item.type === "message" ? "message" : item.kind}
            </span>
            <span className="text-xs font-mono text-ink/50 dark:text-mist/50">{item.date}</span>
            {item.unread && <span className="text-[10px] text-marigold">· unread</span>}
          </div>
          <p className="font-medium mt-1.5">{item.title}</p>
          <p className="text-sm text-ink/70 dark:text-mist/70 mt-1">{item.body}</p>
        </Link>
      </li>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-baseline gap-3 flex-wrap mb-2">
        <h1 className="font-display font-semibold text-2xl">Inbox</h1>
        {unread > 0 && <span className="text-sm text-marigold">{unread} unread</span>}
      </div>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-4">
        {description ?? "Notices, reminders, and conversations in one place."}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {(["all", ...presentTypes] as Array<"all" | HubType>).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setTypeFilter(value)}
            className={`h-10 px-4 rounded-full text-sm ${
              typeFilter === value ? "bg-marigold/20 text-marigold font-medium" : "border border-ink/15 dark:border-mist/15"
            }`}
          >
            {value === "all" ? "Everything" : TYPE_LABEL[value]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-xs text-ink/50 dark:text-mist/50">Channels</span>
        {(Object.keys(channels) as Array<keyof typeof channels>).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setChannel(key, !channels[key])}
            className={`text-xs min-h-8 px-2.5 rounded-full capitalize ${
              channels[key] ? kindStyle[key] : "border border-ink/15 dark:border-mist/15 text-ink/50 dark:text-mist/50"
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      <details className="glass-panel p-4 mb-5">
        <summary className="cursor-pointer text-sm font-medium">Quiet hours</summary>
        <div className="mt-3 space-y-2">
          <label className="flex items-center gap-3 min-h-11 text-sm">
            <input
              type="checkbox"
              checked={quietHours.enabled}
              onChange={(event) => setQuietHours({ enabled: event.target.checked })}
            />
            Hold non-urgent reminders overnight
          </label>
          {quietHours.enabled && (
            <>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <label className="flex items-center gap-2">
                  From
                  <input
                    type="time"
                    value={quietHours.from}
                    onChange={(event) => setQuietHours({ from: event.target.value })}
                    className="h-10 px-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent"
                  />
                </label>
                <label className="flex items-center gap-2">
                  To
                  <input
                    type="time"
                    value={quietHours.to}
                    onChange={(event) => setQuietHours({ to: event.target.value })}
                    className="h-10 px-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent"
                  />
                </label>
              </div>
              <label className="flex items-center gap-3 min-h-11 text-sm">
                <input
                  type="checkbox"
                  checked={quietHours.holdNonUrgent}
                  onChange={(event) => setQuietHours({ holdNonUrgent: event.target.checked })}
                />
                Keep non-urgent reminders out of the main feed until morning
              </label>
              <p className="text-xs text-ink/50 dark:text-mist/50">
                Urgent notices and messages always come through. Fee and attendance reminders wait until {quietHours.to}.
              </p>
            </>
          )}
        </div>
      </details>

      {visible.length === 0 ? (
        <EmptyState
          title="Nothing needs you right now"
          body={onChannel.length > 0 ? "That channel is turned off — switch it back on above to see those updates." : "Notices, reminders, and messages will land here as they arrive."}
        />
      ) : (
        <>
          {main.length > 0 && <ul className="space-y-3">{main.map(renderItem)}</ul>}
          {held.length > 0 && (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-wide text-ink/40 dark:text-mist/40 mb-2">
                Held for quiet hours · until {quietHours.to}
              </p>
              <ul className="space-y-3">{held.map(renderItem)}</ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
