import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "blue" | "dark" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  size = "md",
  className,
}: BadgeProps) {
  const base =
    "inline-flex items-center gap-1.5 font-medium rounded-full leading-none whitespace-nowrap";

  const sizes = {
    sm: "text-xs px-2.5 py-1",
    md: "text-sm px-3 py-1.5",
  };

  const variants = {
    default:
      "bg-[var(--badge-bg)] text-[var(--badge-text)] border border-[var(--border)]",
    blue: "bg-[var(--accent)] text-white",
    dark: "bg-[#1a1a2e] text-[var(--accent)] border border-[var(--accent)]/20",
    outline:
      "border border-[var(--border)] text-[var(--text-secondary)] bg-transparent",
  };

  return (
    <span className={cn(base, sizes[size], variants[variant], className)}>
      {children}
    </span>
  );
}
