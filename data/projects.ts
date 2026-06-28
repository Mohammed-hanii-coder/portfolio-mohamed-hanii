// ═══════════════════════════════════════════════════════════════════════════
// DATA FILE: projects.ts
// ═══════════════════════════════════════════════════════════════════════════
// HOW TO ADD A PROJECT
// ─────────────────────
// 1. Copy one of the existing project objects below
// 2. Paste it at the END of the `projects` array
// 3. Fill in your details
// 4. Place screenshots in:  public/projects/<your-image>.jpg
// 5. Place a preview video in: public/projects/<your-video>.mp4  (optional)
//
// FIELDS EXPLAINED
// ─────────────────
// id           → unique string ID (e.g. "4", "5", …)
// slug         → URL-safe name used in /projects/[slug] (no spaces, use hyphens)
// title        → Displayed project name
// description  → Short card description (2 sentences max)
// longDescription → Full detail shown inside the modal / detail page
// images       → Array of image paths under /public/. First = card preview.
//                Add more for the gallery: ["/projects/p1.jpg", "/projects/p1b.jpg"]
// videoUrl     → Optional MP4 path for video preview: "/projects/demo.mp4"
// tags         → Array of tech tags used for FILTERING (must match FilterTag type)
// tech         → Full tech stack list shown in detail view (can be longer)
// category     → "ml" | "backend" | "frontend" | "fullstack" | "data" | "other"
// featured     → true shows "Featured" badge on the card
// githubUrl    → Link to GitHub repo (or undefined)
// demoUrl      → Link to live demo (or undefined)
// status       → "active" | "wip" | "archived"
// year         → Completion / start year
// ═══════════════════════════════════════════════════════════════════════════

export interface Project {
  id:              string;
  slug:            string;
  title:           string;
  description:     string;
  longDescription: string;
  images:          string[];           // paths under /public/
  videoUrl?:       string;             // optional video preview
  tags:            string[];           // filter tags
  tech:            string[];           // full tech list
  category:        "ml" | "backend" | "frontend" | "fullstack" | "data" | "other";
  featured:        boolean;
  githubUrl?:      string;
  demoUrl?:        string;
  status:          "active" | "wip" | "archived";
  year:            number;
}

