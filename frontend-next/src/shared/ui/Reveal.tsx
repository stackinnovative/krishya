"use client";

import { useEffect, useRef, useState } from "react";

export type RevealDirection = "left" | "right" | "up";

const SHOWN_CLASS: Record<RevealDirection, string> = {
  left: "animate-reveal-left",
  right: "animate-reveal-right",
  up: "animate-reveal-up",
};

/**
 * Brings one piece of a page in from the side (or up) the first time it nears the screen,
 * then stops watching it, so it animates once only. `delay` staggers pieces that arrive together
 * (a row of cards). It starts while the piece is still just below the fold, so the motion is
 * visible as the visitor scrolls. The content is already in the HTML, so crawlers and visitors
 * who don't run JavaScript still see it. Visitors who ask for reduced motion get it straight away.
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 15% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className} ${shown ? SHOWN_CLASS[direction] : "opacity-0"}`} style={delay ? { animationDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
