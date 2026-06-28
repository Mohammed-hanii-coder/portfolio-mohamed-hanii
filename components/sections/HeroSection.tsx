"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { staggerContainer, fadeIn, heroImageReveal } from "@/lib/animations";

const roles = [
  "Machine Learning Engineer",
  "Full Stack Developer",
  "Data Analyst",
  "AI Solutions Builder",
  "Software Engineer",
];

// ─────────────────────────────────────────────────────────────
// Single-line mask reveal — entire name on ONE line, Cabinet Grotesk
// Uses viewport-relative font size so it never overflows
// ─────────────────────────────────────────────────────────────
function HeroName({ name, delay = 0 }: { name: string; delay?: number }) {
  return (
    <div
      aria-label={name}
      className="hero-name-single-line font-display font-black leading-none"
      style={{
        /*
         * clamp(min, preferred, max):
         * 320px → 2.4rem  "MOHAMMED HANII" (14 chars) × ~12px ≈ 168px — fits fine
         * 768px → ~5.3vw  ≈ 40px
         * 1440px → 6rem   (capped)
         *
         * The key insight: "MOHAMMED HANII" is ~14 glyphs wide.
         * At 6rem (96px) each glyph ≈ 58px → total ≈ 812px → fits 1440px wide.
         * At 2.4rem (38px) each glyph ≈ 23px → total ≈ 322px → fits 320px.
         */
        fontSize: "clamp(2.4rem, 5.5vw, 6rem)",
        letterSpacing: "-0.03em",
        color: "var(--text-primary)",
        whiteSpace: "nowrap",
        overflow: "visible",
      }}
    >
      {/* Render all letters in one horizontal pass */}
      {name.split("").map((char, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "bottom",
            lineHeight: 1,
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "115%", opacity: 0 }}
            animate={{ y: "0%",   opacity: 1 }}
            transition={{
              duration: 1.12,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + (char === " " ? 0 : i * 0.065),
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing,    setTyping]    = useState(true);

  // Cursor-following glow — desktop only
  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const springX = useSpring(cursorX, { stiffness: 50, damping: 22 });
  const springY = useSpring(cursorY, { stiffness: 50, damping: 22 });

  useEffect(() => {
    const move = (e: MouseEvent) => { cursorX.set(e.clientX); cursorY.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  // Typewriter
  useEffect(() => {
    const cur = roles[roleIndex];
    if (typing) {
      if (displayed.length < cur.length) {
        const t = setTimeout(() => setDisplayed(cur.slice(0, displayed.length + 1)), 65);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setTyping(false), 2600);
      return () => clearTimeout(t);
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      }
      setRoleIndex((i) => (i + 1) % roles.length);
      setTyping(true);
    }
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Cursor glow — desktop only */}
      <motion.div
        className="pointer-events-none fixed z-0 rounded-full hidden md:block"
        style={{
          width: 360,
          height: 360,
          left: springX,
          top:  springY,
          x: "-50%",
          y: "-50%",
          background: "radial-gradient(circle, var(--glow) 0%, transparent 68%)",
        }}
      />

      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, var(--border) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          opacity: 0.5,
        }}
      />

      {/* Left accent glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 18% 50%, rgba(77,139,245,0.065) 0%, transparent 70%)",
        }}
      />

      <div className="container-main w-full relative z-10 pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-24 lg:pb-32">
        {/*
          Layout:
          – Mobile/Tablet:  stacked (text first, image below)
          – Desktop lg+:    side-by-side [text | image]
        */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-8 sm:gap-10 lg:gap-10 xl:gap-14">

          {/* ── TEXT BLOCK ─────────────────────────────── */}
          <motion.div
            className="flex flex-col justify-center min-w-0 lg:max-w-[55%]"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >

            {/* "This is" — cursive accent */}
            <motion.span
              className="font-cursive font-semibold block mb-3"
              style={{
                fontSize: "clamp(1.3rem, 2.5vw, 2.2rem)",
                color: "var(--accent)",
                lineHeight: 1.15,
              }}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            >
              This is
            </motion.span>

            {/*
              ── HERO NAME — SINGLE LINE ──────────────────
              "MOHAMMED HANII" always on one line.
              Font: Cabinet Grotesk.
              Size: clamp(2.4rem, 5.5vw, 6rem) — tested 320px→1920px.
              Letter mask reveal with stagger.
            */}
            <div className="mb-4 overflow-visible">
              <HeroName name="MOHAMMED HANII" delay={0.2} />
            </div>

            {/* Typewriter role */}
            <div className="mb-5 flex items-center" style={{ minHeight: "2.2rem" }}>
              <motion.span
                className="font-cursive font-semibold"
                style={{
                  fontSize: "clamp(1rem, 2.2vw, 1.85rem)",
                  color: "var(--accent)",
                  lineHeight: 1.3,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.75 }}
              >
                {displayed}
                <span
                  style={{
                    display: "inline-block",
                    width: "2px",
                    height: "0.8em",
                    background: "var(--accent)",
                    marginLeft: "2px",
                    verticalAlign: "middle",
                    borderRadius: "1px",
                    animation: "blink 1.1s step-end infinite",
                  }}
                />
              </motion.span>
            </div>

            {/* Tagline */}
            <motion.p
              className="text-sm sm:text-[15px] leading-relaxed mb-8 max-w-[420px]"
              style={{ color: "var(--text-secondary)" }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Machine Learning Engineer crafting intelligent systems, scalable
              applications, and impactful digital experiences.
            </motion.p>

            {/* Status row */}
            <motion.div
              className="flex flex-wrap items-center gap-2.5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9, duration: 0.85 }}
            >
              {/* Available */}
              <motion.div
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium select-none"
                style={{
                  background: "var(--bg-card)",
                  border:     "1px solid var(--border)",
                  color:      "var(--text-primary)",
                }}
                whileHover={{ scale: 1.05, transition: { duration: 0.18 } }}
              >
                <motion.span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: "#22c55e" }}
                  animate={{
                    boxShadow: [
                      "0 0 0 0px rgba(34,197,94,0.5)",
                      "0 0 0 5px rgba(34,197,94,0)",
                      "0 0 0 0px rgba(34,197,94,0.5)",
                    ],
                  }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
                Available
              </motion.div>

              {/* Timezone */}
              <div
                className="px-4 py-2 rounded-full text-sm font-medium select-none"
                style={{
                  background: "var(--bg-card)",
                  border:     "1px solid var(--border)",
                  color:      "var(--text-secondary)",
                }}
              >
                UTC+02:00
              </div>

              {/* CTA */}
              <motion.a
                href="mailto:mohamedhanii599@gmail.com"
                className="px-5 py-2 rounded-full text-sm font-semibold"
                style={{ background: "var(--accent)", color: "#fff" }}
                whileHover={{ scale: 1.07, opacity: 0.88 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.18 }}
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </motion.div>

          {/* ── IMAGE BLOCK ────────────────────────────── */}
          <motion.div
            className="flex justify-center items-center flex-shrink-0"
            variants={heroImageReveal}
            initial="hidden"
            animate="visible"
          >
            <div className="relative">
              {/* Ghost number — top-left, desktop only */}
              <motion.div
                className="absolute -left-8 top-6 font-display font-black select-none pointer-events-none hidden lg:block"
                style={{
                  color: "var(--text-primary)",
                  opacity: 0.055,
                  fontSize: "4rem",
                  letterSpacing: "-0.04em",
                }}
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                4.0
              </motion.div>

              {/* Ghost number — bottom-right, desktop only */}
              <motion.div
                className="absolute -right-6 bottom-10 font-display font-black select-none pointer-events-none hidden lg:block"
                style={{
                  color: "var(--text-primary)",
                  opacity: 0.055,
                  fontSize: "4rem",
                  letterSpacing: "-0.04em",
                }}
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              >
                5.0
              </motion.div>

              {/* Shadow frame — desktop only */}
              <div
                className="absolute -top-4 -right-4 rounded-3xl -z-10 hidden lg:block"
                style={{
                  width:  "clamp(180px, 22vw, 310px)",
                  height: "clamp(250px, 32vw, 420px)",
                  background: "var(--bg-secondary)",
                  border: "1.5px solid var(--border)",
                }}
              />

              {/* Main photo frame */}
              <motion.div
                className="relative rounded-3xl overflow-hidden group"
                style={{
                  width:     "clamp(180px, 22vw, 310px)",
                  height:    "clamp(250px, 32vw, 420px)",
                  background: "#0f0f0f",
                  border:    "1.5px solid var(--border)",
                  boxShadow: "0 28px 64px rgba(0,0,0,0.38)",
                }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.025, transition: { duration: 0.38 } }}
              >
                <Image
                  src="/profile.jpg"
                  alt="Mohammed Hanii — Machine Learning Engineer"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                  sizes="(max-width: 640px) 180px, (max-width: 1024px) 240px, 310px"
                />
                {/* Bottom fade overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.42) 100%)",
                  }}
                />
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator — desktop */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 hidden lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 0.95 }}
      >
        <span
          className="text-[10px] font-bold uppercase tracking-[0.22em]"
          style={{ color: "var(--text-muted)" }}
        >
          Scroll
        </span>
        <motion.div
          className="w-px h-7 rounded-full"
          style={{
            background: "linear-gradient(to bottom, var(--accent), transparent)",
          }}
          animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
