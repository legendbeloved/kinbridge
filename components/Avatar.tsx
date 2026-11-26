"use client";

type Size = "sm" | "md" | "lg";

const sizeMap: Record<Size, { px: number; text: string }> = {
  sm: { px: 28, text: "text-xs" },
  md: { px: 36, text: "text-sm" },
  lg: { px: 48, text: "text-base" },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Avatar({ name, size = "md" }: { name: string; size?: Size }) {
  const { px, text } = sizeMap[size];
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-bridgewater text-mist font-semibold font-display shrink-0 ${text}`}
      style={{ width: px, height: px }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}
