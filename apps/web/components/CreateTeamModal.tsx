"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { Button, Modal } from "@tech-debt-radar/ui";

export default function CreateTeamModal({ onCreated }: { onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  async function createTeam() {
    if (!name.trim()) return;

    setLoading(true);
    try {
      await api.post("/team", { name });
      setName("");
      setOpen(false);
      onCreated();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>New Team</Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <h2 className="text-2xl font-semibold tracking-tight">Create Team</h2>
        <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
          Create a dedicated workspace for one engineering stream or squad.
        </p>

        <div className="mt-6 space-y-3">
          <label className="block text-sm font-medium">Team name</label>
          <input
            placeholder="Platform Team"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={createTeam} disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </Button>
        </div>
      </Modal>
    </>
  );
}