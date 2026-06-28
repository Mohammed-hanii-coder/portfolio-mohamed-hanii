import type { Variants } from "framer-motion";

// ═══════════════════════════════════════════════════════════════════════════
// ANIMATION LIBRARY — Mohammed Hanii Portfolio
// ═══════════════════════════════════════════════════════════════════════════
//
// ── HOW TO ADJUST ANIMATION SPEED ──────────────────────────────────────────
//
//  1. DURATION  (how long an animation takes)
//     → Find the variant below and change `duration: X` (seconds)
//     → Example: duration: 0.65 → 0.95  makes it 46% slower
//
//  2. EASING CURVE  (the feel of the motion)
//     EASE         = [0.22, 1, 0.36, 1]   → snappy, premium
//     EASE_CINEMA  = [0.16, 1, 0.3,  1]   → slow start, silky end
//     "easeOut"                            → simple decelerate
//
//  3. STAGGER  (gap between cascading children)
//     staggerChildren: 0.08 → 0.14  makes cascade slower
//
//  4. INTRO LOADER speed  → components/layout/IntroLoader.tsx
//     → Change `t1` (2400) and `t2` (3300) setTimeout values
//
//  5. SECTION TRANSITION speed  → app/page.tsx
//     → Change `t1` (650) scroll delay and `t2` (1350) hide delay
//
// ═══════════════════════════════════════════════════════════════════════════

// ── Easing presets ─────────────────────────────────────────────────────────
export const EASE        = [0.22, 1, 0.36, 1] as const;
export const EASE_CINEMA = [0.16, 1, 0.3,  1] as const;
export const EASE_IN     = [0.4,  0, 1,    1] as const;
export const EASE_OUT    = [0,    0, 0.38, 1] as const;

// ── Fade variants ───────────────────────────────────────────────────────────
export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.82, ease: "easeOut" } },
};

export const fadeInUp: Variants = {
  hidden:  { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.95, ease: EASE } },
};

export const fadeInLeft: Variants = {
  hidden:  { opacity: 0, x: -46 },
  visible: { opacity: 1, x: 0,   transition: { duration: 0.95, ease: EASE } },
};

export const fadeInRight: Variants = {
  hidden:  { opacity: 0, x: 46 },
  visible: { opacity: 1, x: 0,   transition: { duration: 0.95, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1,    transition: { duration: 0.82, ease: EASE } },
};

// ── Stagger containers ──────────────────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

export const staggerContainerFast: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
};

export const staggerContainerSlow: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.2,  delayChildren: 0.22 } },
};

// ── Hero ─────────────────────────────────────────────────────────────────────
export const heroTextReveal: Variants = {
  hidden:  { opacity: 0, y: 52, skewY: 2 },
  visible: {
    opacity: 1, y: 0, skewY: 0,
    transition: { duration: 1.25, ease: EASE_CINEMA },
  },
};

export const heroLetterReveal: Variants = {
  hidden:  { y: "115%", opacity: 0 },
  visible: (i: number) => ({
    y: "0%", opacity: 1,
    transition: { duration: 1.15, ease: EASE_CINEMA, delay: i * 0.072 },
  }),
};

// Hero image floats in from below
export const heroImageReveal: Variants = {
  hidden:  { opacity: 0, scale: 0.9, y: 48 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 1.5, ease: EASE_CINEMA, delay: 0.55 },
  },
};

// ── Section headings ─────────────────────────────────────────────────────────
// Clip-path sweep from right → left (matches reference website reveal)
export const sectionTitleReveal: Variants = {
  hidden:  { clipPath: "inset(0 100% 0 0)", opacity: 1 },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 1.25, ease: EASE_CINEMA },
  },
};

export const sectionCursiveReveal: Variants = {
  hidden:  { opacity: 0, x: -20 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.88, ease: EASE },
  },
};

// ── Cards ─────────────────────────────────────────────────────────────────────
export const cardVariant: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.82, ease: EASE } },
};

export const skillIconReveal: Variants = {
  hidden:  { opacity: 0, scale: 0.7 },
  visible: {
    opacity: 1, scale: 1,
    transition: { type: "spring", stiffness: 145, damping: 22 },
  },
};

// ── Modals ────────────────────────────────────────────────────────────────────
export const modalBackdrop: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35 } },
  exit:    { opacity: 0, transition: { duration: 0.28, delay: 0.06 } },
};

export const modalContent: Variants = {
  hidden:  { opacity: 0, scale: 0.94, y: 28 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.58, ease: EASE },
  },
  exit: {
    opacity: 0, scale: 0.96, y: 14,
    transition: { duration: 0.32, ease: EASE_IN },
  },
};

// ── Dock ──────────────────────────────────────────────────────────────────────
export const dockReveal: Variants = {
  hidden:  { opacity: 0, y: 48 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.85, ease: EASE, delay: 2.0 },
  },
};

// ── Misc ─────────────────────────────────────────────────────────────────────
export const lineReveal: Variants = {
  hidden:  { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1, opacity: 1,
    transition: { duration: 1.15, ease: EASE },
  },
};

export const charReveal: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.75, ease: EASE } },
};

// ── scroll-trigger shorthand ─────────────────────────────────────────────────
export const inView = {
  initial:     "hidden"  as const,
  whileInView: "visible" as const,
  viewport:    { once: true, amount: 0.15 },
};

// backward compat alias
export const scrollRevealConfig = inView;
