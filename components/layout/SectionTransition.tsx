"use client";

import { motion, AnimatePresence } from "framer-motion";

interface SectionTransitionProps {
  sectionName: string;
  isVisible: boolean;
}

// Each letter slides up from a clipped mask — premium reveal
function RevealLetter({ char, index }: { char: string; index: number }) {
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
        initial={{ y: "115%", opacity: 0 }}
        animate={{ y: "0%",   opacity: 1 }}
        exit={  { y: "-115%", opacity: 0 }}
        transition={{
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1],
          delay: index * 0.06,
        }}
      >
        {char}
      </motion.span>
    </span>
  );
}

export default function SectionTransition({
  sectionName,
  isVisible,
}: SectionTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key={`transition-${sectionName}`}
          className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.38, ease: "easeOut" }}
        >
          {/* Dark blurred overlay */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:              "rgba(5,5,5,0.9)",
              backdropFilter:          "blur(18px)",
              WebkitBackdropFilter:    "blur(18px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />

          {/* Content */}
          <div className="relative z-10 text-center px-6">

            {/* "Navigating to" label */}
            <motion.p
              className="font-cursive mb-3"
              style={{
                fontSize:   "clamp(0.9rem, 1.8vw, 1.3rem)",
                color:      "#4d8bf5",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={  { opacity: 0, y: -8 }}
              transition={{ delay: 0.15, duration: 0.55 }}
            >
              Navigating to
            </motion.p>

            {/* Section name — letter by letter reveal */}
            <div
              className="font-display font-black leading-none"
              style={{
                fontSize:      "clamp(2.8rem, 11vw, 8.5rem)",
                letterSpacing: "-0.04em",
                color:         "#efefef",
                whiteSpace:    "nowrap",
              }}
            >
              {sectionName.split("").map((ch, i) => (
                <RevealLetter key={`${sectionName}-${i}`} char={ch} index={i} />
              ))}
            </div>

            {/* Animated accent line */}
            <motion.div
              className="mx-auto mt-6 h-px rounded-full"
              style={{
                background: "linear-gradient(90deg, transparent, #4d8bf5, transparent)",
                maxWidth:   "180px",
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={  { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
