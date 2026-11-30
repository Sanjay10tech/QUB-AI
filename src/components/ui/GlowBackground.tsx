import { cn } from "@/lib/cn";

/**
 * Ambient green glow with grid and noise. Purely decorative.
 * The drift animation only runs from the md breakpoint up and the blur is smaller below it,
 * which keeps phones from repainting large blurred layers every frame.
 */
export function GlowBackground({ className, grid = true }: { className?: string; grid?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute left-1/2 top-[-18%] h-[720px] w-[900px] max-w-[160vw] -translate-x-1/2 rounded-full bg-glow/30 blur-[70px] md:blur-[120px] md:animate-glow-drift md:will-change-transform" />
      <div className="absolute bottom-[-20%] left-[-12%] h-[560px] w-[640px] max-w-[120vw] rounded-full bg-glow-deep/25 blur-[70px] md:blur-[120px] md:animate-glow-drift-slow md:will-change-transform" />
      <div className="absolute right-[-10%] top-[30%] h-[420px] w-[420px] rounded-full bg-mint/10 blur-[70px] md:blur-[110px] md:animate-glow-drift md:will-change-transform" />
      {grid && <div className="bg-grid absolute inset-0" />}
      <div className="noise absolute inset-0" />
    </div>
  );
}
