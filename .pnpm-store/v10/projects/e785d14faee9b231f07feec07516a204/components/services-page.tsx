"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  siNextdotjs,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siFramer,
  siNodedotjs,
} from "simple-icons";

import { HeroHighlight, Highlight } from "@/components/ui/hero-highlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { cn } from "@/lib/utils";

type Service = {
  title: string;
  badge: string;
  summary: string;
  deliverables: string[];
};

const services: Service[] = [
  {
    title: "MVP Development",
    badge: "01 / Build",
    summary: "From product framing to launch-ready v1 in focused engineering cycles.",
    deliverables: [
      "Product architecture and technical scoping",
      "Auth, data model, and API foundations",
      "Core flow implementation with analytics hooks",
      "Deployment pipeline and release checklist",
    ],
  },
  {
    title: "Web Platforms",
    badge: "02 / Scale",
    summary: "High-performance web systems engineered for conversion, velocity, and maintainability.",
    deliverables: [
      "Design system implementation with reusable primitives",
      "Server/client boundary optimization",
      "SEO, performance budgets, and instrumentation",
      "CI gating for quality and regression control",
    ],
  },
  {
    title: "App Engineering",
    badge: "03 / Mobile",
    summary: "Cross-platform mobile experiences with production-grade architecture and DX.",
    deliverables: [
      "React Native architecture and navigation maps",
      "State/data synchronization strategy",
      "Push notifications and in-app event telemetry",
      "Store readiness and release orchestration",
    ],
  },
  {
    title: "Maintenance Ops",
    badge: "04 / Operate",
    summary: "Reliable post-launch operations that protect uptime and iteration speed.",
    deliverables: [
      "Incident triage and SLA-based response",
      "Dependency upgrades and security patch flow",
      "Performance profiling and hot-path optimization",
      "Roadmap backlog grooming and monthly releases",
    ],
  },
];

const stack = [
  siNextdotjs,
  siReact,
  siTailwindcss,
  siSupabase,
  siTypescript,
  siVercel,
  siFramer,
  siNodedotjs,
];

function SplashCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 26 });
  const sy = useSpring(y, { stiffness: 260, damping: 26 });
  const [drops, setDrops] = useState<{ id: number; x: number; y: number }[]>([]);
  const tick = useRef(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const now = performance.now();
      if (now - tick.current > 60) {
        tick.current = now;
        const id = now + Math.random();
        setDrops((prev) => [...prev, { id, x: e.clientX, y: e.clientY }].slice(-40));
        setTimeout(() => {
          setDrops((prev) => prev.filter((d) => d.id !== id));
        }, 380);
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute h-5 w-5 rounded-full bg-[var(--accent-primary)]/80 blur-[1px]"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      />
      {drops.map((drop, i) => (
        <motion.span
          key={drop.id}
          className="absolute rounded-full bg-[var(--accent-copper)]/60"
          style={{ left: drop.x, top: drop.y, width: 5 + (i % 4), height: 5 + (i % 4) }}
          initial={{ opacity: 0.9, scale: 1 }}
          animate={{ opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.36, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function ServiceVisual({ title }: { title: string }) {
  return (
    <CardSpotlight
      radius={300}
      color="rgba(25,117,103,0.4)"
      className="h-full min-h-72 border-white/15 bg-[var(--surface-secondary)] p-0"
    >
      <div className="relative flex h-full flex-col justify-between p-8">
        <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Technical View
        </p>
        <h3 className="font-display text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {title}
        </h3>
        <div className="font-ui space-y-2 text-xs text-[var(--text-muted)]">
          <p>{">"} Runtime metrics active</p>
          <p>{">"} Deployment health nominal</p>
          <p>{">"} Dependency graph synchronized</p>
        </div>
      </div>
    </CardSpotlight>
  );
}

function TechLogo({ title, path, hex }: { title: string; path: string; hex: string }) {
  const [flash, setFlash] = useState(false);

  return (
    <motion.div
      onHoverStart={() => {
        setFlash(true);
        setTimeout(() => setFlash(false), 650);
      }}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-white/10 bg-[var(--surface-secondary)]/70 p-5"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 transition-colors duration-300"
        fill={flash ? `#${hex}` : "currentColor"}
        style={{ color: flash ? `#${hex}` : "var(--text-muted)" }}
        aria-label={title}
      >
        <path d={path} />
      </svg>
      <p className="font-ui mt-3 text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">{title}</p>
    </motion.div>
  );
}

export default function ServicesPage() {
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
                className="font-ui text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <section id="overview" className="pt-24">
        <HeroHighlight
          containerClassName="h-[72vh] min-h-[38rem] bg-transparent dark:bg-transparent"
          className="mx-auto max-w-4xl px-6 text-center"
        >
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
            Services Deep Dive
          </p>
          <h1 className="font-display mt-4 text-5xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-7xl">
            <Highlight className="rounded-none bg-gradient-to-r from-[var(--accent-primary)]/70 to-[var(--accent-copper)]/70 px-3">
              Build. Launch. Maintain.
            </Highlight>
          </h1>
          <TextGenerateEffect
            words="$ boot agency/services --mode production  |  Technical execution for MVP, Web, App, and Maintenance."
            className="font-ui mt-6 text-left text-sm text-[var(--text-muted)]"
            duration={0.45}
            filter={false}
          />
        </HeroHighlight>
      </section>

      <section id="details" className="mx-auto max-w-6xl px-6 py-16">
        <div className="space-y-16">
          {services.map((service, idx) => (
            <article
              key={service.title}
              className="grid gap-8 rounded-3xl border border-white/10 bg-[var(--surface-secondary)]/35 p-6 md:grid-cols-2 md:p-8"
            >
              <div className={cn(idx % 2 === 1 ? "md:order-2" : "")}>
                <p className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{service.badge}</p>
                <h2 className="font-display mt-3 text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
                  {service.title}
                </h2>
                <p className="font-ui mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                  {service.summary}
                </p>
                <ul className="font-ui mt-7 space-y-2 text-xs uppercase tracking-[0.12em] text-[var(--text-primary)]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="border-l border-white/20 pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn("min-h-72", idx % 2 === 1 ? "md:order-1" : "")}>
                <ServiceVisual title={service.title} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="stack" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
          Technology stack
        </h2>
        <p className="font-ui mt-3 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
          Monochrome by default. Color restores briefly on hover.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stack.map((icon) => (
            <TechLogo key={icon.slug} title={icon.title} path={icon.path} hex={icon.hex} />
          ))}
        </div>
      </section>
    </div>
  );
}
