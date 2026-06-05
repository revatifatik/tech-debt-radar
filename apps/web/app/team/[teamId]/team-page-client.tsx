"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Link from "next/link";
import AddDebtItemModal from "@/components/AddDebtItemModal";
import KanbanBoard from "@/components/KanbanBoard";

type Team = {
  id: string;
  name: string;
};

type DebtItem = {
  id: string;
  title: string;
  status: string;
  impact: number;
  effort: number;
  area: string;
  description?: string;
};

const STATUS_LABELS: Record<string, string> = {
  backlog: "Backlog",
  planned: "Planned",
  in_progress: "In Progress",
  done: "Done",
};

export default function TeamPageClient({ teamId }: { teamId: string }) {
  const [team, setTeam] = useState<Team | null>(null);
  const [items, setItems] = useState<DebtItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchItems() {
    try {
      const res = await api.get(`/debt/team/${teamId}`);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    let isCancelled = false;

    async function loadTeamPage() {
      try {
        const [teamResponse, itemsResponse] = await Promise.all([
          api.get<Team[]>("/team"),
          api.get<DebtItem[]>(`/debt/team/${teamId}`),
        ]);

        if (isCancelled) {
          return;
        }

        const foundTeam = teamResponse.data.find((entry) => entry.id === teamId);
        setTeam(foundTeam || null);
        setItems(itemsResponse.data);
      } catch (err) {
        if (!isCancelled) {
          console.error(err);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    void loadTeamPage();

    return () => {
      isCancelled = true;
    };
  }, [teamId]);

  if (loading) {
    return (
      <div className="min-h-screen px-6 py-10">
        <div className="app-shell">
          <div className="glass-panel p-8 text-sm text-[color:var(--muted-foreground)]">
            Loading team workspace...
          </div>
        </div>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="min-h-screen px-6 py-10">
        <div className="app-shell">
          <div className="glass-panel p-8">
            <h1 className="text-2xl font-semibold">Team not found</h1>
            <p className="mt-3 text-sm text-[color:var(--muted-foreground)]">
              This workspace could not be loaded.
            </p>
            <Link href="/dashboard" className="mt-6 inline-flex text-sm font-medium text-[color:var(--primary)]">
              Back to dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const doneCount = items.filter((item) => item.status === "done").length;
  const activeCount = items.filter((item) => item.status !== "done").length;
  const avgImpact = items.length
    ? (items.reduce((sum, item) => sum + item.impact, 0) / items.length).toFixed(1)
    : "0.0";

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="app-shell space-y-6">
        <section className="glass-panel p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Link
                href="/dashboard"
                className="mb-4 inline-flex text-sm font-medium text-[color:var(--muted-foreground)] transition-colors hover:text-[color:var(--foreground)]"
              >
                Back to dashboard
              </Link>
              <span className="eyebrow mb-4">Team Workspace</span>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                {team.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-[color:var(--muted-foreground)] md:text-base">
                Keep the highest-cost friction visible, discuss tradeoffs in one
                place, and move work through a lightweight board.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="status-chip">{activeCount} active</span>
              <span className="status-chip">{doneCount} resolved</span>
              <span className="status-chip">Avg. impact {avgImpact}</span>
              <AddDebtItemModal teamId={teamId} onCreated={fetchItems} />
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <div className="metric-card p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">
              Total Items
            </p>
            <p className="mt-3 text-3xl font-semibold">{items.length}</p>
          </div>
          <div className="metric-card p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">
              In Flight
            </p>
            <p className="mt-3 text-3xl font-semibold">
              {items.filter((item) => item.status === "planned" || item.status === "in_progress").length}
            </p>
          </div>
          <div className="metric-card p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">
              Highest Impact
            </p>
            <p className="mt-3 text-3xl font-semibold">
              {items.length ? Math.max(...items.map((item) => item.impact)) : 0}
            </p>
          </div>
        </section>

        <section className="glass-panel p-6 md:p-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Debt Items</h2>
              <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
                A concise list of what is slowing this team down right now.
              </p>
            </div>
          </div>

          {items.length === 0 ? (
            <p className="text-sm text-[color:var(--muted-foreground)]">
              No debt items yet. Add one to start building a shared view.
            </p>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.id} className="metric-card p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
                        Impact {item.impact} • Effort {item.effort} • {item.area}
                      </p>
                    </div>
                    <span className="status-chip">{STATUS_LABELS[item.status] ?? item.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="glass-panel p-6 md:p-8">
          <div className="mb-5">
            <h2 className="text-xl font-semibold">Kanban Board</h2>
            <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
              Drag items between columns to keep debt status aligned with reality.
            </p>
          </div>
          <KanbanBoard items={items} onStatusChange={fetchItems} />
        </section>
      </div>
    </div>
  );
}