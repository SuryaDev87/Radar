
"use client";
import {
  Plus,
  Search,
  Bell,
  Command,
  ChevronRight,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Topbar() {
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-border bg-background px-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">Workspace</span>
        <ChevronRight className="size-4 text-muted-foreground" />
        <span className="font-medium text-foreground">Overview</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden w-[260px] md:block">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search anything..."
            className="h-9 border-border bg-card pl-9 pr-12 text-sm placeholder:text-muted-foreground"
          />
          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
            <Command className="size-3" />
            K
          </div>
        </div>

        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Bell className="size-[18px]" />
          <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary" />
        </button>

        {/* Add monitor */}
        <Button
            className="h-9 gap-2 rounded-lg px-4 text-sm"
            onClick={() => window.location.assign("/monitors/new")}
        >
            <Plus className="size-4" />
            Add monitor
        </Button>
      </div>
    </header>
  );
}
