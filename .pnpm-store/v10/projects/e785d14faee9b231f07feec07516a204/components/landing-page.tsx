"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Binary,
  Boxes,
  Briefcase,
  Cpu,
  Radar,
} from "lucide-react";
import {
  siFramer,
  siNextdotjs,
  siRadixui,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

import DecryptedText from "@/components/DecryptedText";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Button } from "@/components/ui/button";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { cn } from "@/lib/utils";

type Service = {
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  className: string;
};

type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  x: number;
  y: number;
};

const services: Service[] = [
  {
    name: "AI Product Sprints",
    description: "Founder-facing discovery to ship validated AI features in 14 days.",
    icon: Cpu,
    className: "lg:col-span-2",
  },
  {
    name: "MVP Engineering",
    description: "Lean full-stack delivery for high-velocity startup launches.",
    icon: Boxes,
    className: "lg:col-span-1",
  },
  {
    name: "Growth Systems",
    description: "Lifecycle analytics, onboarding funnels, and conversion diagnostics.",
    icon: Radar,
    className: "lg:col-span-1",
  },
  {
    name: "CTO Advisory",
    description: "Architecture reviews, hiring loops, and roadmap risk control.",
    icon: Briefcase,
    className: "lg:col-span-2",
  },
];

const projects: Project[] = [
  {
    id: "01",
    title: "Atlas Copilot",
    category: "AI Support Ops",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
    x: 8,
    y: 16,
  },
  {
    id: "02",
    title: "Pulse Ledger",
    category: "Fintech Workflow",
    image:
      "https://images.unsplash.com/photo-1551281044-8b4d7f97fe10?auto=format&fit=crop&w=900&q=80",
    x: 44,
    y: 10,
  },
  {
    id: "03",
    title: "Nexa Labs",
    category: "Data Platform",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=900&q=80",
    x: 72,
    y: 48,
  },
  {
    id: "04",
    title: "Kernel Growth",
    category: "SaaS Scale",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    x: 18,
    y: 56,
  },
];

const stackIcons = [
  siNextdotjs,
  siReact,
  siTailwindcss,
  siRadixui,
  siFramer,
  siVercel,
  siTypescript,
];

type Spark = { id: number; x: number; y: number };

function useFloatingNav() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let prev = window.scrollY;
    const onScroll = () => {
      const curr = window.scrollY;
      setShow(curr > 120 && curr < prev);
      prev = curr;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return show;
}

function GhostCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const trailX = useSpring(cursorX, { stiffness: 320, damping: 28 });
  const trailY = useSpring(cursorY, { stiffness: 320, damping: 28 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[90] h-3 w-3 rounded-full bg-[var(--accent-primary)]"
        style={{ x: trailX, y: trailY, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[89] h-8 w-8 rounded-full border border-[var(--text-primary)]/40"
        style={{ x: trailX, y: trailY, translateX: "-50%", translateY: "-50%" }}
      />
    </>
  );
}

function ClickSparks() {
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const seed = Date.now();
      const group = Array.from({ length: 12 }, (_, i) => ({
        id: seed + i,
        x: e.clientX,
        y: e.clientY,
      }));
      setSparks((prev) => [...prev, ...group]);
      window.setTimeout(() => {
        setSparks((prev) => prev.filter((s) => !group.some((g) => g.id === s.id)));
      }, 450);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[95]">
      {sparks.map((spark, i) => {
        const angle = (i % 12) * 30;
        const distance = 28 + (i % 6) * 6;
        const dx = Math.cos((angle * Math.PI) / 180) * distance;
        const dy = Math.sin((angle * Math.PI) / 180) * distance;
        return (
          <motion.span
            key={spark.id}
            className="absolute h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
            initial={{ x: spark.x, y: spark.y, opacity: 1, scale: 1 }}
            animate={{ x: spark.x + dx, y: spark.y + dy, opacity: 0, scale: 0.2 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}

function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[22rem] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">01 / Services</p>
      <h2 className="font-display mt-3 text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
        Asymmetrical capability architecture
      </h2>
      <BentoGrid className="mt-12">
        {services.map((service) => (
          <CardContainer key={service.name} containerClassName="py-0" className={service.className}>
            <CardBody className="h-full w-full rounded-2xl border border-white/10 bg-[var(--surface-secondary)] p-6 shadow-[0_24px_80px_-36px_rgba(0,0,0,.7)]">
              <CardItem translateZ={40} className="flex items-center gap-3">
                <service.icon className="h-5 w-5 text-[var(--accent-primary)]" />
                <span className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Capability</span>
              </CardItem>
              <CardItem translateZ={65} className="mt-6 font-display text-3xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
                {service.name}
              </CardItem>
              <CardItem translateZ={80} className="mt-5 font-ui text-sm leading-relaxed text-[var(--text-muted)]">
                {service.description}
              </CardItem>
              <CardItem
                translateZ={95}
                className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top_right,rgba(25,117,103,0.24),transparent_55%)]"
              />
            </CardBody>
          </CardContainer>
        ))}
      </BentoGrid>
    </section>
  );
}

function WorkSection() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  return (
    <section id="work" className="relative min-h-screen py-10">
      <div className="mx-auto flex h-[100dvh] max-w-7xl flex-col px-6">
        <p className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">02 / Work</p>
        <h2 className="font-display mt-3 text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
          Drag to explore the project field
        </h2>
        <div className="mt-8 flex-1 overflow-hidden rounded-3xl border border-white/10 bg-[var(--surface-secondary)]/70">
          <motion.div
            drag
            dragMomentum
            dragElastic={0.08}
            dragConstraints={{ left: -760, right: 300, top: -460, bottom: 280 }}
            className="relative h-full min-w-[96rem] cursor-grab active:cursor-grabbing"
          >
            {projects.map((project) => (
              <article
                key={project.id}
                className="absolute h-56 w-80 overflow-hidden rounded-2xl border border-white/10 bg-[#171412]"
                style={{ left: `${project.x}%`, top: `${project.y}%` }}
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  setPointer({ x, y });
                }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-300"
                  style={{
                    backgroundImage: `url(${project.image})`,
                    opacity: hovered === project.id ? 1 : 0,
                    clipPath: `circle(24% at ${pointer.x}% ${pointer.y}%)`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {project.id} / {project.category}
                  </p>
                  <p className="font-display text-2xl tracking-[-0.02em] text-[var(--text-primary)]">
                    {project.title}
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LogoCloud() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">03 / Stack</p>
      <h2 className="font-display mt-3 text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
        Production stack, vector-clean
      </h2>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
        {stackIcons.map((icon) => (
          <div
            key={icon.slug}
            className="group rounded-2xl border border-white/10 bg-[var(--surface-secondary)]/60 p-5 transition-transform hover:-translate-y-1"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8 text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]"
              fill="currentColor"
              aria-label={icon.title}
            >
              <path d={icon.path} />
            </svg>
            <p className="font-ui mt-3 text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">{icon.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Hero() {
  return (
    <AuroraBackground className="h-screen bg-[var(--surface-primary)] text-[var(--text-primary)]">
      <section id="top" className="relative z-10 mx-auto max-w-6xl px-6">
        <p className="font-ui text-xs uppercase tracking-[0.24em] text-[var(--text-muted)]">Built For Founders</p>
        <h1 className="mt-4 max-w-5xl font-display text-5xl leading-[1.1] tracking-[-0.02em] md:text-7xl lg:text-8xl">
          <DecryptedText
            text="Agency that turns AI ambition into shipped product velocity."
            speed={20}
            sequential
            revealDirection="start"
            animateOn="view"
            className="text-[var(--text-primary)]"
            encryptedClassName="text-[var(--text-muted)]"
            parentClassName="inline"
          />
        </h1>
        <p className="font-ui mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg">
          We partner with startup teams to design, engineer, and launch premium AI-first
          experiences with ruthless speed and long-term maintainability.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button
            className="font-ui h-12 rounded-none border-3 border-white bg-[var(--accent-primary)] px-8 text-xs uppercase tracking-[0.16em] text-white shadow-[8px_8px_0_0_rgba(255,255,255,0.85)] active:translate-x-2 active:translate-y-2 active:shadow-none"
          >
            Start Build Sprint
          </Button>
          <Button
            variant="neutral"
            className="font-ui h-12 rounded-none border-white/25 bg-transparent px-6 text-xs uppercase tracking-[0.16em] text-[var(--text-primary)]"
          >
            View Case Studies
          </Button>
        </div>
      </section>
    </AuroraBackground>
  );
}

export default function LandingPage() {
  const showNav = useFloatingNav();

  const navItems = useMemo(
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
      <GhostCursor />
      <ClickSparks />

      <motion.nav
        initial={false}
        animate={{ y: showNav ? 0 : -120, opacity: showNav ? 1 : 0 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className="fixed left-1/2 top-5 z-50 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-full border border-white/15 bg-[var(--surface-secondary)]/80 px-5 py-3 backdrop-blur"
      >
        <div className="flex items-center justify-between">
          <Link href="#top" className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--text-primary)]">
            AGENCY
          </Link>
          <div className="flex items-center gap-4">
            {navItems.map((item) => (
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
      </motion.nav>

      <Hero />
      <ServicesSection />
      <WorkSection />
      <LogoCloud />

      <footer
        id="contact"
        className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 border-t border-white/10 px-6 py-14 md:flex-row md:items-center"
      >
        <div>
          <p className="font-display text-3xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
            Let&apos;s ship your next release.
          </p>
          <p className="font-ui mt-3 text-sm text-[var(--text-muted)]">
            hello@agency.dev
          </p>
        </div>
        <a
          href="#top"
          className="font-ui inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--text-primary)]"
        >
          Back To Top <ArrowUpRight className="h-4 w-4" />
        </a>
      </footer>

      <div className="pointer-events-none fixed bottom-6 right-6 z-40 rounded-full border border-white/20 bg-[var(--surface-secondary)]/80 p-3">
        <Binary className="h-4 w-4 text-[var(--accent-primary)]" />
      </div>
    </div>
  );
}
