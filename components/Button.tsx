"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "destructive" | "text";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-base",
  lg: "h-12 px-6 text-md",
};

const variantClasses: Record<Variant, string> = {
  primary: "bg-marigold text-ink hover:brightness-105 active:brightness-95 shadow-glow",
  secondary: "bg-transparent border border-bridgewater text-bridgewater hover:bg-bridgewater/5 dark:text-bridgewaterDark dark:border-bridgewaterDark",
  ghost: "glass-panel text-ink dark:text-mist hover:bg-white/10",
  destructive: "bg-ember text-white hover:brightness-105",
  text: "bg-transparent underline-offset-4 hover:underline text-bridgewater dark:text-bridgewaterDark px-1",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", loading, disabled, className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`inline-flex items-center justify-center gap-2 rounded-md font-display font-medium transition-all duration-200 ease-settle disabled:opacity-40 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
        {...props}
      >
        {loading && (
          <span className="h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin" aria-hidden />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
