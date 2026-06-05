"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Link from "next/link";
import CreateTeamModal from "@/components/CreateTeamModal";

type Team = {
  id: string;
  name: string;
};

export default function DashboardPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchTeams() {
    try {
      const res = await api.get("/team");
      setTeams(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTeams();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen px-6 py-10">
        <div className="app-shell">
          <div className="glass-panel p-8 text-sm text-[color:var(--muted-foreground)]">
            Loading your teams...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="app-shell space-y-6">
        <section className="glass-panel flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-8">
          <div>
            <span className="eyebrow mb-4">Overview</span>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Your Teams
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-[color:var(--muted-foreground)] md:text-base">
              Keep each engineering stream visible, focused, and honest about the
              debt it is carrying.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="status-chip">{teams.length} teams</span>
            <CreateTeamModal onCreated={fetchTeams} />
          </div>
        </section>

        {teams.length === 0 ? (
          <section className="glass-panel p-8 text-center">
            <h2 className="text-xl font-semibold">No teams yet</h2>
            <p className="mt-3 text-sm text-[color:var(--muted-foreground)]">
              Create your first team to start tracking debt, ownership, and flow.
            </p>
            <div className="mt-6 flex justify-center">
              <CreateTeamModal onCreated={fetchTeams} />
            </div>
          </section>
        ) : (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {teams.map((team, index) => (
              <Link
                key={team.id}
                href={`/team/${team.id}`}
                className="glass-panel group p-6 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="eyebrow mb-4">Team {index + 1}</span>
                    <h2 className="text-xl font-semibold">{team.name}</h2>
                    <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
                      Open the team board to prioritise debt and move work forward.
                    </p>
                  </div>
                  <span className="status-chip transition-transform duration-200 group-hover:translate-x-1">
                    Open
                  </span>
                </div>
              </Link>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}