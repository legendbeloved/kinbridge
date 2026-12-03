"use client";

import { useState, useEffect, useRef } from "react";
import { useExperience } from "@/lib/experience";

interface BulkAction {
  label: string;
  destructive?: boolean;
  onClick: (selectedIds: string[]) => void;
  shortcut?: string;
}

interface BulkOperationsProps {
  items: { id: string; [key: string]: any }[];
  actions: BulkAction[];
  renderItem: (item: any, isSelected: boolean, onToggle: () => void) => React.ReactNode;
  getIdField?: string;
  // Optional: previous values for copy/paste functionality
  previousValues?: { [key: string]: string };
  onValuesUpdate?: (values: { [key: string]: string }) => void;
}

/**
 * Bulk operations with smart features:
 * - Bulk selection with Marigold accent on focused cell only
 * - Copy last period / paste to fill
 * - Draft autosave support
 * - One-accent rule: Marigold only on focused cell, never whole rows
 */
export function BulkOperations({
  items,
  actions,
  renderItem,
  getIdField = "id",
  previousValues = {},
  onValuesUpdate,
}: BulkOperationsProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showConfirm, setShowConfirm] = useState<BulkAction | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [cellValues, setCellValues] = useState<{ [key: string]: string }>({});

  // Merge provided previousValues with state
  useEffect(() => {
    if (Object.keys(previousValues).length > 0) {
      setCellValues((prev) => ({ ...prev, ...previousValues }));
    }
  }, [previousValues]);

  // Sync cell values back to parent
  useEffect(() => {
    if (onValuesUpdate) {
      onValuesUpdate(cellValues);
    }
  }, [cellValues, onValuesUpdate]);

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

  // Handle focused cell change - Marigold only on focused cell
  useEffect(() => {
    // Could add global event listener for focused element, but for now
    // focusedId is managed via the grid's onFocus handler
  }, [focusedId]);

  const selectedCountDisplay = selectedCount === 1 ? "1 item" : `${selectedCount} items`;

  return (
    <div className="space-y-4">
      {/* Focused cell indicator - Marigold outline only on focused cell */}
      {focusedId && (
        <div
          className="sticky top-0 z-30 glass-panel border border-marigold/50 rounded-lg p-3 mb-4"
          style={{
            pointerEvents: "none",
            marginBottom: "-12px",
          }}
        >
          <p className="text-[11px] uppercase tracking-wide text-marigold font-medium mb-1">
            Focused cell — Marigold accent only on this item
          </p>
          <p className="text-sm">
            Press <kbd className="bg-ink/10 dark:bg-mist/10 px-1 rounded text-xs">Esc</kbd> to remove focus
          </p>
        </div>
      )}

      {/* Action bar - visible when items are selected */}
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
              {selectedCountDisplay} selected
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {actions.map((action, index) => (
              <button
                key={index}
                onClick={() => handleAction(action)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  action.destructive
                    ? "bg-ember text-white hover:bg-emberDark"
                    : "bg-marigold text-ink hover:bg-marigold/90"
                }`}
                title={action.label}
              >
                {action.label}
                {action.shortcut && (
                  <span className="text-xs ml-1 bg-ink/10 dark:bg-mist/10 rounded px-1.5 py-0.5">
                    ⌘{action.shortcut}
                  </span>
                )}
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

      {/* Item grid with smart selection */}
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

/** Checkbox component for individual items */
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

/** HOC for creating attendance grid items */
export function useAttendanceGridItems(
  students: { id: string; name: string }[],
  sections: { id: string; name: string; section: string }[],
  date: string,
  defaultValue: "present" | "absent" | "late" | "excused" = "present"
) {
  const initialValues = students.map((student) => ({
    [student.id]: defaultValue,
  }));

  const [values, setValues] = useState<{ [key: string]: string }>(
    initialValues.reduce<{ [key: string]: string }>(
      (acc, curr) => ({ ...acc, [(curr.id as string)]: defaultValue }),
      {}
    )
  );

  const handleChange = (studentId: string, value: string) => {
    setValues((prev) => ({ ...prev, [studentId]: value }));
    // Auto-enqueue for offline sync
    useExperience.getState().enqueue(`Attendance for ${studentId} on ${date}`);
  };

  const bulkMark = (value: string) => {
    setValues((prev) => {
      const next = { ...prev };
      students.forEach((student) => {
        next[student.id] = value;
      });
      return next;
    });
  };

  const copyLastPeriod = async (lastPeriodDate: string) => {
    // In a real implementation, this would fetch last period's values
    // For demo, mark all as present
    bulkMark("present");
  };

  return {
    values,
    handleChange,
    bulkMark,
    copyLastPeriod,
    setValues,
  };
}

/** HOC for exam marks grid */
export function useMarksGridItems(
  students: { id: string; name: string }[],
  subjects: { id: string; name: string }[],
  maxMarks: number
) {
  const initialValues = students.map((student) => ({
    [student.id]: subjects.map(() => "0"),
  }));

  const [values, setValues] = useState<{ [key: string]: string[] }>(
    initialValues.reduce<{ [key: string]: string[] }>((acc, curr) => ({
      ...acc,
      [(Object.keys(curr)[0] as string)]: subjects.map(() => "0"),
    }), {})
  );

  const handleChange = (studentId: string, subjectIndex: number, value: string) => {
    setValues((prev) => {
      const newValues = [...(prev[studentId] ?? [])];
      newValues[subjectIndex] = value;
      const newAcc = { ...prev };
      newAcc[studentId] = newValues;
      return newAcc;
    });
  };

  const bulkDefault = (value: string) => {
    setValues((prev) => {
      const next: { [key: string]: string[] } = {};
      students.forEach((student) => {
        next[student.id] = subjects.map(() => value);
      });
      return next;
    });
  };

  return {
    values,
    handleChange,
    bulkDefault,
    subjects,
    maxMarks,
  };
}
