"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { Button, Modal } from "@tech-debt-radar/ui";

export default function AddDebtItemModal({
  teamId,
  onCreated,
}: {
  teamId: string;
  onCreated: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [impact, setImpact] = useState(3);
  const [effort, setEffort] = useState(3);
  const [area, setArea] = useState("frontend");
  const [loading, setLoading] = useState(false);

  async function createItem() {
    if (!title.trim()) return;

    setLoading(true);
    try {
      await api.post(`/debt/team/${teamId}`, {
        title,
        description,
        impact,
        effort,
        area,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setImpact(3);
      setEffort(3);
      setArea("frontend");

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
      <Button onClick={() => setOpen(true)}>Add Item</Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <h2 className="text-2xl font-semibold tracking-tight">Add Debt Item</h2>
        <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
          Capture the debt, give it a rough size, and place it where the team can see it.
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Replace legacy auth flow"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional details"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium">Impact (1–5)</label>
              <input
                type="number"
                min={1}
                max={5}
                value={impact}
                onChange={(e) => setImpact(Number(e.target.value))}
              />
            </div>

            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium">Effort (1–5)</label>
              <input
                type="number"
                min={1}
                max={5}
                value={effort}
                onChange={(e) => setEffort(Number(e.target.value))}
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Area</label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="infra">Infrastructure</option>
              <option value="testing">Testing</option>
              <option value="devops">DevOps</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={createItem} disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </div>
      </Modal>
    </>
  );
}