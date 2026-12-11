import { cn } from "@/lib/cn";

type Props = {
  id: string;
  tone?: "dark" | "cream";
  /** Round the top corners to overlap the previous section. */
  rounded?: boolean;
  className?: string;
  labelledBy?: string;
  children: React.ReactNode;
};

export function Section({ id, tone = "dark", rounded = false, className, labelledBy, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative overflow-clip section-y",
        tone === "dark" ? "bg-ink-950 text-fog" : "bg-cream-50 text-ink-cream",
        rounded && "-mt-8 rounded-t-[32px] z-10",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  id,
  tone = "dark",
  children,
  className,
}: {
  id: string;
  tone?: "dark" | "cream";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "font-mono text-[30px] leading-[1.12] tracking-[-0.035em] font-medium md:text-[42px] text-balance",
        tone === "dark" ? "text-fog" : "text-ink-cream",
        className,
      )}
    >
      {children}
    </h2>
  );
}
