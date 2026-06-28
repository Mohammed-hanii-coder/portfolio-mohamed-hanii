"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Mail, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactModal from "@/components/contact/ContactModal";
import { staggerContainer, fadeIn, cardVariant, inView } from "@/lib/animations";

const contactLinks = [
  {
    icon:      <Github    size={20} />,
    label:     "GitHub",
    sublabel:  "Mohammed-hanii-coder",
    href:      "https://github.com/Mohammed-hanii-coder",
    external:  true,
    iconColor: "var(--text-primary)",
  },
  {
    icon:      <Mail size={20} />,
    label:     "Email",
    sublabel:  "mohamedhanii599@gmail.com",
    href:      "mailto:mohamedhanii599@gmail.com",
    external:  false,
    iconColor: "var(--accent)",
  },
  {
    icon:      <Linkedin size={20} />,
    label:     "LinkedIn",
    sublabel:  "Mohammed Hanii",
    href:      "https://eg.linkedin.com/in/mohammed-hanii-9124623aa",
    external:  true,
    iconColor: "#0A66C2",
  },
  {
    icon:      <Instagram size={20} />,
    label:     "Instagram",
    sublabel:  "@ldoozzl",
    href:      "https://www.instagram.com/ldoozzl?igsh=enhxMG5jeXE0bG5j",
    external:  true,
    iconColor: "#E1306C",
  },
];

export default function ContactSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="contact" className="section-padding" style={{ background: "var(--bg-primary)" }}>
      <div className="container-main">
        <SectionHeading cursive="Get in" bold="Touch" className="mb-14" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* ── Left ── */}
          <motion.div variants={staggerContainer} {...inView} className="space-y-6">
            <motion.p
              variants={fadeIn}
              className="text-[15px] leading-relaxed max-w-md"
              style={{ color: "var(--text-secondary)" }}
            >
              I&apos;m open to collaborations, freelance projects, and interesting
              conversations about AI, machine learning, and software engineering.
              Let&apos;s build something meaningful together.
            </motion.p>

            <motion.button
              variants={fadeIn}
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold"
              style={{ background: "var(--accent)", color: "#fff" }}
              whileHover={{ scale: 1.05, opacity: 0.9 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.18 }}
            >
              <Mail size={16} />
              Contact Me
            </motion.button>

            {/* Availability card */}
            <motion.div
              variants={cardVariant}
              className="card-base p-5 flex items-center gap-4 max-w-xs"
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(34,197,94,0.1)" }}
              >
                <motion.span
                  className="w-3 h-3 rounded-full block"
                  style={{ background: "#22c55e" }}
                  animate={{
                    boxShadow: [
                      "0 0 0 0px rgba(34,197,94,0.5)",
                      "0 0 0 7px rgba(34,197,94,0)",
                      "0 0 0 0px rgba(34,197,94,0.5)",
                    ],
                  }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <div>
                <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                  Currently Available
                </p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                  Open for projects & collaborations
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Social buttons ── */}
          <motion.div className="space-y-3" variants={staggerContainer} {...inView}>
            {contactLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between p-5 rounded-2xl group"
                style={{
                  background: "var(--bg-card)",
                  border:     "1px solid var(--border)",
                }}
                variants={cardVariant}
                whileHover={{ y: -4, borderColor: "var(--accent)", transition: { duration: 0.2 } }}
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "var(--badge-bg)",
                      border:     "1px solid var(--border)",
                      color:      link.iconColor,
                    }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.icon}
                  </motion.div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                      {link.label}
                    </p>
                    <p
                      className="text-xs mt-0.5 break-all sm:break-normal"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {link.sublabel}
                    </p>
                  </div>
                </div>
                <motion.div
                  style={{ color: "var(--text-muted)" }}
                  whileHover={{ x: 2, y: -2, color: "var(--accent)" }}
                  transition={{ duration: 0.18 }}
                  className="flex-shrink-0"
                >
                  <ArrowUpRight size={17} />
                </motion.div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="container-main mt-20">
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid var(--border)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-sm font-bold font-display" style={{ color: "var(--text-primary)" }}>
            Mohammed Hanii
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} — Machine Learning Engineer
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Built with Next.js & Framer Motion
          </p>
        </motion.div>
      </div>

      <ContactModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </section>
  );
}
