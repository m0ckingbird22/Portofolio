"use client";
import { useEffect, useRef } from "react";

export function useScrollBlur<T extends HTMLElement>(maxBlur = 12) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const outgoing = Math.min(1, Math.max(0, -rect.top / rect.height));
      const incoming =
        rect.top > 0
          ? Math.min(1, rect.top / window.innerHeight)
          : 0;
      const blur = outgoing * maxBlur + incoming * (maxBlur * 0.4);
      el.style.filter = `blur(${blur.toFixed(2)}px)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [maxBlur]);

  return ref;
}
