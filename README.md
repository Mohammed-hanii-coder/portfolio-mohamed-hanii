# Mohamed Hanii — Portfolio

A production-ready Next.js 14 portfolio website inspired by [temrevil.com](https://temrevil.com), built with:

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **next-themes** (dark/light mode)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open http://localhost:3000
```

---

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout + metadata + fonts
│   ├── page.tsx                # Main page (all sections)
│   ├── globals.css             # CSS variables (dark/light) + base styles
│   └── projects/[slug]/        # Dynamic project detail pages
│
├── components/
│   ├── layout/
│   │   ├── DockNav.tsx         # Floating bottom navigation dock
│   │   └── SidebarSocials.tsx  # Right sidebar social icons
│   ├── sections/
│   │   ├── HeroSection.tsx     # Hero with name, typewriter, profile image
│   │   ├── AboutSection.tsx    # About me + stats
│   │   ├── SkillsSection.tsx   # Tech grid + category cards
│   │   ├── ProjectsSection.tsx # Projects with search + filter
│   │   ├── ResumeSection.tsx   # Digital CV trigger
│   │   └── ContactSection.tsx  # Contact links + footer
│   ├── projects/
│   │   ├── ProjectCard.tsx     # Individual project card
│   │   └── ProjectModal.tsx    # Project detail modal
│   ├── resume/
│   │   └── ResumeModal.tsx     # Full digital CV modal
│   ├── contact/
│   │   └── ContactModal.tsx    # Calendar + message modal
│   └── ui/
│       ├── Modal.tsx           # Base modal wrapper
│       ├── Badge.tsx           # Pill/badge component
│       └── SectionHeading.tsx  # Cursive + bold heading pattern
│
├── data/                       # ✏️  EDIT YOUR CONTENT HERE
│   ├── projects.ts             # Your projects
│   ├── skills.ts               # Tech stack
│   ├── resume.ts               # CV / resume data
│   └── socials.ts              # Social links
│
├── lib/
│   ├── animations.ts           # All Framer Motion variants
│   └── utils.ts                # Utility functions
│
└── public/
    ├── profile.jpg             # Your profile image
    └── projects/               # Project screenshots
```

---

## ✏️ How to Customize Content

### Add / Edit Projects → `data/projects.ts`

```ts
{
  id: "4",
  slug: "my-new-project",        // URL: /projects/my-new-project
  title: "My New Project",
  description: "Short description shown on the card.",
  longDescription: "Full description shown in the modal/page.",
  images: ["/projects/my-project-preview.jpg"],  // place images in public/projects/
  videoUrl: undefined,
  tags: ["Python", "React"],     // must match FilterTag values
  category: "fullstack",
  featured: true,
  githubUrl: "https://github.com/...",
  demoUrl: "https://...",
  status: "active",
  year: 2025,
  tech: ["Python", "Django", "React"],
}
```

### Update Skills → `data/skills.ts`

Add skills to `techGridSkills` array and/or `skillCategories`.

### Update Resume → `data/resume.ts`

Edit education, experience, certifications, focus areas, and major projects list.

### Add Social Links → `data/socials.ts`

Add more social entries — they'll appear in the Contact section and Resume modal.

---

## 🖼️ Profile Image

Replace `public/profile.jpg` with your own photo.

---

## 📄 Download CV Button

To enable the CV download button:
1. Place your CV PDF at `public/cv-mohamed-hanii.pdf`
2. In `data/resume.ts`, set: `downloadUrl: "/cv-mohamed-hanii.pdf"`

---

## 🎨 Theme Colors

Edit CSS variables in `app/globals.css`:
- Dark mode: under `.dark { ... }`
- Light mode: under `:root { ... }`

Key variable: `--accent` controls the blue highlight color.

---

## 🏗️ Build for Production

```bash
npm run build
npm start
```

---

## 📦 Deploy

Works on Vercel, Netlify, or any Node.js host.

```bash
# Vercel (recommended)
npx vercel --prod
```
