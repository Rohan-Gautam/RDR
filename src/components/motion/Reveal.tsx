"use client";
import { useEffect, useRef } from "react";
export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        el.animate(
          [
            { transform: "translateY(16px)", opacity: 0.35 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 450, easing: "ease-out" },
        );
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}
export function SplitHeadline({ lines }: { lines: string[] }) {
  return (
    <h1>
      {lines.map((l, i) => (
        <div className="overflow-hidden" key={l}>
          <Reveal>{i === lines.length - 1 ? <em>{l}</em> : l} </Reveal>
        </div>
      ))}
    </h1>
  );
}
