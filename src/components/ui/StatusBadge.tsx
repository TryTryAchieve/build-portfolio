import type { PortfolioStatus } from "@prisma/client";

const statusConfig: Record<
  PortfolioStatus,
  { label: string; color: string; bg: string }
> = {
  DRAFT: { label: "Draft", color: "text-on-surface-variant", bg: "bg-surface-container-highest" },
  BUILDING: { label: "Building", color: "text-warning", bg: "bg-warning/10" },
  LIVE: { label: "Live", color: "text-success", bg: "bg-success/10" },
  ERROR: { label: "Error", color: "text-error", bg: "bg-error/10" },
};

interface StatusBadgeProps {
  status: PortfolioStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const { label, color, bg } = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-xs uppercase tracking-wider ${color} ${bg}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${color} bg-current`} />
      {label}
    </span>
  );
}
