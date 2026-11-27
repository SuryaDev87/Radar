
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Radar,
  LayoutDashboard,
  Radio,
  Bell,
  FolderKanban,
  Settings,
  Plus,
  ChevronDown,
  Search,
  CircleHelp,
} from "lucide-react";

import { cn } from "@/lib/utils";

const mainNavigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Monitors", href: "/monitors", icon: Radio },
  { name: "Signals", href: "/signals", icon: Bell },
];

const collections = [
  { name: "Job Hunt", color: "bg-blue-400" },
  { name: "Competitors", color: "bg-purple-400" },
  { name: "Shopping List", color: "bg-emerald-400" },
  { name: "Developer Updates", color: "bg-amber-400" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-[250px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      {/* Brand */}
      <div className="flex h-[72px] items-center gap-3 border-b border-sidebar-border px-6">
        <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Radar className="size-5" />
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight">radar</h1>
          <p className="text-[11px] text-muted-foreground">
            Web intelligence
          </p>
        </div>
      </div>

      {/* Workspace */}
      <div className="px-4 pt-6">
        <button className="flex w-full items-center justify-between rounded-lg border border-sidebar-border px-3 py-2.5 text-left transition-colors hover:bg-sidebar-accent">
          <div>
            <p className="text-sm font-medium">Personal Workspace</p>
            <p className="text-xs text-muted-foreground">Free plan</p>
          </div>
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>
      </div>

      {/* Main navigation */}
      <div className="px-3 pt-7">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Workspace
        </p>

        <nav className="space-y-1">
          {mainNavigation.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-sidebar-accent font-medium text-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                )}
              >
                <Icon className="size-[17px]" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Collections */}
      <div className="px-3 pt-8">
        <div className="mb-2 flex items-center justify-between px-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Collections
          </p>
          <button
            aria-label="Add collection"
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
          >
            <Plus className="size-4" />
          </button>
        </div>

        <div className="space-y-1">
          {collections.map((collection) => (
            <button
              key={collection.name}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
            >
              <span className={cn("size-2 rounded-full", collection.color)} />
              {collection.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1" />

      {/* Bottom navigation */}
      <div className="space-y-1 border-t border-sidebar-border px-3 py-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground">
          <Search className="size-[17px]" />
          Search
          <span className="ml-auto rounded border border-sidebar-border px-1.5 py-0.5 text-[10px]">
            /
          </span>
        </button>

        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
        >
          <Settings className="size-[17px]" />
          Settings
        </Link>

        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground">
          <CircleHelp className="size-[17px]" />
          Help & Support
        </button>
      </div>

      {/* User profile placeholder */}
      <div className="flex items-center gap-3 border-t border-sidebar-border px-5 py-4">
        <div className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-semibold">
          SD
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">Your Account</p>
          <p className="text-xs text-muted-foreground">Personal</p>
        </div>
        <ChevronDown className="size-4 text-muted-foreground" />
      </div>
    </aside>
  );
}
