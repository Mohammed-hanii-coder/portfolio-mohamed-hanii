"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { techGridSkills, skillCategories } from "@/data/skills";
import { staggerContainer, staggerContainerFast, cardVariant, skillIconReveal, inView } from "@/lib/animations";

export default function SkillsSection() {
  return (
    <section id="skills" className="section-padding" style={{ background: "var(--bg-primary)" }}>
      <div className="container-main">
        <SectionHeading cursive="My Tech" bold="Stack" className="mb-14" />

        {/* ── Icon grid ── */}
        <motion.div className="mb-14" {...inView} variants={staggerContainerFast}>
          <div
            className="skills-grid grid grid-cols-2 sm:grid-cols-4"
            style={{
              border: "1px dashed var(--border)",
              borderRadius: "1.25rem",
              overflow: "hidden",
            }}
          >
            {techGridSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="skills-grid-cell flex flex-col items-center justify-center gap-2 p-4 sm:p-5 cursor-default group relative"
                  style={{
                    borderRight:  "1px dashed var(--border)",
                    borderBottom: "1px dashed var(--border)",
                    minHeight: "90px",
                  }}
                  variants={skillIconReveal}
                  whileHover={{
                    background: "var(--bg-card)",
                    transition: { duration: 0.15 },
                  }}
                >
                  {/* Icon box */}
                  <motion.div
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-black flex-shrink-0"
                    style={{
                      background:    `${skill.color}14`,
                      border:        `1.5px solid ${skill.color}2e`,
                      color:         skill.color,
                      fontFamily:    "var(--font-cabinet)",
                      fontSize:      skill.abbr.length > 2 ? "0.58rem" : "0.8rem",
                      letterSpacing: "-0.02em",
                    }}
                    whileHover={{ scale: 1.15, background: `${skill.color}26`, transition: { duration: 0.2 } }}
                  >
                    {skill.abbr}
                  </motion.div>

                  {/* Name */}
                  <span
                    className="text-[11px] font-medium text-center leading-tight"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {skill.name}
                  </span>

                  {/* Accent dot on hover */}
                  <motion.div
                    className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
                    style={{ background: skill.color }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.15 }}
                  />
                </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Category cards ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={staggerContainer}
          {...inView}
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.id}
              className="card-base p-5 group"
              variants={cardVariant}
              whileHover={{ y: -5, transition: { duration: 0.24 } }}
            >
              <motion.div
                className="h-0.5 rounded-full mb-4 origin-left"
                style={{ background: "var(--accent)" }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
              <h3
                className="text-[11px] font-bold uppercase tracking-[0.12em] mb-3"
                style={{ color: "var(--accent)" }}
              >
                {cat.name}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill.name}
                    className="text-xs font-medium px-2.5 py-1 rounded-full cursor-default"
                    style={{
                      background: "var(--badge-bg)",
                      color:      "var(--text-secondary)",
                      border:     "1px solid var(--border)",
                    }}
                    whileHover={{ scale: 1.06, color: "var(--text-primary)", transition: { duration: 0.15 } }}
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
