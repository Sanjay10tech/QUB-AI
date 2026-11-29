"use client";

import { scrollToHash } from "@/lib/lenis";

/** Same-page anchor that scrolls through Lenis. */
export function AnchorLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        if (!href.startsWith("#")) return;
        e.preventDefault();
        scrollToHash(href);
      }}
    >
      {children}
    </a>
  );
}
