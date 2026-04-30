"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
}

const STATS: StatItem[] = [
  {
    value: 70,
    suffix: "+",
    label: "Confirmed Clients",
    sublabel: "across 12 countries",
  },
  {
    value: 250000,
    suffix: "+",
    label: "Lines of Code",
    sublabel: "shipped to production",
  },
  {
    value: 25,
    suffix: "+",
    label: "Systems Deployed",
    sublabel: "zero-downtime launches",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Retention",
    sublabel: "measured over 24 months",
  },
];

function formatValue(val: number): string {
  if (val >= 1000) {
    return (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + "K";
  }
  return String(val);
}

function AnimatedCounter({ value, suffix, duration = 2 }: { value: number; suffix: string; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 60;
    const increment = value / steps;
    const interval = (duration * 1000) / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatValue(display)}
      <span style={{ color: "#8B5CF6" }}>{suffix}</span>
    </span>
  );
}

export default function StatsBar() {
  return (
    <section
      id="stats"
      className="relative z-10 px-6 pb-20 max-w-5xl mx-auto"
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex items-center gap-4 mb-8"
      >
        <span
          className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-50"
          style={{ color: "#8B5CF6" }}
        >
          System Metrics
        </span>
        <div
          className="flex-1 h-px"
          style={{
            background:
              "linear-gradient(90deg, rgba(139,92,246,0.25), transparent)",
          }}
        />
        <span
          className="font-mono text-[10px] opacity-30 tracking-widest"
          style={{ color: "#94a3b8" }}
        >
          LIVE DATA
        </span>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="glass-card rounded-xl p-5 flex flex-col gap-2 relative overflow-hidden"
          >
            {/* Top-edge accent */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(139,92,246,0.35), transparent)",
              }}
            />

            {/* Counter */}
            <span
              className="font-mono font-bold leading-none"
              style={{
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                color: "#e2e8f0",
                letterSpacing: "-0.02em",
              }}
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                duration={1.8}
              />
            </span>

            {/* Label */}
            <span
              className="font-mono text-xs font-semibold uppercase tracking-widest"
              style={{ color: "#e2e8f0", letterSpacing: "0.12em" }}
            >
              {stat.label}
            </span>

            {/* Sublabel */}
            <span
              className="font-mono text-[10px] tracking-wide opacity-50"
              style={{ color: "#94a3b8" }}
            >
              {stat.sublabel}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
