import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      className={cn(
        "text-2xl font-bold text-foreground hover:text-primary transition-colors font-headline",
        className,
      )}
    >
      Muhammad Zaheer
    </a>
  );
}
