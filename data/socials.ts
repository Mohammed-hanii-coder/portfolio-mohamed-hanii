// ═══════════════════════════════════════════════════════════════════════════
// DATA FILE: socials.ts
// ═══════════════════════════════════════════════════════════════════════════
// HOW TO ADD SOCIAL LINKS
// ────────────────────────
// Add a new object to the `socials` array:
// {
//   name:  "Platform name" (shown as button label),
//   url:   "https://..." or "mailto:..." or "tel:...",
//   icon:  one of: "github" | "email" | "linkedin" | "instagram" | "twitter",
//   label: "Short handle or description",
// }
//
// The socials array is used in:
//  • ContactSection  → social link buttons
//  • ResumeModal     → Connect section
//  • SidebarSocials  → Right-side icons on desktop (github/linkedin/instagram only)
// ═══════════════════════════════════════════════════════════════════════════

export type SocialIcon = "github" | "email" | "linkedin" | "instagram" | "twitter";

export interface Social {
  name:  string;
  url:   string;
  icon:  SocialIcon;
  label: string;
}

export const socials: Social[] = [
  {
    name:  "GitHub",
    url:   "https://github.com/Mohammed-hanii-coder",
    icon:  "github",
    label: "Mohammed-hanii-coder",
  },
  {
    name:  "Email",
    url:   "mailto:mohamedhanii599@gmail.com",
    icon:  "email",
    label: "mohamedhanii599@gmail.com",
  },

  // ── ADD MORE SOCIALS BELOW ──────────────────────────────────────────────
  {
    name:  "LinkedIn",
    url:   "https://eg.linkedin.com/in/mohammed-hanii-9124623aa",
    icon:  "linkedin",
    label: "Mohammed Hanii",
  },
  {
    name:  "Instagram",
    url:   "https://www.instagram.com/ldoozzl?igsh=enhxMG5jeXE0bG5j",
    icon:  "instagram",
    label: "@ldoozzl",
  },
  // {
  //   name:  "Twitter / X",
  //   url:   "https://twitter.com/your-handle",
  //   icon:  "twitter",
  //   label: "@your-handle",
  // },
];

// Socials shown in the right sidebar (desktop only) — filtered to visual icons
export const sidebarSocials = socials.filter((s) =>
  (["github", "linkedin", "instagram"] as SocialIcon[]).includes(s.icon)
);
