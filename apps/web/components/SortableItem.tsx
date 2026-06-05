"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import EditDebtItemModal from "@/components/EditDebtItemModal";
import { useState } from "react";

type DebtItem = {
  id: string;
  title: string;
  description?: string;
  impact: number;
  effort: number;
  area: string;
  status: string;
};

export default function SortableItem({
  item,
  column,
  onUpdated,
}: {
  item: DebtItem;
  column: string;
  onUpdated: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: item.id,
      data: { column },
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className="metric-card cursor-grab rounded-2xl p-4 active:cursor-grabbing"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-medium">{item.title}</p>
            {item.description ? (
              <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
                {item.description}
              </p>
            ) : null}

            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="status-chip">Impact {item.impact}</span>
              <span className="status-chip">Effort {item.effort}</span>
              <span className="status-chip">{item.area}</span>
            </div>
          </div>

          <button
            className="rounded-full px-3 py-1 text-xs font-medium text-[color:var(--muted-foreground)] transition-colors hover:bg-[color:var(--panel-muted)] hover:text-[color:var(--foreground)]"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
            }}
          >
            Edit
          </button>
        </div>
      </div>

      <EditDebtItemModal
        item={item}
        open={open}
        setOpen={setOpen}
        onUpdated={onUpdated}
        onDeleted={onUpdated}
      />
    </>
  );
}