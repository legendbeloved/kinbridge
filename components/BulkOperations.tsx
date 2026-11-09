"use client";

import { useState } from "react";

interface BulkAction {
  label: string;
  destructive?: boolean;
  onClick: (selectedIds: string[]) => void;
}

interface BulkOperationsProps {
  items: { id: string; [key: string]: any }[];
  actions: BulkAction[];
  renderItem: (item: any, isSelected: boolean, onToggle: () => void) => React.ReactNode;
  getIdField?: string;
}

export function BulkOperations({
  items,
  actions,
  renderItem,
  getIdField = "id",
}: BulkOperationsProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showConfirm, setShowConfirm] = useState<BulkAction | null>(null);

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedIds.size === items.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(items.map((item) => item[getIdField])));
    }
  };

  const handleAction = (action: BulkAction) => {
    if (action.destructive) {
      setShowConfirm(action);
    } else {
      action.onClick(Array.from(selectedIds));
      setSelectedIds(new Set());
    }
  };

  const confirmAction = () => {
    if (showConfirm) {
      showConfirm.onClick(Array.from(selectedIds));
      setSelectedIds(new Set());
      setShowConfirm(null);
    }
  };

  const selectedCount = selectedIds.size;
  const allSelected = selectedCount === items.length && items.length > 0;
  const someSelected = selectedCount > 0;

  return (
    <div className="space-y-4">
      {someSelected && (
        <div className="sticky top-0 z-30 glass-panel border border-ink/10 dark:border-mist/10 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={toggleAll}
              className="w-4 h-4 rounded border-ink/20 dark:border-mist/20"
            />
            <span className="text-sm font-medium">
              {selectedCount} {selectedCount === 1 ? "item" : "items"} selected
            </span>
          </div>
          <div className="flex items-center gap-2">
            {actions.map((action, index) => (
              <button
                key={index}
                onClick={() => handleAction(action)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  action.destructive
                    ? "bg-ember text-white hover:bg-emberDark"
                    : "bg-marigold text-ink hover:bg-marigold/90"
                }`}
              >
                {action.label}
              </button>
            ))}
            <button
              onClick={() => setSelectedIds(new Set())}
              className="px-3 py-1.5 rounded-md text-sm font-medium text-ink/60 dark:text-mist/60 hover:text-ink dark:hover:text-mist"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {items.map((item) => {
          const id = item[getIdField];
          const isSelected = selectedIds.has(id);
          return renderItem(item, isSelected, () => toggleSelection(id));
        })}
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setShowConfirm(null)} />
          <div className="relative w-full max-w-md bg-mist dark:bg-ink rounded-lg shadow-glass border border-ink/10 dark:border-mist/10 overflow-hidden">
            <div className="p-6">
              <h3 className="text-lg font-display font-medium mb-2">Confirm Action</h3>
              <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">
                This will affect {selectedCount} {selectedCount === 1 ? "item" : "items"}. This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowConfirm(null)}
                  className="px-4 py-2 rounded-md text-sm font-medium text-ink/60 dark:text-mist/60 hover:text-ink dark:hover:text-mist"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmAction}
                  className="px-4 py-2 rounded-md text-sm font-medium bg-ember text-white hover:bg-emberDark"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Checkbox component for individual items
export function SelectableCheckbox({
  isSelected,
  onToggle,
  label,
}: {
  isSelected: boolean;
  onToggle: () => void;
  label?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onToggle}
        className="w-4 h-4 rounded border-ink/20 dark:border-mist/20"
      />
      {label && <span className="text-sm">{label}</span>}
    </div>
  );
}
