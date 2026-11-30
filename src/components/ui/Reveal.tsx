"use client";

import { useGsapReveal } from "@/hooks/useGsapReveal";

type Props = {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  stagger?: number;
  id?: string;
  /** Marks the element as a deep-link target that needs space under the fixed nav. */
  anchor?: boolean;
};

/** Wrapper that reveals itself, or its `[data-reveal]` children, on scroll. */
export function Reveal({ children, className, y, delay, stagger, id, anchor }: Props) {
  const ref = useGsapReveal<HTMLDivElement>({ y, delay, stagger });
  return (
    <div ref={ref} id={id} data-anchor={anchor ? "" : undefined} className={className}>
      {children}
    </div>
  );
}
