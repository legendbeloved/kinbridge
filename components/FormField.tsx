"use client";

import { useMemo, useState } from "react";

type Validator = (value: string) => string | null;

type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel" | "date";
  placeholder?: string;
  required?: boolean;
  hint?: string;
  validate?: Validator;
  format?: "phone" | "none";
}

function formatPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 5) return digits;
  if (digits.length <= 10) return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  return digits;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
  hint,
  validate,
  format = "none",
}: FormFieldProps) {
  const [touched, setTouched] = useState(false);

  const error = useMemo(() => {
    if (!touched && !value) return null;
    if (required && !value.trim()) return "This field is required.";
    if (type === "email" && value && !emailPattern.test(value)) return "Enter a valid email address.";
    if (format === "phone" && value.replace(/\D/g, "").length > 0 && value.replace(/\D/g, "").length < 10) {
      return "Enter a 10-digit phone number.";
    }
    return validate?.(value) ?? null;
  }, [touched, value, required, type, format, validate]);

  const valid = Boolean(value.trim()) && !error;

  function handleChange(next: string) {
    if (format === "phone") {
      onChange(formatPhone(next));
      return;
    }
    onChange(next);
  }

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-ink dark:text-mist/60 mb-1.5">
        {label}
        {required && <span className="text-ember"> *</span>}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={hint ? `${name}-hint` : undefined}
          onBlur={() => setTouched(true)}
          onChange={(event) => handleChange(event.target.value)}
          className={`w-full rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm px-3 py-2 transition-colors focus:outline-none focus:border-marigold focus:bg-ink/5 dark:bg-mist/5`}
        />
        {valid && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sage text-xs" aria-hidden="true">
            ✓
          </span>
        )}
      </div>
      {hint && !error && (
        <p id={`${name}-hint`} className="text-xs text-ink/50 dark:text-mist/50 mt-1">
          {hint}
        </p>
      )}
      {error && (
        <p className="text-xs text-ember mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}