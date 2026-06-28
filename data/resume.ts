// ═══════════════════════════════════════════════════════════════════════════
// DATA FILE: resume.ts
// ═══════════════════════════════════════════════════════════════════════════
// HOW TO EDIT THE DIGITAL CV
// ───────────────────────────
// • profile            → 3–4 sentence summary shown at the top of the CV modal
// • fieldsOfInterest   → bullet list on the right panel
// • technicalExpertise → tag pills in the right panel
// • focusAreas         → star list in the right panel
// • education          → each entry = one education card (add more objects)
// • experience         → each entry = one experience card on the timeline
// • certifications     → uncomment + fill in when you earn a cert
// • majorProjects      → large uppercase list on the LEFT panel of the CV modal
// • downloadUrl        → path to your PDF CV in /public/ (e.g. "/cv.pdf")
//                        Set to undefined to hide the Download button
// ═══════════════════════════════════════════════════════════════════════════

export interface Education {
  degree:       string;
  institution:  string;
  period:       string;
  status:       "current" | "completed";
  description?: string;
}

export interface Experience {
  title:       string;
  company:     string;
  period:      string;
  description: string;
  tech:        string[];
}

export interface Certification {
  name:           string;
  issuer:         string;
  year:           string;
  credentialUrl?: string;
}

export interface ResumeData {
  profile:            string;
  fieldsOfInterest:   string[];
  technicalExpertise: string[];
  focusAreas:         string[];
  education:          Education[];
  experience:         Experience[];
  certifications:     Certification[];
  majorProjects:      string[];
  downloadUrl?:       string;
}

export const resumeData: ResumeData = {

  // ── Profile summary ──────────────────────────────────────────────────────
  profile:
    "Machine Learning Engineer passionate about building intelligent systems, scalable web applications, and data-driven solutions. Focused on combining artificial intelligence, software engineering, and modern development practices to create impactful products that solve real-world problems. From AI-powered applications and analytics dashboards to management systems and educational platforms, I enjoy transforming ideas into reliable and scalable software.",

  // ── Fields of interest ───────────────────────────────────────────────────
  fieldsOfInterest: [
    "Artificial Intelligence",
    "Machine Learning",
    "Software Engineering",
    "Data Analytics",
  ],

  // ── Technical expertise tag pills ────────────────────────────────────────
  technicalExpertise: [
    "Machine Learning",
    "Deep Learning",
    "Data Analytics",
    "Data Visualization",
    "Backend Development",
    "Frontend Development",
    "Database Design",
    "System Development",
  ],

  // ── Focus areas ──────────────────────────────────────────────────────────
  focusAreas: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full Stack Development",
    "Data Analytics",
    "Business Systems",
    "Automation Solutions",
  ],

  // ── Education ────────────────────────────────────────────────────────────
  // Add more objects here for additional degrees / courses
  education: [
    {
      degree:      "Management Information Systems (MIS)",
      institution: "Menofia National University (MNU)",
      period:      "2023 – Present",
      status:      "current",
      description:
        "Studying the intersection of information technology and business management, with focus on AI applications, software systems, and data-driven decision making.",
    },
    // {
    //   degree:      "Another Degree",
    //   institution: "University Name",
    //   period:      "2020 – 2023",
    //   status:      "completed",
    // },
  ],

  // ── Work experience ──────────────────────────────────────────────────────
  // Add more objects for each job / freelance engagement
  experience: [
    {
      title:       "Machine Learning Engineer",
      company:     "Freelance / Self-Employed",
      period:      "2023 – Present",
      description:
        "Building machine learning models, data pipelines, and AI-powered applications for various clients and personal projects. Delivering end-to-end solutions from data collection and model training to deployment and monitoring.",
      tech: ["Python", "TensorFlow", "PyTorch", "Django", "React"],
    },
    // {
    //   title:   "Junior Developer",
    //   company: "Company Name",
    //   period:  "2022 – 2023",
    //   description: "...",
    //   tech: ["Python", "Django"],
    // },
  ],

  // ── Certifications ───────────────────────────────────────────────────────
  // Uncomment and fill in as you earn certifications
  certifications: [
    // {
    //   name:          "Machine Learning Specialization",
    //   issuer:        "Coursera / DeepLearning.AI",
    //   year:          "2024",
    //   credentialUrl: "https://coursera.org/verify/...",
    // },
    // {
    //   name:          "TensorFlow Developer Certificate",
    //   issuer:        "Google",
    //   year:          "2024",
    // },
  ],

  // ── Major projects list (shown large in the CV modal left panel) ──────────
  // These appear as large uppercase text — list your most important work here
  majorProjects: [
    "EDURESOURCE",
    "HOUSEAI",
    "MEDIHUB",
    "HEARTCARE AI",
    // "YOUR NEXT PROJECT",   // ← add here
  ],

  // ── CV download ──────────────────────────────────────────────────────────
  // Place your PDF at /public/cv-mohammed-hanii.pdf then set the path:
  downloadUrl: undefined,
  // downloadUrl: "/cv-mohammed-hanii.pdf",
};
