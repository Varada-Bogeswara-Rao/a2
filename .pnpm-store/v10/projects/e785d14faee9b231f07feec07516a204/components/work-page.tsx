"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import BlurText from "@/components/BlurText";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

type Project = {
  id: string;
  name: string;
  category: string;
  image: string;
  x: number;
  y: number;
  video: string;
};

const projects: Project[] = [
  {
    id: "01",
    name: "Atlas Finance",
    category: "Fintech Platform",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80",
    x: 12,
    y: 22,
    video: "https://cdn.coverr.co/videos/coverr-working-on-laptop-5175/1080p.mp4",
  },
  {
    id: "02",
    name: "Pulse Care",
    category: "Health Dashboard",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    x: 48,
    y: 14,
    video: "https://cdn.coverr.co/videos/coverr-close-up-of-coding-1579/1080p.mp4",
  },
  {
    id: "03",
    name: "Nexa Commerce",
    category: "Retail Ops",
    image:
      "https://images.unsplash.com/photo-1556742393-d75f468bfcb0?auto=format&fit=crop&w=1200&q=80",
    x: 72,
    y: 48,
    video: "https://cdn.coverr.co/videos/coverr-coding-on-laptop-1578/1080p.mp4",
  },
  {
    id: "04",
    name: "Orbit SaaS",
    category: "B2B Automation",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    x: 26,
    y: 58,
    video: "https://cdn.coverr.co/videos/coverr-typing-on-a-keyboard-1571/1080p.mp4",
  },
];

type Drop = { id: number; x: number; y: number };

function SplashCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 26 });
  const sy = useSpring(y, { stiffness: 280, damping: 26 });
  const [drops, setDrops] = useState<Drop[]>([]);
  const last = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const now = performance.now();
      if (now - last.current > 55) {
        last.current = now;
        const id = Math.floor(now * 1000 + Math.random() * 1000);
        setDrops((prev) => [...prev, { id, x: e.clientX, y: e.clientY }].slice(-36));
        setTimeout(() => {
          setDrops((prev) => prev.filter((d) => d.id !== id));
        }, 340);
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute h-4 w-4 rounded-full bg-[var(--accent-primary)]"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      />
      {drops.map((drop, i) => (
        <motion.span
          key={drop.id}
          className="absolute rounded-full bg-[var(--accent-copper)]/60"
          style={{ left: drop.x, top: drop.y, width: 4 + (i % 3), height: 4 + (i % 3) }}
          initial={{ opacity: 0.95, scale: 1 }}
          animate={{ opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function ProjectNode({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const [hover, setHover] = useState(false);
  const [clip, setClip] = useState({ x: 50, y: 50 });

  return (
    <article
      className="absolute h-56 w-80 overflow-hidden rounded-2xl border border-white/15 bg-[#171412]"
      style={{ left: `${project.x}%`, top: `${project.y}%` }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setClip({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      onClick={() => onOpen(project)}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${project.image})`, filter: "grayscale(1) contrast(1.05)" }}
      />
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${project.image})`,
          clipPath: `circle(26% at ${clip.x}% ${clip.y}%)`,
        }}
        animate={{ opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute bottom-4 left-4">
        <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {project.id} / {project.category}
        </p>
        <h3 className="font-display text-2xl tracking-[-0.02em] text-[var(--text-primary)]">
          {project.name}
        </h3>
      </div>
    </article>
  );
}

export default function WorkPage() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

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

      <section className="mx-auto flex min-h-[55vh] max-w-6xl items-center justify-center px-6 pt-28 text-center">
        <div>
          <p className="font-ui text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">Portfolio</p>
          <BlurText
            text="Our Work"
            animateBy="letters"
            delay={38}
            stepDuration={0.32}
            className="font-display mt-4 justify-center text-6xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-8xl"
          />
        </div>
      </section>

      <section id="showcase" className="relative min-h-screen pb-16">
        <div className="mx-auto flex h-[100dvh] max-w-7xl flex-col px-6">
          <p className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Drag and explore project nodes
          </p>
          <div className="mt-6 flex-1 overflow-hidden rounded-3xl border border-white/10 bg-[var(--surface-secondary)]/70">
            <motion.div
              drag
              dragMomentum
              dragElastic={0.08}
              dragConstraints={{ left: -980, right: 340, top: -620, bottom: 320 }}
              className="relative h-full min-w-[120rem] cursor-grab active:cursor-grabbing"
            >
              {projects.map((project) => (
                <ProjectNode key={project.id} project={project} onOpen={setActiveProject} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="case-study" className="mx-auto max-w-6xl px-6 py-10">
        <ContainerScroll
          titleComponent={
            <div>
              <p className="font-ui text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Case Study View</p>
              <h2 className="font-display mt-3 text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
                {activeProject ? activeProject.name : "Select a project node"}
              </h2>
              <p className="font-ui mt-4 text-sm text-[var(--text-muted)]">
                {activeProject
                  ? `${activeProject.category} rollout playback`
                  : "Click any node in the drag canvas to load the product walkthrough."}
              </p>
            </div>
          }
        >
          <div className="h-full w-full bg-[#0d0f12] p-2">
            <video
              key={activeProject?.id ?? "default"}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full rounded-xl object-cover"
              src={activeProject?.video ?? projects[0].video}
            />
          </div>
        </ContainerScroll>
      </section>
    </div>
  );
}
