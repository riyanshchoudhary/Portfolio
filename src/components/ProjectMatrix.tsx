"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const PROJECTS = [
  {
    title: "LeadSync",
    tags: ["Next.js", "AI", "RAG", "Technographic"],
    description:
      "Autonomous technographic auditing engine. Analyzes startup infrastructure to identify 2026-market AI integration opportunities with zero-hallucination logic.",
    url: "https://leadsync-iota.vercel.app/",
  },
  {
    title: "PromptForge",
    tags: ["LLM", "Compiler", "Orchestration", "AI"],
    description:
      "A production-grade prompt compiler. Translates unstructured intent into standardized system architectures for high-fidelity LLM orchestration.",
    url: "https://prompt-forge-five-khaki.vercel.app/",
  },
  {
    title: "FluxHex",
    tags: ["Canvas", "GSAP", "WebGL", "Animation"],
    description:
      "High-performance interactive systems. Utilizing Canvas-based frame sequences and GSAP-driven timelines to create cinematic product storytelling.",
    url: "https://flux-hex.vercel.app/",
  },
  {
    title: "MonkHex",
    tags: ["Next.js", "Canvas", "GSAP", "Systems"],
    description:
      "A high-fidelity state tracking system. Leveraging unified reactive state engines and custom Canvas components to map geometric metrics with ultra-low latency.",
    url: "https://monkhex.vercel.app/",
  },
];

export default function ProjectMatrix() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="projects"
      className="relative z-10 px-6 pb-24 max-w-5xl mx-auto"
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex items-center gap-4 mb-10"
      >
        <span
          className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-50"
          style={{ color: "#8B5CF6" }}
        >
          My Latest Projects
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
          04 SYSTEMS
        </span>
      </motion.div>

      {/* 2×2 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            tags={project.tags}
            description={project.description}
            url={project.url}
            index={i}
            cardIndex={i}
            isHovered={hoveredIndex !== null}
            onHover={setHoveredIndex}
          />
        ))}
      </div>
    </section>
  );
}