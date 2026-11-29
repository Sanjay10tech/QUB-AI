"use client";

import { useEffect, useState } from "react";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";

/** Returns the id of the section currently crossing the middle of the viewport. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState("home");
  const key = ids.join(",");

  useEffect(() => {
    registerGsap();
    const list = key.split(",");
    const triggers = list
      .map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return ScrollTrigger.create({
          trigger: el,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => {
            if (self.isActive) setActive(id);
            else setActive((cur) => (cur === id ? "home" : cur));
          },
        });
      })
      .filter((t): t is ScrollTrigger => t !== null);
    return () => triggers.forEach((t) => t.kill());
  }, [key]);

  return active;
}
