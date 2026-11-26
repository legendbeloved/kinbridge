"use client";

import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "destructive" | "text";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
}

const sizeClasses: Record<Size, string> = {
  sm: "h-10 px-4 text-xs gap-2 rounded-md min-h-[44px]",
  md: "h-12 px-6 text-sm gap-3 rounded-md min-h-[44px]",
  lg: "h-14 px-8 text-base gap-4 rounded-md min-h-[48px]",
};

const variantClasses: Record<Variant, string> = {
  primary:
    "inline-flex items-center justify-center rounded-md bg-marigold text-ink font-medium hover:bg-marigold/90 active:bg-marigold/80 shadow-sm focus-visible:ring-2 focus-visible:ring-bridgeware focus-visible:ring-offset-2 transition-colors duration-150 ease-settle",
  secondary:
    "inline-flex items-center justify-center rounded-md bg-transparent border border-bridgeware/40 dark:border-bridgewareDark/40 text-bridgeware dark:text-bridgewareDark hover:bg-bridgeware/5 dark:hover:bg-mist/8 font-medium focus-visible:ring-2 focus-visible:ring-bridgeware focus-visible:ring-offset-2 transition-colors duration-150 ease-settle",
  ghost:
    "inline-flex items-center justify-center rounded-md glass-panel text-ink dark:text-mist hover:bg-white/20 dark:hover:bg-white/15 font-medium focus-visible:ring-2 focus-visible:ring-bridgeware focus-visible:ring-offset-2 transition-colors duration-150 ease-settle",
  destructive:
    "inline-flex items-center justify-center rounded-md bg-ember text-white font-medium hover:bg-ember/90 active:bg-ember/80 shadow-sm focus-visible:ring-2 focus-visible:ring-bridgeware focus-visible:ring-offset-2 transition-colors duration-150 ease-settle",
  text:
    "inline-flex items-center justify-center rounded-lg underline-offset-4 hover:underline text-bridgewater dark:text-bridgewaterDark px-2 font-medium focus-visible:ring-2 focus-visible:ring-bridgeware focus-visible:ring-offset-2 transition-colors duration-150 ease-settle",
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
        className={`${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
        {...props}
      >
        {loading ? (
          <span
            className="flex-1 h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0"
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