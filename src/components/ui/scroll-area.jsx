import { cn } from "@/lib/utils";

export function ScrollArea({ className, children, ...props }) {
  return (
    <div className={cn("min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain", className)} {...props}>
      {children}
    </div>
  );
}
