"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Calendar, Tag } from "lucide-react";
import { projects } from "@/data/projects";
import { fadeIn, staggerContainer, cardVariant } from "@/lib/animations";

export default function ProjectPage() {
  const { slug } = useParams();
  const router = useRouter();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center"
        style={{ background: "var(--bg-primary)" }}
      >
        <p className="text-2xl font-black mb-4" style={{ color: "var(--text-primary)" }}>
          Project not found
        </p>
        <Link
          href="/"
          className="text-sm font-medium px-4 py-2 rounded-xl"
          style={{ background: "var(--accent)", color: "#fff" }}
        >
          Back to portfolio
        </Link>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      {/* Hero image */}
      <div
        className="relative w-full"
        style={{ height: "50vh", minHeight: "300px", background: "var(--bg-secondary)" }}
      >
        {project.images[0] ? (
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, var(--bg-card) 0%, var(--bg-secondary) 100%)",
            }}
          >
            <span
              className="text-8xl font-black opacity-10"
              style={{ color: "var(--text-primary)" }}
            >
              {project.title.charAt(0)}
            </span>
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, var(--bg-primary) 100%)",
          }}
        />
        {/* Back button */}
        <div className="absolute top-6 left-6">
          <motion.button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(12px)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
            whileHover={{ scale: 1.04 }}
          >
            <ArrowLeft size={16} />
            Back
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="container-main pb-24 -mt-16 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Header */}
          <motion.div variants={fadeIn} className="mb-8">
            {project.featured && (
              <span
                className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full mb-4"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                Featured
              </span>
            )}
            <h1
              className="text-4xl sm:text-6xl font-black leading-none mb-4"
              style={{ color: "var(--text-primary)", letterSpacing: "-0.03em" }}
            >
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4">
              <span
                className="flex items-center gap-1.5 text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                <Calendar size={14} /> {project.year}
              </span>
              <span
                className="flex items-center gap-1.5 text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                <Tag size={14} /> {project.category}
              </span>
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{
                  background:
                    project.status === "active"
                      ? "rgba(34,197,94,0.15)"
                      : project.status === "wip"
                      ? "rgba(245,158,11,0.15)"
                      : "rgba(107,114,128,0.15)",
                  color:
                    project.status === "active"
                      ? "#22c55e"
                      : project.status === "wip"
                      ? "#f59e0b"
                      : "#6b7280",
                }}
              >
                {project.status === "active"
                  ? "Active"
                  : project.status === "wip"
                  ? "In Progress"
                  : "Archived"}
              </span>
            </div>
          </motion.div>

          {/* Long description */}
          <motion.p
            variants={fadeIn}
            className="text-lg leading-relaxed mb-10"
            style={{ color: "var(--text-secondary)" }}
          >
            {project.longDescription}
          </motion.p>

          {/* Tech + Tags */}
          <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div>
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
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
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
                      background: "var(--badge-bg)",
                      border: "1px solid var(--border)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Action links */}
          <motion.div variants={fadeIn} className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03]"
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
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:scale-[1.03]"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
            <Link
              href="/"
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03]"
              style={{
                background: "transparent",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              <ArrowLeft size={16} />
              All Projects
            </Link>
          </motion.div>
        </motion.div>

        {/* Additional images */}
        {project.images.length > 1 && (
          <motion.div
            className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {project.images.slice(1).map((img, i) => (
              <motion.div
                key={i}
                className="relative rounded-2xl overflow-hidden"
                style={{ height: "250px", background: "var(--bg-secondary)" }}
                variants={cardVariant}
              >
                <Image src={img} alt={`${project.title} screenshot ${i + 2}`} fill className="object-cover" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
