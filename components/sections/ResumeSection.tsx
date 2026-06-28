"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, ArrowRight, Target, Zap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ResumeModal from "@/components/resume/ResumeModal";
import { resumeData } from "@/data/resume";
import { staggerContainer, fadeIn, cardVariant, inView } from "@/lib/animations";

export default function ResumeSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="resume" className="section-padding" style={{ background: "var(--bg-primary)" }}>
      <div className="container-main">
        <SectionHeading cursive="My" bold="Digital CV" className="mb-14" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* ── Main card ── */}
          <motion.div
            className="lg:col-span-2 card-base p-7 sm:p-8 group"
            {...inView}
            variants={fadeIn}
            whileHover={{ y: -4, transition: { duration: 0.24 } }}
          >
            <motion.div
              className="h-0.5 rounded-full mb-6 origin-left"
              style={{ background: "linear-gradient(90deg, var(--accent), transparent)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />

            <p
              className="text-[11px] font-bold uppercase tracking-[0.15em] mb-4"
              style={{ color: "var(--accent)" }}
            >
              Profile
            </p>
            <p
              className="text-[15px] leading-relaxed mb-8"
              style={{ color: "var(--text-secondary)" }}
            >
              {resumeData.profile}
            </p>

            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8 pt-6"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {[
                { label: "Education", value: "MIS @ MNU" },
                { label: "Status",    value: "Available" },
                { label: "Location",  value: "Egypt"     },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <motion.button
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold"
              style={{ background: "var(--accent)", color: "#fff" }}
              whileHover={{ scale: 1.04, opacity: 0.9 }}
              whileTap={{ scale: 0.96 }}
            >
              <FileText size={16} />
              View Full Digital CV
              <ArrowRight size={15} />
            </motion.button>
          </motion.div>

          {/* ── Right column ── */}
          <div className="space-y-4">
            <motion.div
              className="card-base p-5"
              {...inView}
              variants={cardVariant}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Target size={14} style={{ color: "var(--accent)" }} />
                <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  Fields of Interest
                </p>
              </div>
              <div className="space-y-2">
                {resumeData.fieldsOfInterest.map((f) => (
                  <motion.div
                    key={f}
                    className="flex items-center gap-2 text-sm font-medium"
                    style={{ color: "var(--text-secondary)" }}
                    whileHover={{ x: 4, color: "var(--text-primary)", transition: { duration: 0.15 } }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--accent)" }} />
                    {f}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="card-base p-5"
              {...inView}
              variants={cardVariant}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Zap size={14} style={{ color: "var(--accent)" }} />
                <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  Technical Expertise
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {resumeData.technicalExpertise.slice(0, 6).map((t) => (
                  <motion.span
                    key={t}
                    className="text-xs font-medium px-2.5 py-1 rounded-full cursor-default"
                    style={{
                      background: "var(--badge-bg)",
                      color:      "var(--text-secondary)",
                      border:     "1px solid var(--border)",
                    }}
                    whileHover={{ scale: 1.06, color: "var(--text-primary)", transition: { duration: 0.15 } }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <ResumeModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </section>
  );
}
