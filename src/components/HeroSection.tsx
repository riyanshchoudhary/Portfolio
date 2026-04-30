"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6"
      >
        {/* Eyebrow label */}
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.3em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
          className="text-xs font-mono uppercase tracking-[0.5em] text-[#8B5CF6] opacity-70"
        >
          Command Center
        </motion.span>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono font-bold uppercase tracking-tight leading-none"
          style={{ fontSize: "clamp(1.6rem, 4.5vw, 3.5rem)" }}
        >
          <span
            className="text-gradient-purple"
            style={{
              background: "linear-gradient(135deg, #e2e8f0 0%, #8B5CF6 60%, #7C3AED 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            RIYANSH CHOUDHARY
          </span>
          <span className="block text-[#94a3b8] mt-1 text-[0.6em] tracking-[0.2em]">
            // SYSTEMS ARCHITECT
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="font-mono text-[#94a3b8] text-sm sm:text-base tracking-wide max-w-sm"
          style={{ letterSpacing: "0.06em" }}
        >
          Engineering the Intelligence Layer of 2026.
        </motion.p>

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          className="flex items-center gap-2.5 px-4 py-2 rounded-full font-mono text-xs tracking-widest uppercase"
          style={{
            background: "rgba(16, 185, 129, 0.06)",
            border: "1px solid rgba(16, 185, 129, 0.2)",
            color: "#10B981",
          }}
        >
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{
                background: "#10B981",
                animation: "status-ping 2.5s ease-in-out infinite",
              }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ background: "#10B981" }}
            />
          </span>
          Status: Operational
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-24 h-px mt-4"
          style={{
            background: "linear-gradient(90deg, transparent, #8B5CF6, transparent)",
            transformOrigin: "center",
          }}
        />

        {/* Scroll cue */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#94a3b8] mt-2"
        >
          scroll to explore
        </motion.p>
      </motion.div>
    </section>
  );
}
