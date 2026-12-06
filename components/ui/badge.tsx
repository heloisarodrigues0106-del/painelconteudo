import { cn } from "@/lib/utils";
export const Badge = ({ className, ...p }: React.ComponentProps<"span">) =>
  <span className={cn("inline-flex rounded-md bg-primary/40 px-2 py-0.5 text-xs font-medium text-rose", className)} {...p} />;
