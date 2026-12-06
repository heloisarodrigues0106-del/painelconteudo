import { cn } from "@/lib/utils";
export const Button = ({ className, ...p }: React.ComponentProps<"button">) =>
  <button className={cn("rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose", className)} {...p} />;
