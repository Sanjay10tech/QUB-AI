import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: "dark" | "cream";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mono-label inline-flex items-center gap-3",
        tone === "dark" ? "text-gold-300" : "text-gold-600",
        className,
      )}
    >
      <span aria-hidden className={cn("h-px w-8", tone === "dark" ? "bg-gold-400" : "bg-gold-600")} />
      {children}
    </p>
  );
}
