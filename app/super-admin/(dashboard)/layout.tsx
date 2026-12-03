"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { GlassSeal } from "@/components/GlassSeal";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GlobalSearch } from "@/components/GlobalSearch";
import { KeyboardShortcutsButton } from "@/components/KeyboardShortcuts";
import { demoSchools } from "@/lib/demo-data";

const navItems = [
  { href: "/super-admin", label: "Dashboard", exact: true },
  { href: "/super-admin/schools", label: "Schools" },
  { href: "/super-admin/users", label: "Users" },
  { href: "/super-admin/roles", label: "Roles & Permissions" },
  { href: "/super-admin/reports", label: "Reports" },
  { href: "/super-admin/health", label: "Platform Health" },
];

export default function SuperAdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const { session, loaded, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const pendingCount = demoSchools.filter((s) => s.status === "pending").length;

  useEffect(() => {
    if (loaded && session?.role !== "super_admin") {
      router.replace("/super-admin/login");
    }
  }, [loaded, session, router]);

  if (!loaded || session?.role !== "super_admin") {
    return <div className="min-h-screen bg-mist dark:bg-ink" />;
  }

  return (
    <div className="min-h-screen lg:flex bg-mist dark:bg-ink text-ink dark:text-mist font-body">
      <aside className="hidden lg:flex w-60 shrink-0 border-r border-ink/10 dark:border-mist/10 p-5 flex-col">
        <Link href="/super-admin" className="font-display font-medium text-lg mb-4 px-1">
          kinbridge
        </Link>
        <div className="mb-6">
          <GlobalSearch />
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm transition-colors flex items-center justify-between ${
                  active
                    ? "bg-marigold/15 text-marigold font-medium"
                    : "hover:bg-ink/5 dark:hover:bg-mist/10"
                }`}
              >
                <span>{item.label}</span>
                {item.href === "/super-admin/schools" && pendingCount > 0 && (
                  <span className="text-[10px] bg-ember text-white rounded-full h-4 w-4 flex items-center justify-center">
                    {pendingCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-ink/10 dark:border-mist/10 pt-4 mt-4">
          <div className="flex items-center gap-2 px-1 mb-3">
            <GlassSeal size={28} glowing={false} />
            <div>
              <p className="text-sm font-medium leading-tight">{session.name}</p>
              <p className="text-xs text-ink/50 dark:text-mist/50 leading-tight">Super Admin</p>
            </div>
          </div>
          <div className="mb-3">
            <ThemeToggle />
          </div>
          <div className="mb-3">
            <KeyboardShortcutsButton />
          </div>
          <button
            onClick={() => {
              logout();
              router.push("/super-admin/login");
            }}
            className="text-sm text-ink/60 dark:text-mist/60 hover:text-ember px-1"
          >
            Log out
          </button>
        </div>
      </aside>
      <div className="lg:hidden sticky top-0 z-30 bg-mist/95 dark:bg-ink/95 backdrop-blur-glass border-b border-ink/10 dark:border-mist/10">
        <div className="flex items-center justify-between gap-2 px-4 h-14">
          <Link href="/super-admin" className="font-display font-medium shrink-0">kinbridge</Link>
          <div className="flex items-center gap-2 min-w-0">
            <GlobalSearch />
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/super-admin/login");
              }}
              className="text-sm text-ink/60 dark:text-mist/60 hover:text-ember px-2 py-1.5 shrink-0"
            >
              Log out
            </button>
          </div>
        </div>
        <div className="sm:hidden px-4 pb-2">
          <ThemeToggle />
        </div>
        <nav className="flex gap-2 overflow-x-auto px-4 pb-3">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 h-10 px-3 rounded-full text-sm inline-flex items-center ${
                  active ? "bg-marigold/15 text-marigold" : "border border-ink/10 dark:border-mist/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-5xl">{children}</main>
    </div>
  );
}
