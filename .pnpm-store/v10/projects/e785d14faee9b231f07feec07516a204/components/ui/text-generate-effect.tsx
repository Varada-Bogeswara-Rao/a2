"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  duration = 0.5,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}) => {
  const chars = useMemo(() => Array.from(words), [words]);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const total = chars.length;
    if (total === 0) return;
    const stepMs = Math.max(12, Math.floor((duration * 1000) / total));
    const timer = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= total) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [chars.length, duration]);

  return (
    <div className={cn("font-bold", className)}>
      <div className="mt-4 dark:text-white text-black text-2xl leading-snug tracking-wide">
        <motion.span className="whitespace-pre-wrap">
          {chars.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className={cn(
                "transition-opacity duration-150",
                idx < visibleCount ? "opacity-100" : "opacity-0",
              )}
            >
              {char}
            </span>
          ))}
        </motion.span>
      </div>
    </div>
  );
};
