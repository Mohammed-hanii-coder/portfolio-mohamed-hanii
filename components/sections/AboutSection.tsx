"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer, fadeIn, staggerContainerSlow, cardVariant, inView } from "@/lib/animations";

const stats = [
  { value: "4+",  label: "Years Learning",  color: "#4d8bf5" },
  { value: "10+", label: "Projects Built",   color: "#22c55e" },
  { value: "5+",  label: "Tech Stacks",      color: "#f59e0b" },
  { value: "∞",   label: "Problems Solved",  color: "#ec4899" },
];

const bios = [
  "I'm Mohammed Hanii, a Machine Learning Engineer with a strong passion for building intelligent systems, modern web applications, and data-driven solutions.",
  "My work combines machine learning, software engineering, and practical problem-solving to create products that are efficient, scalable, and user-focused.",
  "From developing AI-powered solutions and analyzing complex datasets to building full-stack applications and management systems, I enjoy transforming ideas into real-world products that deliver measurable value.",
];

const quickFacts = [
  { label: "Location",  value: "Egypt"     },
  { label: "Focus",     value: "ML & AI"   },
  { label: "Status",    value: "Available" },
  { label: "Education", value: "MIS @ MNU" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="section-padding"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="container-main">
        <SectionHeading cursive="About me" bold="Who I Am" className="mb-14" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ── Stats grid ── */}
          <motion.div variants={staggerContainerSlow} {...inView}>
            <div className="grid grid-cols-2 gap-3 mb-5">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="card-base p-5 sm:p-6 group relative overflow-hidden"
                  variants={cardVariant}
                  whileHover={{ y: -5, transition: { duration: 0.24 } }}
                >
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at 10% 90%, ${stat.color}0d 0%, transparent 55%)`,
                    }}
                  />
                  <div
                    className="text-3xl sm:text-4xl font-display font-black mb-1 relative z-10"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-sm font-medium relative z-10"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tags */}
            <motion.div className="flex flex-wrap gap-2" variants={fadeIn} {...inView}>
              {["Machine Learning","Full Stack Dev","Data Analytics","AI Systems"].map((tag) => (
                <motion.span
                  key={tag}
                  className="text-sm font-medium px-4 py-2 rounded-full cursor-default"
                  style={{
                    background: "var(--bg-card)",
                    border:     "1px solid var(--border)",
                    color:      "var(--text-secondary)",
                  }}
                  whileHover={{
                    scale: 1.05,
                    color: "var(--text-primary)",
                    borderColor: "var(--accent)",
                    transition: { duration: 0.18 },
                  }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Bio text ── */}
          <motion.div variants={staggerContainer} {...inView} className="space-y-5">
            {bios.map((para, i) => (
              <motion.p
                key={i}
                variants={fadeIn}
                className="text-[15px] leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {para}
              </motion.p>
            ))}

            <motion.div
              className="h-px origin-left"
              style={{ background: "linear-gradient(90deg, var(--accent) 0%, transparent 100%)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 gap-4 pt-1"
            >
              {quickFacts.map((item) => (
                <motion.div key={item.label} variants={fadeIn}>
                  <p
                    className="text-[11px] font-bold uppercase tracking-[0.13em] mb-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.label}
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
