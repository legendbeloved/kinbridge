"use client";

import { useState, useEffect } from "react";
import { Activity } from "@/lib/demo-data";

interface ActivityFeedProps {
  activities: Activity[];
  maxItems?: number;
}

export function ActivityFeed({ activities, maxItems = 10 }: ActivityFeedProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const sortedActivities = [...activities]
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, maxItems);

  useEffect(() => {
    setUnreadCount(activities.length);
  }, [activities]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "attendance":
        return (
          <svg className="w-4 h-4 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        );
      case "homework":
        return (
          <svg className="w-4 h-4 text-marigold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
      case "fees":
        return (
          <svg className="w-4 h-4 text-bridgewater" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case "notice":
        return (
          <svg className="w-4 h-4 text-ember" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
        );
      case "document":
        return (
          <svg className="w-4 h-4 text-bridgewaterDark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
      case "result":
        return (
          <svg className="w-4 h-4 text-sageDark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <>
      <button
        onClick={() => {
          setIsOpen((open) => !open);
          setUnreadCount(0);
        }}
        className="relative h-10 w-10 shrink-0 inline-flex items-center justify-center rounded-md hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors text-ink/60 dark:text-mist/60"
        aria-label="Activity feed"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-ember rounded-full" />
        )}
      </button>

      {isOpen && (
        <div className="fixed top-16 inset-x-3 sm:inset-x-auto sm:right-4 sm:w-96 max-h-[70vh] bg-mist dark:bg-ink rounded-lg shadow-glass border border-ink/10 dark:border-mist/10 overflow-hidden z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b border-ink/10 dark:border-mist/10">
            <h3 className="font-display font-medium">Activity Feed</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded hover:bg-ink/5 dark:hover:bg-mist/10"
              aria-label="Close"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="max-h-[400px] overflow-y-auto">
            {sortedActivities.length === 0 ? (
              <div className="py-8 text-center text-ink/50 dark:text-mist/50 text-sm">
                No recent activity
              </div>
            ) : (
              <div className="divide-y divide-ink/10 dark:divide-mist/10">
                {sortedActivities.map((activity) => (
                  <div key={activity.id} className="p-4 hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 p-2 rounded-lg bg-ink/5 dark:bg-mist/5">
                        {getTypeIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink dark:text-mist">{activity.title}</p>
                        <p className="text-xs text-ink/60 dark:text-mist/60 mt-0.5">{activity.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-ink/40 dark:text-mist/40">{formatTime(activity.timestamp)}</span>
                          {activity.user && (
                            <>
                              <span className="text-xs text-ink/30 dark:text-mist/30">·</span>
                              <span className="text-xs text-ink/60 dark:text-mist/60">{activity.user}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
