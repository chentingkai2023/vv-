import { cn } from "@/lib/utils";

export function Badge({ className, variant = "default", ...props }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variant === "secondary" && "border-transparent bg-slate-100 text-slate-700",
        variant === "outline" && "border-slate-200 text-slate-700",
        variant === "default" && "border-transparent bg-blue-600 text-white",
        className
      )}
      {...props}
    />
  );
}
