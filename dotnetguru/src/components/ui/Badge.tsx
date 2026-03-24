import { cn } from "@/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline" | "glow";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variant === "default" && "bg-white/5 border-white/10 text-gray-300",
        variant === "outline" && "bg-transparent border-current",
        variant === "glow" && "bg-brand-500/10 border-brand-500/30 text-brand-400",
        className
      )}
    >
      {children}
    </span>
  );
}