// ─── YOUR PROJECTS ──────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id:    "4",
    slug:  "eduresource",
    title: "EduResource",
    description:
      "A centralized Django web platform for university students to upload, browse, and search academic materials — PDFs, slides, notes, and more.",
    longDescription:
      "EduResource is a full-stack academic resource-sharing platform built with Django, designed to connect university students through knowledge sharing. The platform features a clean, professional interface with a home hero section, a filterable materials library organized by category, and an advanced search engine that leverages Django ORM field lookups including icontains (case-insensitive title search), startswith (prefix matching), and category__name__icontains (relational category filtering). Students can upload PDFs, Word documents, presentations, and text notes through a structured form with category assignment and file validation. The platform was built for MNU students and demonstrates proficiency in Django's ORM, class-based views, template system, form handling, file uploads, and full-stack web development.",
    images:   [
      "/projects/eduresource-2.png",
      "/projects/eduresource-1.png",
      "/projects/eduresource-3.png",
      "/projects/eduresource-4.png",
      "/projects/eduresource-5.png",
      "/projects/eduresource-6.png",
    ],
    tags:     ["Python", "Django"],
    tech:     ["Python", "Django", "Django ORM", "SQLite", "HTML", "CSS", "Bootstrap", "Django Forms"],
    category: "fullstack",
    featured: true,
    githubUrl: "https://github.com/Mohammed-hanii-coder",
    demoUrl:   undefined,
    status:   "active",
    year:     2026,
  },
  {
    id:    "5",
    slug:  "houseai",
    title: "HouseAI",
    description:
      "An ensemble ML web app that predicts house prices using XGBoost, Random Forest, Extra Trees, and Gradient Boosting — achieving 88.52% R² accuracy on real estate data.",
    longDescription:
      "HouseAI is a full-stack machine learning web application for predicting house prices with professional-grade accuracy. The system trains and compares four ensemble models — Random Forest (85.77%), Extra Trees (86.48%), Gradient Boosting (87.98%), and XGBoost (88.52% R²) — selecting the best performer automatically. Users fill in a structured prediction form covering basic specs (bedrooms, bathrooms, floors, living area, lot area), quality metrics (condition 1–5, grade 1–13, view rating, waterfront), location data (zipcode, latitude, longitude), and renovation history. The platform returns an instant price estimate with a confidence score and property tier badge. An interactive analytics dashboard displays price distribution histograms and a full correlation heatmap across all housing features, while the Performance page ranks all trained models side-by-side with their R² Score, MAE, and RMSE metrics. The project demonstrates end-to-end ML engineering — from feature engineering (house_age, luxury_score, location_score) through hyperparameter tuning, model serialization, REST API design, and a fully responsive frontend.",
    images: [
      "/projects/houseai-1.png",
      "/projects/houseai-2.png",
      "/projects/houseai-3.png",
      "/projects/houseai-4.png",
      "/projects/houseai-5.png",
      "/projects/houseai-6.png",
      "/projects/houseai-7.png",
    ],
    tags:     ["Python", "Machine Learning", "Data Visualization"],
    tech:     [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Random Forest",
      "Extra Trees",
      "Gradient Boosting",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Flask",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    category:  "ml",
    featured:  true,
    githubUrl: "https://github.com/Mohammed-hanii-coder/HOUSE-PRICE-PREDICTION-ML-PROJECT",
    demoUrl:   undefined,
    status:    "active",
    year:      2025,
  },
  {
    id:    "6",
    slug:  "medihub",
    title: "MediHub",
    description:
      "An AI-powered healthcare platform built with Django 4.2 — featuring intelligent symptom analysis across 16+ conditions, doctor search, appointment booking, and medical record management.",
    longDescription:
      "MediHub is a full-stack AI-powered healthcare platform built with Django 4.2, designed to connect patients with certified medical specialists through a modern, professional interface. The platform features a role-based authentication system with separate portals for patients and doctors, allowing each role to access tailored dashboards and functionality. The AI Diagnosis engine analyzes natural language symptom input — with quick-add chips for common symptoms like fever, headache, and chest pain — and performs pattern matching across 200+ symptom combinations, returning a primary diagnosis with a real-time confidence score, urgency level (Low → Emergency), and recommended actions. The Doctors section lets patients search the specialist network by specialty and availability, while the appointment booking flow enables instant scheduling with any available doctor. The About page showcases the tech stack (Django 4.2, Bootstrap 5, SQLite/PostgreSQL, Chart.js, AI Engine) and platform values, and a Contact page provides a structured inquiry form with 24/7 emergency support information. MediHub demonstrates end-to-end full-stack engineering — from multi-role auth and relational data modeling to AI-driven diagnostics and a fully responsive, HIPAA-compliant UI.",
    images: [
      "/projects/medihub-1.png",
      "/projects/medihub-2.png",
      "/projects/medihub-3.png",
      "/projects/medihub-4.png",
      "/projects/medihub-5.png",
      "/projects/medihub-6.png",
      "/projects/medihub-7.png",
      "/projects/medihub-8.png",
      "/projects/medihub-9.png",
      "/projects/medihub-10.png",
    ],
    tags:     ["Python", "Django"],
    tech:     ["Python", "Django 4.2", "Django ORM", "SQLite", "PostgreSQL", "Bootstrap 5", "Chart.js", "Django Auth", "HTML", "CSS", "JavaScript"],
    category:  "fullstack",
    featured:  true,
    githubUrl: "https://github.com/Mohammed-hanii-coder/medihub",
    demoUrl:   undefined,
    status:    "active",
    year:      2026,
  },
  {
    id:    "7",
    slug:  "heartcare-ai",
    title: "HeartCare AI",
    description:
      "An ML diagnostic system that predicts heart disease from 13 clinical features using Logistic Regression, Random Forest, and SVM — trained on the UCI Heart Disease dataset with GridSearchCV hyperparameter tuning.",
    longDescription:
      "HeartCare AI is a complete machine learning pipeline — from raw data to real-time prediction — built with Flask and Scikit-learn. The system applies supervised learning to the UCI Heart Disease dataset (1,025 samples, 13 clinical features, 0 missing values, 2 target classes) to predict whether a patient has heart disease. Three classification models are trained and compared: Logistic Regression, Random Forest, and Support Vector Machine (SVM). GridSearchCV is used to find the optimal hyperparameters for each model, and the best-performing model is deployed in a Flask web interface for interactive prediction. The platform includes a Home & Dataset page with dataset statistics and a Feature Glossary covering all 13 clinical inputs — including age, chest pain type, resting blood pressure, cholesterol, fasting blood sugar, resting ECG, max heart rate, exercise-induced angina, ST depression, slope, major vessels, and thalassemia. A dedicated Train Model page triggers the full training pipeline, a Predict page accepts new patient data for real-time diagnosis, and a Best Parameters page displays the optimal hyperparameters found by GridSearchCV for each model. The target variable is balanced: 526 patients with heart disease vs 499 healthy patients.",
    images: [
      "/projects/heartcare-1.png",
      "/projects/heartcare-2.png",
      "/projects/heartcare-3.png",
      "/projects/heartcare-4.png",
      "/projects/heartcare-5.png",
      "/projects/heartcare-6.png",
      "/projects/heartcare-7.png",
      "/projects/heartcare-8.png",
      "/projects/heartcare-9.png",
      "/projects/heartcare-10.png",
      "/projects/heartcare-11.png",
    ],
    tags:     ["Python", "Machine Learning"],
    tech:     ["Python", "Flask", "Scikit-learn", "Logistic Regression", "Random Forest", "SVM", "GridSearchCV", "Pandas", "NumPy", "HTML", "CSS", "JavaScript"],
    category:  "ml",
    featured:  true,
    githubUrl: "https://github.com/Mohammed-hanii-coder/HEARTCARE-AI",
    demoUrl:   undefined,
    status:    "active",
    year:      2024,
  },
];

// ─── FILTER TAGS ─────────────────────────────────────────────────────────────
// These appear as filter pills in the Projects section.
// Add a new string here to create a new filter button.
// Make sure it matches at least one tag in your projects array.
// ─────────────────────────────────────────────────────────────────────────────
export type FilterTag =
  | "All"
  | "Python"
  | "React"
  | "Next.js"
  | "Django"
  | "Django REST Framework"
  | "Machine Learning"
  | "Data Visualization"
  | "PostgreSQL"
  | "TensorFlow"
  | "PyTorch"
  | "JavaScript"
  | "TypeScript"
  | "Tailwind CSS"
  | "Docker";

export const filterTags: FilterTag[] = [
  "All",
  "Python",
  "Machine Learning",
  "React",
  "Next.js",
  "Django",
  "Django REST Framework",
  "Data Visualization",
  "PostgreSQL",
  "TensorFlow",
  "PyTorch",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Docker",
];
