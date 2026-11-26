"use client";

import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "destructive" | "text";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
}

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-marigold text-ink font-semibold hover:bg-marigold/90 active:bg-marigold/80 shadow-sm",
  secondary:
    "bg-transparent border border-bridgewater/40 dark:border-bridgewaterDark/40 text-bridgewater dark:text-bridgewaterDark hover:bg-bridgewater/5 dark:hover:bg-bridgewaterDark/10 font-medium",
  ghost:
    "glass-panel text-ink dark:text-mist hover:bg-white/20 dark:hover:bg-white/15 font-medium",
  destructive:
    "bg-ember text-white font-semibold hover:bg-ember/90 active:bg-ember/80 shadow-sm",
  text: "bg-transparent underline-offset-4 hover:underline text-bridgewater dark:text-bridgewaterDark px-1 font-medium",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading,
      disabled,
      className = "",
      icon,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`inline-flex items-center justify-center rounded-lg font-display transition-all duration-200 ease-settle disabled:opacity-40 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
        {...props}
      >
        {loading ? (
          <span
            className="h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin"
            aria-hidden
          />
        ) : (
          icon && <span className="shrink-0">{icon}</span>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

