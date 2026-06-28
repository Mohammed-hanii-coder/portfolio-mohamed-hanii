"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Home, Layers, BarChart2, FileText, Mail, Sun, Moon } from "lucide-react";
import { dockReveal } from "@/lib/animations";

const navItems = [
  { id: "home",     icon: <Home size={18} />,      label: "Home",     sectionId: "hero"     },
  { id: "skills",   icon: <Layers size={18} />,    label: "Skills",   sectionId: "skills"   },
  { id: "projects", icon: <BarChart2 size={18} />, label: "Projects", sectionId: "projects" },
  { id: "resume",   icon: <FileText size={18} />,  label: "Resume",   sectionId: "resume"   },
  { id: "contact",  icon: <Mail size={18} />,      label: "Contact",  sectionId: "contact"  },
];

interface DockNavProps {
  onNavigate?: (sectionId: string) => void;
}

export default function DockNav({ onNavigate }: DockNavProps) {
  const [active, setActive]   = useState("home");
  const [tooltip, setTooltip] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => { setMounted(true); }, []);

  const handleNav = (sectionId: string, id: string) => {
    setActive(id);
    if (onNavigate) {
      // Use the cinematic section transition
      onNavigate(sectionId);
    } else {
      // Fallback: plain smooth scroll
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const item = navItems.find((n) => n.sectionId === entry.target.id);
            if (item) setActive(item.id);
          }
        });
      },
      { threshold: 0.45 }
    );
    navItems.forEach(({ sectionId }) => {
      const el = document.getElementById(sectionId);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className="fixed bottom-6 dock-safe z-[50]"
      style={{ left: "50%", x: "-50%" }}
      variants={dockReveal}
      initial="hidden"
      animate="visible"
    >
      <div
        className="flex items-center gap-0.5 px-2.5 py-2 rounded-2xl"
        style={{
          background:           "var(--dock-bg)",
          backdropFilter:       "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          border:               "1px solid var(--dock-border)",
          boxShadow:            "0 8px 32px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
        {navItems.map((item) => (
          <div key={item.id} className="relative">
            {/* Tooltip */}
            <AnimatePresence>
              {tooltip === item.id && (
                <motion.div
                  className="absolute -top-11 left-1/2 -translate-x-1/2 text-xs font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap pointer-events-none z-50"
                  style={{
                    background: "var(--bg-card)",
                    border:     "1px solid var(--border)",
                    color:      "var(--text-primary)",
                    boxShadow:  "0 4px 16px rgba(0,0,0,0.18)",
                  }}
                  initial={{ opacity: 0, y: 4, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={  { opacity: 0, y: 4, scale: 0.88 }}
                  transition={{ duration: 0.18 }}
                >
                  {item.label}
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
                    style={{
                      borderLeft:  "4px solid transparent",
                      borderRight: "4px solid transparent",
                      borderTop:   "4px solid var(--border)",
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={() => handleNav(item.sectionId, item.id)}
              onMouseEnter={() => setTooltip(item.id)}
              onMouseLeave={() => setTooltip(null)}
              className="relative w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                color:      active === item.id ? "var(--text-primary)" : "var(--text-muted)",
                background: active === item.id ? "var(--bg-card)"      : "transparent",
                border:     active === item.id ? "1px solid var(--border)" : "1px solid transparent",
                transition: "color 0.2s, background 0.2s",
              }}
              whileHover={{ scale: 1.14 }}
              whileTap={  { scale: 0.88 }}
              transition={{ duration: 0.15 }}
            >
              {item.icon}
              {active === item.id && (
                <motion.div
                  layoutId="dock-active-dot"
                  className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ background: "var(--accent)" }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                />
              )}
            </motion.button>
          </div>
        ))}

        {/* Divider */}
        <div className="w-px h-6 mx-1 flex-shrink-0" style={{ background: "var(--border)" }} />

        {/* Theme toggle */}
        <div className="relative">
          <AnimatePresence>
            {tooltip === "theme" && (
              <motion.div
                className="absolute -top-11 left-1/2 -translate-x-1/2 text-xs font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap pointer-events-none z-50"
                style={{
                  background: "var(--bg-card)",
                  border:     "1px solid var(--border)",
                  color:      "var(--text-primary)",
                }}
                initial={{ opacity: 0, y: 4, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={  { opacity: 0, y: 4, scale: 0.88 }}
                transition={{ duration: 0.18 }}
              >
                {mounted && resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            onMouseEnter={() => setTooltip("theme")}
            onMouseLeave={() => setTooltip(null)}
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ color: "var(--text-muted)" }}
            whileHover={{ scale: 1.14, rotate: 15 }}
            whileTap={  { scale: 0.88 }}
            transition={{ duration: 0.18 }}
          >
            <AnimatePresence mode="wait">
              {mounted && (
                <motion.div
                  key={resolvedTheme}
                  initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
                  animate={{ opacity: 1, rotate:   0, scale: 1   }}
                  exit={  { opacity: 0, rotate:  30, scale: 0.7  }}
                  transition={{ duration: 0.25 }}
                >
                  {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
