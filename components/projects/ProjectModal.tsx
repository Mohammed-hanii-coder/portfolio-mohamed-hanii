"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Github, ExternalLink, X, Calendar, Tag, ChevronLeft, ChevronRight } from "lucide-react";
import { modalBackdrop, modalContent } from "@/lib/animations";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgIndex, setImgIndex] = useState(0);

  // Reset to first image whenever a new project opens
  useEffect(() => {
    if (project) setImgIndex(0);
  }, [project?.id]);

  if (!project) return null;

  const images = project.images;
  const hasMultiple = images.length > 1;

  const prev = () => setImgIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setImgIndex((i) => (i + 1) % images.length);

  return (
    <AnimatePresence>
      {project && (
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

          <motion.div
            className="relative w-full max-w-3xl max-h-[92vh] sm:max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl overflow-hidden z-10"
            style={{
              background: "var(--modal-bg)",
              border: "1px solid var(--modal-border)",
            }}
            variants={modalContent}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* ── Image gallery ── */}
            <div
              className="relative flex-shrink-0"
              style={{ background: "#0a0a0a" }}
            >
              {/* Image area — fixed height, object-contain so full screenshot shows */}
              <div className="relative w-full" style={{ height: "260px" }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imgIndex}
                    className="absolute inset-0"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={images[imgIndex]}
                      alt={`${project.title} screenshot ${imgIndex + 1}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 768px"
                      priority={imgIndex === 0}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom fade into modal background */}
              <div
                className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
                style={{
                  background: "linear-gradient(to bottom, transparent, var(--modal-bg))",
                }}
              />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 z-20"
                style={{
                  background: "rgba(0,0,0,0.60)",
                  backdropFilter: "blur(8px)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.18)",
                }}
              >
                <X size={16} />
              </button>

              {/* Image counter (top-left) */}
              {hasMultiple && (
                <div
                  className="absolute top-4 left-4 text-xs font-semibold px-2.5 py-1 rounded-full z-20"
                  style={{
                    background: "rgba(0,0,0,0.60)",
                    backdropFilter: "blur(8px)",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.18)",
                  }}
                >
                  {imgIndex + 1} / {images.length}
                </div>
              )}

              {/* Prev arrow */}
              {hasMultiple && (
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center z-20 transition-all duration-150 hover:scale-110 active:scale-95"
                  style={{
                    background: "rgba(0,0,0,0.60)",
                    backdropFilter: "blur(8px)",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.18)",
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
              )}

              {/* Next arrow */}
              {hasMultiple && (
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center z-20 transition-all duration-150 hover:scale-110 active:scale-95"
                  style={{
                    background: "rgba(0,0,0,0.60)",
                    backdropFilter: "blur(8px)",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.18)",
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              )}

              {/* Dot indicators */}
              {hasMultiple && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIndex(i)}
                      className="rounded-full transition-all duration-200"
                      style={{
                        width:  i === imgIndex ? "18px" : "6px",
                        height: "6px",
                        background: i === imgIndex
                          ? "var(--accent)"
                          : "rgba(255,255,255,0.35)",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* ── Scrollable content ── */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              {/* Title + featured badge */}
              <div className="mb-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h2
                    className="text-2xl sm:text-3xl font-black leading-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.title}
                  </h2>
                  {project.featured && (
                    <span
                      className="text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0"
                      style={{ background: "var(--accent)", color: "#fff" }}
                    >
                      Featured
                    </span>
                  )}
                </div>

                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="flex items-center gap-1.5 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Calendar size={14} />
                    {project.year}
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Tag size={14} />
                    {project.category}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: "var(--text-secondary)" }}
              >
                {project.longDescription}
              </p>

              {/* Tech stack */}
              <div className="mb-6">
                <h3
                  className="text-xs font-semibold uppercase tracking-widest mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-sm font-medium px-3 py-1.5 rounded-full"
                      style={{
                        background: "var(--badge-bg)",
                        border: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="mb-8">
                <h3
                  className="text-xs font-semibold uppercase tracking-widest mb-3"
                  style={{ color: "var(--accent)" }}
                >
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{
                        background: "var(--filter-pill-bg)",
                        border: "1px solid var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03]"
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <Github size={16} />
                    View on GitHub
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:scale-[1.03]"
                    style={{ background: "var(--accent)", color: "#fff" }}
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
