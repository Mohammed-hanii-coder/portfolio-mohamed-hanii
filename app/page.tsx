"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DockNav from "@/components/layout/DockNav";
import SidebarSocials from "@/components/layout/SidebarSocials";
import IntroLoader from "@/components/layout/IntroLoader";
import SectionTransition from "@/components/layout/SectionTransition";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ResumeSection from "@/components/sections/ResumeSection";
import ContactSection from "@/components/sections/ContactSection";

// Map section IDs → display names used in the transition overlay
const SECTION_NAMES: Record<string, string> = {
  hero:     "HOME",
  about:    "ABOUT",
  skills:   "STACK",
  projects: "PROJECTS",
  resume:   "RESUME",
  contact:  "CONTACT",
};

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false);
  const [transition, setTransition] = useState<{ name: string; active: boolean }>({
    name: "",
    active: false,
  });
  const pendingTarget = useRef<string | null>(null);

  // Called by DockNav when user clicks a nav item
  const handleNavigate = useCallback(
    (sectionId: string) => {
      const name = SECTION_NAMES[sectionId] ?? sectionId.toUpperCase();

      // Show overlay
      setTransition({ name, active: true });
      pendingTarget.current = sectionId;

      // After overlay peaks → scroll to section
      const t1 = setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "instant" });
      }, 800);

      // Hide overlay after transition completes
      const t2 = setTimeout(() => {
        setTransition((prev) => ({ ...prev, active: false }));
      }, 1650);

      return () => { clearTimeout(t1); clearTimeout(t2); };
    },
    []
  );

  return (
    <>
      {/* ── INTRO LOADER ──────────────────────────────── */}
      <IntroLoader onComplete={() => setIntroComplete(true)} />

      {/* ── SECTION TRANSITION OVERLAY ─────────────────── */}
      <SectionTransition
        sectionName={transition.name}
        isVisible={transition.active}
      />

      {/* ── MAIN CONTENT ──────────────────────────────── */}
      <AnimatePresence>
        {introComplete && (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ResumeSection />
            <ContactSection />

            {/* Pass navigate handler to dock so it can trigger transitions */}
            <DockNav onNavigate={handleNavigate} />
            <SidebarSocials />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
