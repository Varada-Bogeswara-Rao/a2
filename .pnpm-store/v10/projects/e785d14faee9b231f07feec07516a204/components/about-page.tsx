"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  TextRevealCard,
  TextRevealCardDescription,
  TextRevealCardTitle,
} from "@/components/ui/text-reveal-card";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";

type Founder = {
  name: string;
  role: string;
  image: string;
};

const founders: Founder[] = [
  {
    name: "Ari Sen",
    role: "Product Founder",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Mila Hart",
    role: "Engineering Founder",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Noah Vale",
    role: "Design Systems Founder",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
  },
];

const principles = [
  {
    title: "Simplicity First",
    description:
      "We remove complexity before adding features. Fewer moving parts means faster learning loops and lower long-term cost.",
    content: (
      <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(25,117,103,.45),transparent_45%)]">
        <div className="h-28 w-28 rounded-full border border-white/20 bg-white/5" />
      </div>
    ),
  },
  {
    title: "Velocity With Guardrails",
    description:
      "Shipping fast only matters when quality keeps up. Every delivery path is paired with observability and rollback plans.",
    content: (
      <div className="flex h-full items-center justify-center">
        <div className="h-40 w-40 rotate-12 border border-white/20 bg-[linear-gradient(135deg,rgba(166,100,63,.35),transparent)]" />
      </div>
    ),
  },
  {
    title: "Founder-Level Ownership",
    description:
      "We operate like internal founders: pragmatic decisions, honest tradeoffs, and relentless accountability to outcomes.",
    content: (
      <div className="flex h-full items-center justify-center">
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-5 w-5 rounded-sm bg-white/15" />
          ))}
        </div>
      </div>
    ),
  },
];

type Drop = { id: number; x: number; y: number };

function SplashCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 26 });
  const sy = useSpring(y, { stiffness: 280, damping: 26 });
  const [drops, setDrops] = useState<Drop[]>([]);

  useEffect(() => {
    let last = 0;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const now = performance.now();
      if (now - last > 60) {
        last = now;
        const id = Math.floor(now * 1000 + Math.random() * 1000);
        setDrops((p) => [...p, { id, x: e.clientX, y: e.clientY }].slice(-30));
        setTimeout(() => setDrops((p) => p.filter((d) => d.id !== id)), 320);
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden>
      <motion.div
        className="absolute h-4 w-4 rounded-full bg-[var(--accent-primary)]"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      />
      {drops.map((d, i) => (
        <motion.span
          key={d.id}
          className="absolute rounded-full bg-[var(--accent-copper)]/60"
          style={{ left: d.x, top: d.y, width: 4 + (i % 3), height: 4 + (i % 3) }}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.28 }}
        />
      ))}
    </div>
  );
}

function HoverMembers() {
  const [active, setActive] = useState<Founder | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });

  return (
    <section className="mx-auto max-w-6xl px-6 py-18">
      <p className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--text-primary)]/85">Founders</p>
      <div
        className="relative mt-8"
        onMouseMove={(e) => {
          mx.set(e.clientX + 28);
          my.set(e.clientY - 36);
        }}
      >
        <div className="space-y-3">
          {founders.map((founder) => (
            <button
              key={founder.name}
              onMouseEnter={() => setActive(founder)}
              onMouseLeave={() => setActive(null)}
              className="font-display block text-left text-5xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]/90 transition hover:text-[var(--text-primary)] md:text-7xl"
            >
              {founder.name}
              <span className="font-ui ml-4 text-xs uppercase tracking-[0.16em] text-[var(--text-primary)]/80">
                {founder.role}
              </span>
            </button>
          ))}
        </div>
        {active ? (
          <motion.div
            className="pointer-events-none fixed z-40 h-56 w-44 overflow-hidden rounded-2xl border border-white/20"
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${active.image})` }}
            />
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

export default function AboutPage() {
  const nav = useMemo(
    () => [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/work", label: "Work" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
    [],
  );

  return (
    <div className="relative">
      <SplashCursor />
      <header className="fixed left-1/2 top-5 z-50 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-full border border-white/15 bg-[var(--surface-secondary)]/80 px-5 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--text-primary)]">
            AGENCY
          </Link>
          <div className="flex items-center gap-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-ui text-[11px] uppercase tracking-[0.16em] text-[var(--text-primary)]/80 hover:text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <section id="story" className="mx-auto max-w-4xl px-6 pt-30 pb-14">
        <p className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--text-primary)]/85">Founder-led narrative</p>
        <h1 className="font-display mt-4 text-5xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-7xl">
          Built by founders, for founders.
        </h1>
        <p className="font-ui mt-6 text-base leading-relaxed text-[var(--text-primary)]/92">
          We started this studio after shipping products under real constraints:
          tight runway, high stakes, and no tolerance for fragile systems.
        </p>
        <div className="mt-10 flex justify-center">
          <TextRevealCard
            text="Clean code isn't optional. It's how we work."
            revealText="Clean code isn't optional. It's how we work."
            className="w-full max-w-3xl bg-[var(--surface-secondary)]"
          >
            <TextRevealCardTitle className="font-ui uppercase tracking-[0.14em] text-[var(--text-primary)]">
              Our standard
            </TextRevealCardTitle>
            <TextRevealCardDescription className="font-ui text-[var(--text-primary)]/82">
              Move your pointer across the quote to reveal the principle.
            </TextRevealCardDescription>
          </TextRevealCard>
        </div>
      </section>

      <section id="team">
        <HoverMembers />
      </section>

      <section id="values" className="mx-auto max-w-6xl px-6 py-16">
        <p className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--text-primary)]/85">Principles</p>
        <h2 className="font-display mt-3 text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
          How we operate
        </h2>
        <div className="mt-8">
          <StickyScroll
            content={principles}
            contentClassName="h-72 w-96 border border-white/15 bg-[var(--surface-secondary)]/75"
          />
        </div>
      </section>
    </div>
  );
}
