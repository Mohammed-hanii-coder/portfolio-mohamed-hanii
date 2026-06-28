"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { cardVariant } from "@/lib/animations";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const statusConfig = {
  active:   { label: "Active",      color: "#22c55e" },
  archived: { label: "Archived",    color: "#737373" },
  wip:      { label: "In Progress", color: "#f59e0b" },
};

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const status = statusConfig[project.status];

  return (
    <motion.article
      className="card-base overflow-hidden cursor-pointer group relative"
      variants={cardVariant}
      whileHover={{ y: -6, transition: { duration: 0.26, ease: "easeOut" } }}
      onClick={() => onClick(project)}
      style={{ willChange: "transform" }}
    >
      {/* ── Preview image ── */}
      <div
        className="relative overflow-hidden"
        style={{ height: "196px", background: "var(--bg-secondary)" }}
      >
        {project.images[0] ? (
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, var(--bg-card) 0%, var(--bg-secondary) 100%)",
            }}
          >
            <span
              className="font-display font-black opacity-10 select-none"
              style={{ fontSize: "5rem", color: "var(--text-primary)" }}
            >
              {project.title.charAt(0)}
            </span>
          </div>
        )}

        {/* Hover action overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-250"
          style={{ background: "rgba(0,0,0,0.52)" }}
        >
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
              style={{ background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)" }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={16} />
            </motion.a>
          )}
          {project.demoUrl && (
            <motion.a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
              style={{ background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)" }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} />
            </motion.a>
          )}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div
            className="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full z-10"
            style={{ background: "var(--accent)", color: "#fff" }}
          >
            Featured
          </div>
        )}

        {/* Status chip */}
        <div
          className="absolute top-3 right-3 flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full z-10"
          style={{
            background: "rgba(0,0,0,0.58)",
            color: status.color,
            backdropFilter: "blur(8px)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: status.color }} />
          {status.label}
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            className="text-[15px] font-bold leading-snug"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </h3>
          <ArrowUpRight
            size={16}
            className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ color: "var(--text-muted)", marginTop: "2px" }}
          />
        </div>

        <p
          className="text-[13px] leading-relaxed mb-4 line-clamp-2"
          style={{ color: "var(--text-secondary)" }}
        >
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2.5 py-0.5 rounded-full font-medium"
              style={{
                background: "var(--badge-bg)",
                color:      "var(--text-muted)",
                border:     "1px solid var(--border)",
              }}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span
              className="text-[11px] px-2.5 py-0.5 rounded-full font-medium"
              style={{
                background: "var(--badge-bg)",
                color:      "var(--text-muted)",
                border:     "1px solid var(--border)",
              }}
            >
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Bottom accent on hover */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full"
        style={{ background: "var(--accent)" }}
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.32 }}
      />
    </motion.article>
  );
}
