"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Modal, Button } from "@tech-debt-radar/ui";

type DebtItem = {
  id: string;
  title: string;
  description?: string;
  impact: number;
  effort: number;
  area: string;
  status: string;
};

export default function EditDebtItemModal({
  item,
  onUpdated,
  onDeleted,
  open,
  setOpen,
}: {
  item: DebtItem;
  onUpdated: () => void;
  onDeleted: () => void;
  open: boolean;
  setOpen: (value: boolean) => void;
}) {
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description || "");
  const [impact, setImpact] = useState(item.impact);
  const [effort, setEffort] = useState(item.effort);
  const [area, setArea] = useState(item.area);
  const [status, setStatus] = useState(item.status);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTitle(item.title);
    setDescription(item.description || "");
    setImpact(item.impact);
    setEffort(item.effort);
    setArea(item.area);
    setStatus(item.status);
  }, [item]);

  async function saveChanges() {
    setLoading(true);
    try {
      await api.patch(`/debt/${item.id}`, {
        title,
        description,
        impact,
        effort,
        area,
        status,
      });

      onUpdated();
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }

  async function deleteItem() {
    if (!confirm("Delete this item?")) return;

    setLoading(true);
    try {
      await api.delete(`/debt/${item.id}`);
      onDeleted();
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <h2 className="text-2xl font-semibold tracking-tight">Edit Debt Item</h2>
      <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
        Update the sizing, scope, or status so the board reflects current reality.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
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

        <div>
          <label className="mb-2 block text-sm font-medium">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="backlog">Backlog</option>
            <option value="planned">Planned</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <Button variant="danger" onClick={deleteItem}>
          Delete
        </Button>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={saveChanges} disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}