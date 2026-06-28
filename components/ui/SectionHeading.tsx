"use client";

import { motion } from "framer-motion";
import { staggerContainer, sectionCursiveReveal, sectionTitleReveal } from "@/lib/animations";

interface SectionHeadingProps {
  cursive: string;
  bold:    string;
  align?:  "left" | "center";
  className?: string;
}

export default function SectionHeading({
  cursive,
  bold,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <motion.div
      className={`${align === "center" ? "text-center" : ""} ${className}`}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Cursive accent — fades + slides from left */}
      <div className="overflow-hidden">
        <motion.span
          variants={sectionCursiveReveal}
          className="block font-cursive leading-tight"
          style={{
            fontSize:   "clamp(1.4rem, 2.8vw, 2.5rem)",
            color:      "var(--accent)",
            fontWeight: 600,
          }}
        >
          {cursive}
        </motion.span>
      </div>

      {/* Bold display word — clip-path sweep (Cabinet Grotesk) */}
      <div className="overflow-hidden">
        <motion.span
          variants={sectionTitleReveal}
          className="block font-display font-black leading-none section-title-clip"
          style={{
            fontSize:      "clamp(3.2rem, 8.5vw, 8rem)",
            color:         "var(--text-primary)",
            letterSpacing: "-0.035em",
            lineHeight:    0.92,
          }}
        >
          {bold}
        </motion.span>
      </div>

      {/* Accent underline that draws from left */}
      <motion.div
        className="mt-4 h-px origin-left"
        style={{
          background: "linear-gradient(90deg, var(--accent) 0%, transparent 100%)",
          maxWidth: "180px",
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
      />
    </motion.div>
  );
}
