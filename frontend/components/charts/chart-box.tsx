"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";


/**
 * Charts are rendered at an explicit pixel width measured from this wrapper.
 * Recharts' ResponsiveContainer kept a stale desktop width after the viewport
 * shrank, which pushed every plot outside its card on phones.
 */
export function ChartBox({
  height,
  children,
}: {
  height: number;
  children: (width: number, height: number) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => setWidth(Math.floor(el.getBoundingClientRect().width));

    measure();
    // Fonts and the 3D hero settle after the first paint; re-measure once more.
    const raf = requestAnimationFrame(measure);
    const settle = window.setTimeout(measure, 300);

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, []);

  return (
    <div ref={ref} className="w-full min-w-0 [contain:inline-size]">
      {width > 0 ? (
        children(width, height)
      ) : (
        <div style={{ height }} aria-hidden="true" />
      )}
    </div>
  );
}
