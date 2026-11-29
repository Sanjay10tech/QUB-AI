import { cn } from "@/lib/cn";

export function Tag({
  children,
  tone = "dark",
}: {
  children: React.ReactNode;
  tone?: "dark" | "cream";
}) {
  return (
    <span
      className={cn(
        "mono-label inline-flex items-center rounded-full border px-3 py-1.5 text-[11px]",
        tone === "dark"
          ? "border-white/10 text-slate-300"
          : "border-cream-200 bg-cream-50 text-ink-cream/70",
      )}
    >
      {children}
    </span>
  );
}
