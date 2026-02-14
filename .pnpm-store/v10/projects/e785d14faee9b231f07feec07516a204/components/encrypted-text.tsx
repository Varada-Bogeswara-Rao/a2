"use client";

import { useEffect, useMemo, useState } from "react";

export default function EncryptedText({
  text,
  className,
  speed = 28,
}: {
  text: string;
  className?: string;
  speed?: number;
}) {
  const [output, setOutput] = useState(text);
  const chars = useMemo(() => "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*", []);

  useEffect(() => {
    let frame = 0;
    const total = text.length;
    const timer = window.setInterval(() => {
      frame += 1;
      const reveal = Math.min(total, Math.floor(frame * 0.8));
      const next = text
        .split("")
        .map((c, i) => {
          if (c === " ") return " ";
          if (i < reveal) return text[i];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      setOutput(next);
      if (reveal >= total) window.clearInterval(timer);
    }, speed);
    return () => window.clearInterval(timer);
  }, [chars, speed, text]);

  return <span className={className}>{output}</span>;
}
