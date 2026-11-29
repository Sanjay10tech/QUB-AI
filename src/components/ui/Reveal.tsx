"use client";

import { useGsapReveal } from "@/hooks/useGsapReveal";

type Props = {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  stagger?: number;
};

/** Wrapper that reveals itself, or its `[data-reveal]` children, on scroll. */
export function Reveal({ children, className, y, delay, stagger }: Props) {
  const ref = useGsapReveal<HTMLDivElement>({ y, delay, stagger });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
