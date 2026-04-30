"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative z-10 px-6 pb-10 max-w-5xl mx-auto"
    >
      <div
        className="h-px w-full mb-8"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(139,92,246,0.2), transparent)",
        }}
      />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <span
          className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-30"
          style={{ color: "#94a3b8" }}
        >
          © 2026 Riyansh Choudhary
        </span>
        <span
          className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-30"
          style={{ color: "#8B5CF6" }}
        >
          Systems // Architecture // Intelligence
        </span>
      </div>
    </motion.footer>
  );
}
