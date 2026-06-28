"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FileText, X, Github, Mail, Linkedin, Instagram, Download, Star } from "lucide-react";
import { resumeData } from "@/data/resume";
import { socials } from "@/data/socials";
import { modalBackdrop, modalContent } from "@/lib/animations";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  github:    <Github    size={18} />,
  email:     <Mail      size={18} />,
  linkedin:  <Linkedin  size={18} />,
  instagram: <Instagram size={18} />,
};

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 modal-backdrop"
            variants={modalBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-5xl max-h-[92vh] sm:max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl overflow-hidden z-10"
            style={{
              background: "var(--modal-bg)",
              border: "1px solid var(--modal-border)",
            }}
            variants={modalContent}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 sm:px-8 py-5 flex-shrink-0"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
                >
                  <FileText size={18} style={{ color: "var(--accent)" }} />
                </div>
                <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                  Digital CV
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {resumeData.downloadUrl && (
                  <a
                    href={resumeData.downloadUrl}
                    download
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03]"
                    style={{ background: "var(--accent)", color: "#fff" }}
                  >
                    <Download size={14} />
                    Download CV
                  </a>
                )}
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Two-column layout */}
            <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
              {/* ── LEFT COLUMN ────────────────────────────────── */}
              <div
                className="flex-1 overflow-y-auto p-6 sm:p-8"
                style={{ borderRight: "1px solid var(--border)" }}
              >
                {/* Major projects — big list like reference */}
                <div className="mb-10">
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Major Projects
                  </p>
                  <div className="space-y-1">
                    {resumeData.majorProjects.map((proj, i) => (
                      <motion.div
                        key={proj}
                        className="text-xl sm:text-2xl font-black leading-tight py-1 cursor-default transition-colors duration-200 hover:opacity-70"
                        style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07, duration: 0.4 }}
                      >
                        {proj}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Academic Background */}
                <div className="mb-8">
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-5"
                    style={{ color: "var(--accent)" }}
                  >
                    Academic Background
                  </p>
                  {resumeData.education.map((edu, i) => (
                    <motion.div
                      key={i}
                      className="card-base p-5 mb-3"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <h3
                            className="font-bold text-base leading-tight"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {edu.degree}
                          </h3>
                          <p
                            className="text-sm mt-0.5"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {edu.institution}
                          </p>
                        </div>
                        <span
                          className="text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0"
                          style={{
                            background: edu.status === "current" ? "var(--accent)" : "var(--bg-secondary)",
                            color: edu.status === "current" ? "#fff" : "var(--text-muted)",
                          }}
                        >
                          {edu.period}
                        </span>
                      </div>
                      {edu.description && (
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                          {edu.description}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Experience */}
                {resumeData.experience.length > 0 && (
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-widest mb-5"
                      style={{ color: "var(--accent)" }}
                    >
                      Experience
                    </p>
                    {resumeData.experience.map((exp, i) => (
                      <motion.div
                        key={i}
                        className="card-base p-5 mb-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <h3 className="font-bold text-base" style={{ color: "var(--text-primary)" }}>
                              {exp.title}
                            </h3>
                            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                              {exp.company}
                            </p>
                          </div>
                          <span
                            className="text-xs font-medium px-3 py-1.5 rounded-full flex-shrink-0"
                            style={{ background: "var(--bg-secondary)", color: "var(--text-muted)" }}
                          >
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-muted)" }}>
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.tech.map((t) => (
                            <span
                              key={t}
                              className="text-xs px-2.5 py-1 rounded-full"
                              style={{
                                background: "var(--badge-bg)",
                                color: "var(--text-muted)",
                                border: "1px solid var(--border)",
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* ── RIGHT COLUMN ───────────────────────────────── */}
              <div
                className="lg:w-72 xl:w-80 overflow-y-auto p-6 sm:p-8 flex-shrink-0"
                style={{ background: "var(--modal-bg)" }}
              >
                {/* Profile summary */}
                <div className="mb-8">
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Profile
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {resumeData.profile}
                  </p>
                </div>

                {/* Fields of interest */}
                <div className="mb-8">
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "var(--accent)" }}
                  >
                    Fields of Interest
                  </p>
                  <div className="space-y-1.5">
                    {resumeData.fieldsOfInterest.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-2 text-sm font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: "var(--accent)" }}
                        />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical expertise */}
                <div className="mb-8">
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "var(--accent)" }}
                  >
                    Technical Expertise
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {resumeData.technicalExpertise.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: "var(--badge-bg)",
                          color: "var(--text-muted)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Focus areas */}
                <div className="mb-8">
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "var(--accent)" }}
                  >
                    Focus Areas
                  </p>
                  <div className="space-y-1.5">
                    {resumeData.focusAreas.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-2 text-sm font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <Star size={11} style={{ color: "var(--accent)", flexShrink: 0 }} />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connect */}
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "var(--accent)" }}
                  >
                    Connect
                  </p>
                  <div className="space-y-2">
                    {socials.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target={social.icon !== "email" ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02]"
                        style={{
                          background: "var(--bg-card)",
                          border: "1px solid var(--border)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        <span style={{ color: "var(--text-muted)" }}>
                          {iconMap[social.icon] ?? null}
                        </span>
                        {social.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
