"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroLoaderProps {
  onComplete: () => void;
}

// Each letter slides up from a mask — Cabinet Grotesk
function MaskLetter({ char, delay }: { char: string; delay: number }) {
  return (
    <span
      style={{
        display:       "inline-block",
        overflow:      "hidden",
        lineHeight:    1,
        verticalAlign: "bottom",
      }}
    >
      <motion.span
        style={{ display: "inline-block" }}
        initial={{ y: "110%", opacity: 0 }}
        animate={{ y: "0%",   opacity: 1 }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  );
}

// The full name on ONE line — responsive font size
const FULL_NAME = "MOHAMMED HANII";

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [phase, setPhase] = useState<"show" | "exit">("show");

  useEffect(() => {
    // Hold after letters finish animating (~2.4s), then begin exit
    const t1 = setTimeout(() => setPhase("exit"), 2900);
    // Fire onComplete after exit fades
    const t2 = setTimeout(() => onComplete(), 3900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase === "show" && (
        <motion.div
          key="intro-loader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center select-none overflow-hidden"
          style={{ background: "#080808" }}
          exit={{
            opacity: 0,
            transition: { duration: 0.82, ease: [0.4, 0, 0.2, 1] },
          }}
        >
          {/* Dot grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.042) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />

          {/* Blue ambient glow */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: "60vmax",
              height: "60vmax",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(77,139,245,0.11) 0%, transparent 68%)",
              left: "50%",
              top:  "50%",
              x: "-50%",
              y: "-50%",
            }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* ── Name block — SINGLE LINE ── */}
          <div className="relative z-10 text-center px-6" style={{ width: "100%", maxWidth: "96vw" }}>

            {/*
              "MOHAMMED HANII" on ONE line.
              clamp(2.2rem, 9vw, 8rem):
                320px  → 2.2rem  — 14 glyphs × ~14px ≈ 196px — fits ✓
                768px  → ~69px   — fits ✓
                1440px → 8rem    — fits ✓
              white-space: nowrap keeps it on one line regardless.
            */}
            <div
              className="font-display font-black leading-none tracking-tight"
              style={{
                fontSize:       "clamp(2.2rem, 9vw, 8rem)",
                letterSpacing:  "-0.035em",
                color:          "#efefef",
                whiteSpace:     "nowrap",
                display:        "inline-block",
              }}
            >
              {FULL_NAME.split("").map((ch, i) => (
                <MaskLetter
                  key={i}
                  char={ch}
                  // Space between first and second name gets same delay as surrounding letters
                  delay={0.14 + i * 0.068}
                />
              ))}
            </div>

            {/* Subtitle */}
            <motion.p
              className="font-cursive mt-4"
              style={{
                fontSize:   "clamp(0.9rem, 2.2vw, 1.4rem)",
                color:      "#4d8bf5",
                fontWeight: 600,
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.7 }}
            >
              Machine Learning Engineer
            </motion.p>

            {/* Accent underline */}
            <motion.div
              className="mx-auto mt-5 h-px rounded-full"
              style={{
                background: "linear-gradient(90deg, transparent, #4d8bf5, transparent)",
                maxWidth:   "260px",
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: 1.9 }}
            />
          </div>

          {/* Progress bar */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            style={{ width: "110px" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <div
              className="h-px rounded-full"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: "#4d8bf5", transformOrigin: "left" }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.6, ease: "linear", delay: 0.2 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
