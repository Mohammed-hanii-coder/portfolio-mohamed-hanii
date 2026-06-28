"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectModal from "@/components/projects/ProjectModal";
import { projects, filterTags } from "@/data/projects";
import type { Project, FilterTag } from "@/data/projects";
import { staggerContainer, cardVariant, fadeIn, inView } from "@/lib/animations";

export default function ProjectsSection() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<FilterTag>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    let result = projects;
    if (activeTag !== "All") {
      result = result.filter(
        (p) => p.tags.includes(activeTag) || p.tech.includes(activeTag)
      );
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.tech.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [search, activeTag]);

  return (
    <section
      id="projects"
      className="section-padding"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="container-main">
        <SectionHeading cursive="Selected" bold="Projects" className="mb-10" />

        {/* ── Search bar ── */}
        <motion.div className="relative mb-5" {...inView} variants={fadeIn}>
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2"
            size={15}
            style={{ color: "var(--text-muted)" }}
          />
          <input
            type="text"
            placeholder="Search projects by title, tags, or tech..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-10 py-3.5 rounded-2xl text-sm outline-none transition-all duration-200"
            style={{
              background: "var(--input-bg)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
              caretColor: "var(--accent)",
            }}
            onFocus={(e) =>
              (e.target.style.borderColor = "var(--accent)")
            }
            onBlur={(e) =>
              (e.target.style.borderColor = "var(--border)")
            }
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
              style={{ color: "var(--text-muted)" }}
            >
              <X size={14} />
            </button>
          )}
        </motion.div>

        {/* ── Filter pills ── */}
        <motion.div className="mb-10" {...inView} variants={fadeIn}>
          <p
            className="text-[11px] font-bold uppercase tracking-[0.15em] mb-3"
            style={{ color: "var(--text-muted)" }}
          >
            Filter View:
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" style={{ WebkitOverflowScrolling: "touch" }}>
            {filterTags.map((tag) => {
              const isActive = activeTag === tag;
              return (
                <motion.button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className="text-sm font-semibold px-4 py-2 rounded-full transition-colors duration-150 flex-shrink-0"
                  style={{
                    background: isActive
                      ? "var(--filter-pill-active)"
                      : "var(--filter-pill-bg)",
                    color: isActive
                      ? "var(--filter-pill-active-text)"
                      : "var(--text-secondary)",
                    border: isActive
                      ? "1px solid transparent"
                      : "1px solid var(--border)",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tag}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.28 }}
                >
                  <ProjectCard
                    project={project}
                    onClick={setSelectedProject}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            className="flex flex-col items-center justify-center py-24 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div
              className="text-6xl font-display font-black mb-4 opacity-10 select-none"
              style={{ color: "var(--text-primary)" }}
            >
              ?
            </div>
            <p
              className="text-base font-medium mb-2"
              style={{ color: "var(--text-secondary)" }}
            >
              No projects found
            </p>
            <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>
              Try a different search term or filter
            </p>
            <motion.button
              onClick={() => { setSearch(""); setActiveTag("All"); }}
              className="text-sm font-semibold px-5 py-2.5 rounded-full"
              style={{ color: "var(--accent)", border: "1px solid var(--accent)" }}
              whileHover={{ scale: 1.05, background: "var(--accent)", color: "#fff" }}
              transition={{ duration: 0.2 }}
            >
              Clear filters
            </motion.button>
          </motion.div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
