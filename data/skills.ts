// ═══════════════════════════════════════════════════════════════════════════
// DATA FILE: skills.ts
// ═══════════════════════════════════════════════════════════════════════════
// HOW TO ADD / EDIT SKILLS
// ─────────────────────────
// 1. techGridSkills  → Powers the big dashed icon grid (main visual)
//    - Add an object: { name: "Tool Name", abbr: "AB", color: "#hexcolor" }
//    - abbr: 2-3 character abbreviation shown in the box
//    - color: any hex color (will be used at ~10% opacity for the bg)
//
// 2. skillCategories → Powers the 4 category cards below the grid
//    - Each category has a name and an array of skill names
//    - Just add/remove strings from the `skills` array
// ═══════════════════════════════════════════════════════════════════════════

export interface Skill {
  name:      string;
  iconType:  "text";
  textIcon?: string;
  color?:    string;
}

export interface SkillCategory {
  id:     string;
  name:   string;
  skills: Skill[];
}

// ── Main grid (displayed as icon boxes) ────────────────────────────────────
export const techGridSkills = [
  { name: "Python",      abbr: "PY",  color: "#3776AB" },
  { name: "JavaScript",  abbr: "JS",  color: "#F7DF1E" },
  { name: "React",       abbr: "Re",  color: "#61DAFB" },
  { name: "Next.js",     abbr: "NX",  color: "#e0e0e0" },
  { name: "TypeScript",  abbr: "TS",  color: "#3178C6" },
  { name: "Django",      abbr: "DJ",  color: "#44b78b" },
  { name: "TensorFlow",  abbr: "TF",  color: "#FF6F00" },
  { name: "PyTorch",     abbr: "PT",  color: "#EE4C2C" },
  { name: "PostgreSQL",  abbr: "PG",  color: "#336791" },
  { name: "Docker",      abbr: "DK",  color: "#2496ED" },
  { name: "Tailwind",    abbr: "TW",  color: "#06B6D4" },
  { name: "Git",         abbr: "GT",  color: "#F05032" },
  { name: "Scikit",      abbr: "SK",  color: "#F7931E" },
  { name: "NumPy",       abbr: "NP",  color: "#4DABCF" },
  { name: "Pandas",      abbr: "PD",  color: "#e97627" },
  { name: "Linux",       abbr: "LX",  color: "#FCC624" },
  // ← ADD MORE HERE
  // { name: "FastAPI", abbr: "FA", color: "#009688" },
];

// ── Category breakdown cards ────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
  {
    id:   "ml-ai",
    name: "Machine Learning & AI",
    skills: [
      { name: "Python",        iconType: "text" },
      { name: "TensorFlow",    iconType: "text" },
      { name: "PyTorch",       iconType: "text" },
      { name: "Scikit-Learn",  iconType: "text" },
      { name: "Pandas",        iconType: "text" },
      { name: "NumPy",         iconType: "text" },
      { name: "Data Viz",      iconType: "text" },
      // { name: "OpenCV", iconType: "text" },  // ← add more here
    ],
  },
  {
    id:   "backend",
    name: "Backend Development",
    skills: [
      { name: "Django",        iconType: "text" },
      { name: "DRF",           iconType: "text" },
      { name: "PostgreSQL",    iconType: "text" },
      { name: "SQLite",        iconType: "text" },
      // { name: "FastAPI",    iconType: "text" },
    ],
  },
  {
    id:   "frontend",
    name: "Frontend Development",
    skills: [
      { name: "HTML5",         iconType: "text" },
      { name: "CSS3",          iconType: "text" },
      { name: "JavaScript",    iconType: "text" },
      { name: "React",         iconType: "text" },
      { name: "Next.js",       iconType: "text" },
      { name: "Tailwind CSS",  iconType: "text" },
      { name: "HTMX",          iconType: "text" },
    ],
  },
  {
    id:   "tools",
    name: "Tools & Technologies",
    skills: [
      { name: "Git",           iconType: "text" },
      { name: "GitHub",        iconType: "text" },
      { name: "Docker",        iconType: "text" },
      { name: "Linux",         iconType: "text" },
      { name: "VS Code",       iconType: "text" },
    ],
  },
];
