"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";

interface ProjectCardProps {
  title: string;
  tags: string[];
  description: string;
  url: string;
  index: number;
  isHovered: boolean;
  onHover: (index: number | null) => void;
  cardIndex: number;
}

export default function ProjectCard({
  title,
  tags,
  description,
  url,
  index,
  isHovered,
  onHover,
  cardIndex,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-120, 120], [4, -4]);
  const rotateY = useTransform(mouseX, [-120, 120], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    onHover(null);
  };

  const isDimmed = isHovered && index !== cardIndex;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      animate={{
        opacity: isDimmed ? 0.4 : 1,
        scale: isHovered && index === cardIndex ? 1.03 : 1,
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 800,
        transition: "opacity 0.35s ease, scale 0.35s ease",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHover(cardIndex)}
      onMouseLeave={handleMouseLeave}
      className="glass-card rounded-xl p-6 cursor-default group relative overflow-hidden"
      id={`project-card-${index}`}
    >
      {/* Subtle top-edge glow on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)",
          opacity: isHovered && index === cardIndex ? 1 : 0,
        }}
      />

      {/* Corner accent */}
      <div
        className="absolute top-3 right-3 w-4 h-4 opacity-30"
        style={{
          borderTop: "1px solid #8B5CF6",
          borderRight: "1px solid #8B5CF6",
        }}
      />

      {/* Title */}
      <div className="flex items-start justify-between mb-4">
        <h2
          className="font-mono font-semibold uppercase tracking-widest text-sm"
          style={{ color: "#e2e8f0", letterSpacing: "0.15em" }}
        >
          {title}
        </h2>
        <span
          className="text-[10px] font-mono opacity-40 tracking-wider"
          style={{ color: "#94a3b8" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] px-2 py-0.5 rounded uppercase tracking-wider"
            style={{
              background: "rgba(139, 92, 246, 0.1)",
              border: "1px solid rgba(139, 92, 246, 0.2)",
              color: "#8B5CF6",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <p
        className="font-mono text-xs leading-relaxed mb-6"
        style={{ color: "#94a3b8", lineHeight: "1.75" }}
      >
        {description}
      </p>

      {/* CTA */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest transition-colors duration-200 group/btn"
        style={{ color: "#8B5CF6" }}
        aria-label={`View architecture for ${title}`}
      >
        <span
          className="inline-block w-5 h-px transition-all duration-300 group-hover/btn:w-8"
          style={{ background: "#8B5CF6" }}
        />
        View Architecture
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          className="transition-transform duration-300 group-hover/btn:translate-x-1"
        >
          <path
            d="M1 9L9 1M9 1H3M9 1V7"
            stroke="#8B5CF6"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </motion.div>
  );
}
