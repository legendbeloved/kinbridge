"use client";

import { useState } from "react";

type SmartDatePickerProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function SmartDatePicker({ value, onChange, disabled }: SmartDatePickerProps) {
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(() => {
    if (value) {
      const parsed = new Date(value);
      return isNaN(parsed.getTime()) ? null : parsed;
    }
    return null;
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = new Date(e.target.value);
    setSelectedDate(isNaN(parsed.getTime()) ? null : parsed);
    onChange(e.target.value);
  };

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const dayShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  if (!open) {
    return (
      <div className="relative">
        <input
          value={value}
          onClick={() => setOpen(true)}
          onChange={handleChange}
          className="w-full rounded-md border border-bridgewater/15 dark:border-mist/15 bg-transparent text-sm px-3 py-2 focus:outline-none focus:border-marigold dark:bg-mist/5"
          placeholder="Select date"
          disabled={disabled}
          readOnly
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-bridgewater/20 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="max-w-sm w-full max-h-[90vh] overflow-y-auto bg-mist dark:bg-ink rounded-xl p-4 sm:p-6 shadow-glass border border-bridgewater/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-medium text-bridgewater">Select Date</h3>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-bridgewater/60 dark:text-mist/60 hover:text-bridgewater"
          >
            ✕
          </button>
        </div>

        {/* Month grid */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-4">
          {months.map((month, mIndex) => (
            <div
              key={month}
              className={`py-1.5 px-2 rounded-md cursor-pointer text-xs capitalize ${
                selectedDate?.getMonth() === mIndex
                  ? "bg-bridgewater/10 text-bridgewater"
                  : "text-ink/60 dark:text-mist/60 hover:bg-bridgewater/5 dark:hover:bg-mist/5"
              }`}
              onClick={() => {
                const d = new Date(selectedDate ?? new Date());
                d.setMonth(mIndex);
                setSelectedDate(d);
              }}
            >
              {month}
            </div>
          ))}
        </div>

        {/* Day-of-week headers */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {dayShort.map((day) => (
            <div
              key={day}
              className="py-1 text-center text-xs font-medium text-ink/40 dark:text-mist/40"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Day numbers */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
            const isSelected = selectedDate?.getDate() === day;
            return (
              <div
                key={day}
                onClick={() => {
                  const d = new Date(selectedDate ?? new Date());
                  d.setDate(day);
                  setSelectedDate(d);
                }}
                className={`py-1 rounded-md cursor-pointer text-sm text-center font-medium ${
                  isSelected
                    ? "bg-bridgewater/15 text-bridgewater"
                    : "text-ink/70 dark:text-mist/60 hover:bg-bridgewater/5 dark:hover:bg-mist/5"
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="px-4 py-2 rounded-md text-sm font-medium text-ink/60 dark:text-mist/60 hover:bg-ink/5 dark:hover:bg-mist/5"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              const d = selectedDate ?? new Date();
              const formatted = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
              onChange(formatted);
              setOpen(false);
            }}
            className="px-4 py-2 rounded-md text-sm font-medium bg-bridgewater text-white"
          >
            Select
          </button>
        </div>
      </div>
    </div>
  );
}
