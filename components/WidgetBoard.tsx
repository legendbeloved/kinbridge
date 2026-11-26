"use client";

import { useState } from "react";
import { useExperience, type BoardLayout } from "@/lib/experience";

type Widget = { id: string; node: React.ReactNode };

export function WidgetBoard({ board, widgets }: { board: string; widgets: Widget[] }) {
  const stored = useExperience((state) => state.layouts[board]);
  const setLayout = useExperience((state) => state.setLayout);
  const [editing, setEditing] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);

  const known = widgets.map((item) => item.id);
  const order = (stored?.order.length ? stored.order : known).filter((id) => known.includes(id));
  const missing = known.filter((id) => !order.includes(id));
  const fullOrder = [...order, ...missing];
  const hidden = new Set(stored?.hidden ?? []);

  function commit(next: BoardLayout) {
    setLayout(board, next);
  }

  function move(id: string, target: string) {
    if (id === target) return;
    const next = fullOrder.filter((item) => item !== id);
    const index = next.indexOf(target);
    next.splice(index, 0, id);
    commit({ order: next, hidden: [...hidden] });
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-4 no-print">
        <button type="button" className="h-11 px-3 rounded-md border border-ink/20 dark:border-mist/20 text-sm" onClick={() => setEditing((value) => !value)}>
          {editing ? "Done arranging" : "Customize dashboard"}
        </button>
        {editing && (
          <>
            <button type="button" className="h-11 px-3 rounded-md text-sm bg-marigold/20" onClick={() => commit({ order: known, hidden: [] })}>
              Show everything
            </button>
            <button
              type="button"
              className="h-11 px-3 rounded-md text-sm border border-ink/15 dark:border-mist/15"
              onClick={() => commit({ order: known, hidden: known.slice(2) })}
            >
              Compact
            </button>
          </>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fullOrder.map((id) => {
          const widget = widgets.find((item) => item.id === id);
          if (!widget || hidden.has(id)) return null;
          return (
            <div
              key={id}
              draggable={editing}
              onDragStart={() => setDragId(id)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => {
                if (dragId) move(dragId, id);
                setDragId(null);
              }}
              className={`min-w-0 w-full ${editing ? "rounded-lg ring-1 ring-dashed ring-marigold/60" : ""}`}
            >
              {editing && (
                <div className="flex justify-between text-xs px-1 mb-1 text-ink/50">
                  <span>Drag to move</span>
                  <button type="button" className="underline" onClick={() => commit({ order: fullOrder, hidden: [...hidden, id] })}>
                    Hide
                  </button>
                </div>
              )}
              {widget.node}
            </div>
          );
        })}
      </div>
      {editing && hidden.size > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {[...hidden].map((id) => (
            <button
              key={id}
              type="button"
              className="h-11 px-3 rounded-full border border-ink/15 text-sm"
              onClick={() => commit({ order: fullOrder, hidden: [...hidden].filter((item) => item !== id) })}
            >
              Show {id}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
