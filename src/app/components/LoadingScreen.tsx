"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";

const hellos = [
  "Halo",
  "Hello",
  "Hola",
  "Bonjour",
  "Ciao",
  "Olá",
  "こんにちは",
  "مرحبا",
  "안녕하세요",
  "Xin chào",
  "Γειά σου",
  "नमस्ते",
  "Привет",
  "你好",
];

type Phase = "cycling" | "exiting";

export default function LoadingScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("cycling");
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (phase !== "cycling") return;
    const WORD_DURATION = 200;

    const interval = setInterval(() => {
      setIdx((prev) => {
        const next = prev + 1;
        if (next >= hellos.length) {
          clearInterval(interval);
          setTimeout(() => setPhase("exiting"), 320);
          return prev;
        }
        return next;
      });
    }, WORD_DURATION);

    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (!wordRef.current) return;
    animate(wordRef.current, {
      opacity: [0, 1],
      scale: [0.88, 1],
      duration: 320,
      ease: "outExpo",
    });
  }, [idx]);

  useEffect(() => {
    if (phase !== "exiting") return;
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      onComplete();
      return;
    }

    const exit = animate(container, {
      clipPath: ["inset(0 0% 0 0)", "inset(0 0% 100% 0)"],
      duration: 750,
      ease: "inOutQuart",
      onComplete,
    });

    animate(inner, {
      y: -30,
      opacity: [1, 0],
      scale: 0.96,
      duration: 500,
      ease: "inQuad",
    });

    return () => {
      exit.revert();
    };
  }, [phase, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-999 bg-background flex flex-col items-center justify-center gap-6"
      style={{ clipPath: "inset(0 0% 0 0)" }}
    >
      <div ref={innerRef} className="flex flex-col items-center gap-4">
        <div className="min-h-[1.5em] flex items-center justify-center px-10 py-2">
          <div
            ref={wordRef}
            key={idx}
            className="text-5xl sm:text-7xl font-bold text-foreground tracking-tight leading-tight"
          >
            {hellos[idx]}
          </div>
        </div>
        <p className="text-foreground/40 text-xs tracking-[0.4em] uppercase">
          greetings
        </p>
      </div>
    </div>
  );
}
