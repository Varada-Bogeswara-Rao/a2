"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import EncryptedText from "@/components/encrypted-text";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
        setDrops((p) => [...p, { id, x: e.clientX, y: e.clientY }].slice(-28));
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

const faqs = [
  {
    q: "How fast can we start?",
    a: "Kickoff can happen within 3-5 business days after scope alignment.",
  },
  {
    q: "Do you work with early-stage teams?",
    a: "Yes. Most engagements are with startup teams preparing MVP or growth phases.",
  },
  {
    q: "Can you take over existing codebases?",
    a: "Yes. We run a structured audit first, then define a safe migration and release plan.",
  },
];

export default function ContactPage() {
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

      <section className="mx-auto max-w-4xl px-6 pt-30 pb-8 text-center">
        <p className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">Contact</p>
        <h1 className="font-display mt-4 text-6xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-8xl">
          <EncryptedText text="Let's Talk" className="inline-block" />
        </h1>
      </section>

      <section id="form" className="mx-auto max-w-4xl px-6 py-10">
        <form className="space-y-5 rounded-2xl border border-white/10 bg-[var(--surface-secondary)]/40 p-6 md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="name" className="font-ui mb-2 block text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="font-ui h-11 w-full rounded-md border border-[#24262D] bg-transparent px-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--text-primary)]"
              />
            </div>
            <div>
              <label htmlFor="email" className="font-ui mb-2 block text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="font-ui h-11 w-full rounded-md border border-[#24262D] bg-transparent px-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--text-primary)]"
              />
            </div>
          </div>
          <div>
            <label htmlFor="company" className="font-ui mb-2 block text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Company
            </label>
            <input
              id="company"
              name="company"
              className="font-ui h-11 w-full rounded-md border border-[#24262D] bg-transparent px-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--text-primary)]"
            />
          </div>
          <div>
            <label htmlFor="message" className="font-ui mb-2 block text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Project Brief
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              className="font-ui w-full rounded-md border border-[#24262D] bg-transparent px-3 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--text-primary)]"
            />
          </div>
          <Button
            type="submit"
            className="font-ui h-12 rounded-none border-[3px] border-white bg-[var(--accent-primary)] px-8 text-xs uppercase tracking-[0.16em] text-white shadow-[8px_8px_0_0_#ffffff] active:translate-x-2 active:translate-y-2 active:shadow-none"
          >
            Send Inquiry
          </Button>
        </form>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-6 py-12">
        <h2 className="font-display text-4xl leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] md:text-5xl">
          FAQ
        </h2>
        <Accordion type="single" collapsible className="mt-6 w-full">
          {faqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q} className="border-b border-white/15">
              <AccordionTrigger className="font-ui py-5 text-sm uppercase tracking-[0.08em] text-[var(--text-primary)] hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="font-ui text-sm leading-relaxed text-[var(--text-muted)] duration-300 ease-in-out">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
