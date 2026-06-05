"use client";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  useDroppable,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useMemo } from "react";
import { api } from "@/lib/api";
import SortableItem from "./SortableItem";

const COLUMNS = ["backlog", "planned", "in_progress", "done"] as const;

const COLUMN_LABELS: Record<string, string> = {
  backlog: "Backlog",
  planned: "Planned",
  in_progress: "In Progress",
  done: "Done",
};

type ColumnId = (typeof COLUMNS)[number];

type DebtItem = {
  id: string;
  title: string;
  description?: string;
  status: string;
  impact: number;
  effort: number;
  area: string;
};

const COLUMN_ACCENTS: Record<ColumnId, string> = {
  backlog: "border-t-[var(--warning)]",
  planned: "border-t-[var(--info)]",
  in_progress: "border-t-[var(--primary)]",
  done: "border-t-[var(--success)]",
};

function ColumnDroppable({
  id,
  children,
  count,
}: {
  id: ColumnId;
  children: React.ReactNode;
  count: number;
}) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`glass-panel border-t-4 p-4 ${COLUMN_ACCENTS[id]}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{COLUMN_LABELS[id]}</h3>
          <p className="mt-1 text-xs text-[color:var(--muted-foreground)]">
            {count} item{count === 1 ? "" : "s"}
          </p>
        </div>
        <span className="status-chip">{count}</span>
      </div>
      {children}
    </div>
  );
}

export default function KanbanBoard({
  items,
  onStatusChange,
}: {
  items: DebtItem[];
  onStatusChange: () => void;
}) {
  const sensors = useSensors(useSensor(PointerSensor));

  const columns = useMemo(() => {
    const grouped: Record<ColumnId, DebtItem[]> = {
      backlog: [],
      planned: [],
      in_progress: [],
      done: [],
    };

    items.forEach((item) => {
      const status = (item.status || "backlog") as ColumnId;
      if (grouped[status]) {
        grouped[status].push(item);
      } else {
        grouped.backlog.push(item);
      }
    });

    return grouped;
  }, [items]);

  async function updateStatus(itemId: string, newStatus: ColumnId) {
    await api.patch(`/debt/${itemId}`, { status: newStatus });
    onStatusChange();
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeColumn = active.data.current?.column as ColumnId | undefined;

    // Target column: either a column droppable or another item’s column
    let overColumn: ColumnId | undefined;

    if (COLUMNS.includes(overId as ColumnId)) {
      overColumn = overId as ColumnId;
    } else {
      overColumn = over.data.current?.column as ColumnId | undefined;
    }

    if (!activeColumn || !overColumn) return;

    if (activeColumn === overColumn) {
      return;
    }

    updateStatus(activeId, overColumn);
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible">
        {COLUMNS.map((col) => (
          <ColumnDroppable key={col} id={col} count={columns[col].length}>
            <SortableContext
              items={columns[col].map((i) => i.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3">
                {columns[col].map((item) => (
                  <SortableItem
                    key={item.id}
                    item={item}
                    column={col}
                    onUpdated={onStatusChange}
                  />
                ))}
              </div>
            </SortableContext>
          </ColumnDroppable>
        ))}
      </div>
    </DndContext>
  );
}