"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EmptyState } from "@/components/EmptyState";

/**
 * Parent Portal – Dashboard for parent to monitor child's academic progress
 * 
 * Brand compliance:
 * - Marigold #E9A23B: one accent per screen maximum (on critical item only)
 * - Bridgewater #2A6F73: structural borders, table grids
 * - Sage #6B8F71: progress states, completion
 * - Ember #C4573E: alerts, below-threshold indicators
 * - Ink/50 for all secondary text (never color-only)
 * - Mist/50 for dark mode secondary text
 * - Glass Liquid panels with refined opacity
 * - 150ms micro-interactions standard
 */

export type ParentChild = {
  id: string;
  name: string;
  /** Current grade/year */
  grade: string;
  /** Attendance percentage */
  attendanceRate: number;
  /** Fee balance due */
  feeBalance: number;
  /** Due homework count */
  pendingHomework: number;
  /** Whether child is at risk (attendance < 85% or fee overdue) */
  isAtRisk: boolean;
  /** Avatar/initials */
  initials: string;
};

type ParentPortalProps = {
  /** Children data for this parent */
  children: ParentChild[];
  /** Role-specific label */
  roleLabel: string;
  /** On child select handler */
  onChildSelect?: (childId: string) => void;
  /** On logout handler */
  onLogout?: () => void;
};

const atRiskLabel = (pct: number) => pct < 85 ? "Needs Improvement" : "Good attendance";

const MarigoldAccent = (isCritical: boolean) => isCritical ? "text-marigold" : "text-ink/70 dark:text-mist/70";

export function ParentPortal({ children, roleLabel, onChildSelect, onLogout }: ParentPortalProps) {
  // Determine which child has the "Marigold accent" - the one most in need
  // Brand rule: only one Marigold accent per screen
  const atRiskChildren = children.filter((child) => child.isAtRisk);
  const primaryChild = atRiskChildren.length > 0 ? atRiskChildren[0] : children.length > 0 ? children[children.length - 1] : null;

  return (
    <div className="min-h-screen bg-mist dark:bg-ink">
      <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Top Bar */}
        <header className="mb-6 rounded-lg border-t border-bridgewater/20 border-b-2 bg-mist/95 dark:bg-ink/95 backdrop-blur-glass p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/parent" className="font-display font-semibold text-lg text-ink dark:text-mist">
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              kinbridge
            </Link>
          </div>
          <div className="hidden sm:items-center sm:justify-between">
            <span className="text-sm text-ink/60 dark:text-mist/60">Parent</span>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-ember dark:text-ember hover:text-ember/90 dark:hover:text-ember/90 transition-colors"
            >
              {roleLabel === "parent" ? "Sign Out" : "Parent Portal"}
            </button>
          </div>
        </header>

        {/* Children Grid */}
        <div className="space-y-4">
          {children.length === 0 ? (
            <EmptyState
              title="No children found."
              body="When you have children associated with your account, they will appear here."
              variant="empty"
            />
          ) : (
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            >
              {children.map((child) => {
                // Brand rule: only primary child gets Marigold accent
                // Primary child is the one most at risk, or the last child if none at risk
                const isPrimary = primaryChild ? child.id === primaryChild.id : false;
                const isAtRisk = child.isAtRisk;

                return (
                  <motion.div
                    key={child.id}
                    className="glass-panel p-5 rounded-lg border-bridgewater/20 border-b-2 hover:border-bridgeware/30 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    aria-label={`Profile for ${child.name}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="rounded-full bg-marigold/10 p-2 marigold-avatar">
                          <p className="text-xs font-medium text-marigold">{child.initials}</p>
                        </div>
                        <div>
                          <p className="font-display font-medium text-base text-ink dark:text-mist">{child.name}</p>
                          <p className="text-sm text-ink/60 dark:text-mist/60">Grade: {child.grade}</p>
                          {/* Marigold Accent - only on primary child */}
                          {isPrimary && (
                            <span className={MarigoldAccent(isAtRisk)} aria-hidden="true">
                              {atRiskLabel(child.attendanceRate)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>

        {/* CTA Section */}
        {children.length > 0 && (
          <div className="mt-6 glass-panel p-4 rounded-lg border-bridgewater/20 border-b-2">
            <p className="text-sm text-ink/60 dark:text-mist/60 mb-3">
              Stay informed about your child's progress
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/parent/attendance"
                className="col-span-2 sm:col-span-1 rounded-md bg-marigold/10 text-marigold text-sm font-medium hover:bg-marigold/20 transition-colors p-3"
              >
                <svg className="w-3.5 h-3.5 shrink-0 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002-2h2a2 2 0 002-2M9 5a2 2 0 00-2-2h-2" />
                  View Attendance
                </svg>
              </Link>
              <Link
                href="/parent/fees"
                className="col-span-2 sm:col-span-1 rounded-md bg-marigold/10 text-marigold text-sm font-medium hover:bg-marigold/20 transition-colors p-3 pt-1"
              >
                <svg className="w-3.5 h-3.5 shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8v12m-6-4v4m6-4v4m-5.5-.5c.137-.068.237-.125.318-.157l.18-1.31a.54.54 0 01.177-.06l1.45 5.3a.54.54 0 01.063.45l-.31 1.35a.54.54 0 01-.455.1l-.21.085-1.45-5.3a.54.54 0 01-.455-.1l-.31-1.35a.54.54 0 01-.178-.06l.18-1.31m13.5 2.5a.5.5 0 010 .7L16 11.75m0 3.5a.5.5 0 11.5-.5L14 11.75m-5-3.5a.5.5 0 01-.5.5L9 11.75m0 3.5a.5.5 0 11.5.5L7 11.75m7.5 2.5a.5.5 0 010 .7l-1.5 3.85m0-3.5a.5.5 0 11-.5-.5L5.5 8.65m0 3.5a.5.5 0 11.5.5L9 8.25" />
                  View Fees
                </svg>
              </Link>
              <Link
                href="/parent/homework"
                className="col-span-2 sm:col-span-1 rounded-md bg-bridgeware/10 text-bridgeware text-sm font-medium hover:bg-bridgeware/5 transition-colors p-3"
              >
                View Homework
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}