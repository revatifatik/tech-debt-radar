"use client";

import Link from "next/link";
import { Button } from "@tech-debt-radar/ui";

export default function Home() {
  return (
    <div className="min-h-screen px-6 py-10">
      <main className="app-shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <span className="eyebrow mb-5">Engineering Health</span>
          <h1 className="section-title mb-5 max-w-3xl">
            See the debt slowing your team before it becomes delivery drag.
          </h1>

          <p className="max-w-2xl text-base text-[color:var(--muted-foreground)] md:text-lg">
            Track, prioritise, and move technical debt through a workflow that
            feels closer to shipping software than maintaining a spreadsheet.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/login" className="inline-flex">
              <Button className="min-w-40" variant="primary">Sign in</Button>
            </Link>
            <Link href="/register" className="inline-flex">
              <Button variant="ghost" className="min-w-40">
                Create account
              </Button>
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm text-[color:var(--muted-foreground)]">
            <span className="status-chip">Team visibility</span>
            <span className="status-chip">Prioritisation</span>
            <span className="status-chip">Kanban workflow</span>
          </div>
        </section>

        <section className="glass-panel p-6 md:p-8">
          <div className="flex items-center justify-between">
            <span className="eyebrow">Radar Snapshot</span>
            <span className="status-chip">7 active items</span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="metric-card p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">
                Critical Debt
              </p>
              <p className="mt-3 text-3xl font-semibold">12</p>
            </div>
            <div className="metric-card p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">
                Planned This Sprint
              </p>
              <p className="mt-3 text-3xl font-semibold">5</p>
            </div>
            <div className="metric-card p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">
                Avg. Impact
              </p>
              <p className="mt-3 text-3xl font-semibold">4.1</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            {[
              { title: "Authentication cookie cleanup", status: "In Progress", area: "backend" },
              { title: "Slow dashboard queries", status: "Planned", area: "infra" },
              { title: "Legacy form validation", status: "Backlog", area: "frontend" },
            ].map((preview) => (
              <div key={preview.title} className="metric-card flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-medium">{preview.title}</p>
                  <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
                    {preview.area}
                  </p>
                </div>
                <span className="status-chip">{preview.status}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}