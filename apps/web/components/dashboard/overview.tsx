
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  Globe2,
  Radio,
  Clock3,
  ExternalLink,
  MoreHorizontal,
  Plus,
  Zap,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stats = [
  {
    label: "Active monitors",
    value: "24",
    change: "+3 this week",
    icon: Radio,
    trend: "up",
  },
  {
    label: "New signals",
    value: "18",
    change: "+12.5% this week",
    icon: Activity,
    trend: "up",
  },
  {
    label: "Pages monitored",
    value: "1,284",
    change: "Across 24 monitors",
    icon: Globe2,
    trend: "neutral",
  },
  {
    label: "Last scan",
    value: "2 min ago",
    change: "All systems operational",
    icon: Clock3,
    trend: "neutral",
  },
];

const signals = [
  {
    title: "Senior Software Engineer",
    source: "careers.google.com",
    description:
      "A new job listing matching your software engineering criteria was detected.",
    category: "Career",
    time: "12 min ago",
    color: "bg-blue-500",
    type: "Added",
  },
  {
    title: "Pricing page updated",
    source: "competitor.com/pricing",
    description:
      "The Pro plan price changed from $29 to $24 per month.",
    category: "Competitor",
    time: "38 min ago",
    color: "bg-purple-500",
    type: "Modified",
  },
  {
    title: "Version 4.2 released",
    source: "developer.example.com",
    description:
      "A new release announcement includes performance improvements and API updates.",
    category: "Developer",
    time: "1 hour ago",
    color: "bg-emerald-500",
    type: "Added",
  },
  {
    title: "Product back in stock",
    source: "store.example.com",
    description:
      "The product you are tracking is now available to purchase.",
    category: "Shopping",
    time: "3 hours ago",
    color: "bg-amber-500",
    type: "Modified",
  },
];

const collections = [
  { name: "Job Hunt", monitors: 8, signals: 5, color: "bg-blue-500" },
  { name: "Competitors", monitors: 5, signals: 7, color: "bg-purple-500" },
  { name: "Shopping List", monitors: 4, signals: 3, color: "bg-amber-500" },
  { name: "Developer Updates", monitors: 7, signals: 3, color: "bg-emerald-500" },
];

export function Overview() {
  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-8 p-8">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm text-muted-foreground">
            Friday, November 27, 2026
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            Good afternoon
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here's what's happening across your monitored websites.
          </p>
        </div>

        <Button className="gap-2 rounded-lg">
          <Plus className="size-4" />
          Create monitor
        </Button>
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.label}
              className="gap-4 border-border bg-card p-5 shadow-none"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <div className="rounded-lg border border-border bg-secondary p-2">
                  <Icon className="size-4 text-muted-foreground" />
                </div>
              </div>

              <div>
                <p className="text-2xl font-semibold tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  {stat.trend === "up" && (
                    <ArrowUpRight className="size-3 text-emerald-400" />
                  )}
                  {stat.change}
                </p>
              </div>
            </Card>
          );
        })}
      </section>

      {/* Main content */}
      <section className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        {/* Recent signals */}
        <Card className="gap-0 border-border bg-card p-0 shadow-none">
          <div className="flex items-center justify-between border-b border-border p-5">
            <div>
              <h2 className="font-semibold">Recent signals</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Important changes detected across your monitors
              </p>
            </div>

            <Button variant="ghost" size="sm" className="gap-2 text-xs">
              View all <ArrowRight className="size-3.5" />
            </Button>
          </div>

          <div className="divide-y divide-border">
            {signals.map((signal) => (
              <div
                key={signal.title}
                className="group flex gap-4 p-5 transition-colors hover:bg-secondary/40"
              >
                <div className="pt-1">
                  <span className={`block size-2 rounded-full ${signal.color}`} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-medium">{signal.title}</h3>
                    <Badge
                      variant="outline"
                      className="rounded-md px-1.5 py-0 text-[10px] font-normal"
                    >
                      {signal.type}
                    </Badge>
                  </div>

                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {signal.source}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {signal.description}
                  </p>

                  <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span>{signal.category}</span>
                    <span>·</span>
                    <span>{signal.time}</span>
                  </div>
                </div>

                <button
                  aria-label={`More options for ${signal.title}`}
                  className="h-fit rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-secondary group-hover:opacity-100"
                >
                  <MoreHorizontal className="size-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-4 text-center">
            <button className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
              See all signals <ArrowRight className="ml-1 inline size-3" />
            </button>
          </div>
        </Card>

        {/* Collections */}
        <Card className="gap-0 border-border bg-card p-0 shadow-none">
          <div className="flex items-center justify-between border-b border-border p-5">
            <div>
              <h2 className="font-semibold">Your collections</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Organized monitoring spaces
              </p>
            </div>

            <Button variant="ghost" size="icon" aria-label="Add collection">
              <Plus className="size-4" />
            </Button>
          </div>

          <div className="divide-y divide-border">
            {collections.map((collection) => (
              <div
                key={collection.name}
                className="flex items-center gap-3 p-5 transition-colors hover:bg-secondary/40"
              >
                <div className={`size-9 rounded-lg ${collection.color} flex items-center justify-center bg-opacity-15`}>
                  <Zap className="size-4 text-white" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium">{collection.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {collection.monitors} monitors
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm font-medium">{collection.signals}</p>
                  <p className="text-[10px] text-muted-foreground">
                    New signals
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-4 text-center">
            <button className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
              Manage collections <ArrowRight className="ml-1 inline size-3" />
            </button>
          </div>
        </Card>
      </section>

      {/* Monitoring status */}
      <section>
        <Card className="flex flex-col items-start justify-between gap-4 border-border bg-card p-5 shadow-none sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10">
              <Activity className="size-5 text-emerald-400" />
            </div>

            <div>
              <h3 className="text-sm font-medium">Your monitoring is healthy</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                All 24 monitors are active. Last system check completed 2 minutes ago.
              </p>
            </div>
          </div>

          <Badge
            variant="outline"
            className="gap-1.5 border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
          >
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Operational
          </Badge>
        </Card>
      </section>
    </div>
  );
}
