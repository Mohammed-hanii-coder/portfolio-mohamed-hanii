"use client";

import { motion } from "framer-motion";
import { Github, Mail, Linkedin, Instagram } from "lucide-react";
import { socials } from "@/data/socials";
import { staggerContainer, fadeIn } from "@/lib/animations";

const iconMap: Record<string, React.ReactNode> = {
  github:    <Github    size={17} />,
  email:     <Mail      size={17} />,
  linkedin:  <Linkedin  size={17} />,
  instagram: <Instagram size={17} />,
};

export default function SidebarSocials() {
  const display = socials.filter((s) =>
    ["github", "linkedin", "instagram"].includes(s.icon)
  );

  if (display.length === 0) return null;

  return (
    <motion.div
      className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-3"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {display.map((social) => (
        <motion.a
          key={social.name}
          href={social.url}
          target={social.icon !== "email" ? "_blank" : undefined}
          rel="noopener noreferrer"
          title={social.name}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-200"
          style={{
            color:      "var(--text-muted)",
            border:     "1px solid var(--border)",
            background: "var(--bg-card)",
          }}
          variants={fadeIn}
          whileHover={{
            scale: 1.12,
            color: "var(--text-primary)",
            borderColor: "var(--accent)",
            transition: { duration: 0.18 },
          }}
        >
          {iconMap[social.icon]}
        </motion.a>
      ))}
    </motion.div>
  );
}
