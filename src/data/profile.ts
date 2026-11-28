/**
 * ============================================================================
 *  THE ONLY FILE YOU NEED TO EDIT.
 *  Every page, the printable CV, BibTeX/APA citations, counters and SEO data
 *  are generated from what is written here. See HOW_TO_EDIT.md.
 *
 *  Everything marked `// TODO: replace` is placeholder content.
 *  Search this file for "TODO" and replace each one before you share the site.
 *  To hide a whole section, make its list empty: `export const awards: Award[] = [];`
 * ============================================================================
 */
import type {
  Award,
  Certification,
  Education,
  Experience,
  Language,
  Leadership,
  Personal,
  Project,
  Publication,
  Referee,
  ResearchStatement,
  Skills,
  SocialLinks,
  TargetProgramme,
  Teaching,
  TestScore,
} from "@/types/profile";

// ---------------------------------------------------------------------------
// Personal details
// ---------------------------------------------------------------------------
export const personal: Personal = {
  name: "Darya Khan", // TODO: replace — must match passport / papers exactly
  nameVariants: ["D. Khan", "Khan, D."], // TODO: replace — how your name appears in author lists
  title: "Planning Engineer", // TODO: replace
  tagline:
    "I build machine-learning systems that work in production and study how to make them trustworthy in low-resource settings.", // TODO: replace
  position: "Planning Engineer", // TODO: replace
  organisation: "Value Engineering", // TODO: replace
  location: "Islamabad, Pakistan", // TODO: replace
  email: "Daryakhan979@gmail.com", // TODO: replace
  phone: "+92 301 0200089", // TODO: replace (or delete this line to hide it)
  photo: "/images/profile.jpg", // TODO: replace the file in public/images/
  cvPdf: "/cv.pdf", // TODO: replace the file in public/
  siteUrl: "https://github.com/daryakhan979-cyber/portfolio", // TODO: replace with your live URL (no trailing slash)
  formspreeId: "", // TODO: optional — paste your Formspree form ID; empty = mailto: fallback
  bio: [
    // TODO: replace
    "I am a Registered Civil Engineer (PEC) currently working as a Planning Engineer, contributing to sustainable construction through energy-efficient building solutions. I collaborate with builders and contractors across the United States, recommending cost-effective insulation materials and building envelope strategies to minimize heat loss in winters and heat gain in summers.",
    "This helps reduce energy consumption and reliance on fossil-fuel-based heating and cooling systems. I also help builders achieve higher LEED certification credits at lower costs through smarter material selection and documentation strategies.",
  ],
};

// ---------------------------------------------------------------------------
// Research statement & target programmes
// ---------------------------------------------------------------------------
export const researchStatement: ResearchStatement = {
  degree: "BS Civil-Engineering", // TODO: replace
  field: "Civil Engineering", // TODO: replace
  interests: [
    // TODO: replace — the first three cycle in the hero animation
    "Water Resources Management",
    "Environmental Engineering",
    "Sustainability",
    "Sustainable Transport System",
  ],
  statement: [
    // TODO: replace
    "Climate change, water resources management, and environmental protection have become pressing global challenges. I am keen to pursue higher studies in these fields to deepen my knowledge, develop sustainable solutions, and contribute to mitigating their adverse impacts",
    "My MS thesis showed that client heterogeneity is a larger source of error than privacy noise in federated chest X-ray classification. A PhD would let me pursue this question rigorously, collaborate with clinicians, and return with the expertise to build research capacity in my home country.",
  ],
};

export const targetProgrammes: TargetProgramme[] = [
  // TODO: replace
  { name: "Fulbright Foreign Student Program", degree: "PhD", destination: "United States", status: "Applying — 2027 intake" },
  { name: "DAAD Research Grants — Doctoral Programmes", degree: "PhD", destination: "Germany", status: "Applying — 2027 intake" },
  { name: "Fully funded PhD positions in Trustworthy ML", degree: "PhD", destination: "UK · Europe · Canada" },
];

// ---------------------------------------------------------------------------
// Education (most recent first)
// ---------------------------------------------------------------------------
export const education: Education[] = [
  {
    // TODO: replace
    degree: "Bs Civil-Engineering",
    institution: "University of Engineering and Technology",
    location: "Peshawar, Pakistan",
    start: "2021-09",
    end: "2025-08",
    cgpa: 3.16,
    cgpaScale: 4,
    thesisTitle: "Structures Health Assessment of Pavement",
    supervisor: "Dr. Zain, Associate Professor",
    highlights: ["Graduated with distinction (top 5% of cohort)", "Thesis rated 'Excellent' by external examiner"],
  },
  {
    // TODO: replace
    degree: "BS Civil Engineering",
    institution: "University of Engineering and Technology",
    location: "Peshawar, Pakistan",
    start: "2021-09",
    end: "2025-08",
    cgpa: 3.16,
    cgpaScale: 4,
    thesisTitle: "Structures Health Assessment of Pavement",
    supervisor: "Dr. Zain, Assistant Professor",
  },
];

// ---------------------------------------------------------------------------
// Job experience (most recent first; omit `end` for your current role)
// ---------------------------------------------------------------------------
export const experience: Experience[] = [
  {
    // TODO: replace
    role: " Engineer (Machine Learning)",
    organisation: "Example Technologies Pvt. Ltd.",
    location: "Lahore, Pakistan",
    start: "2023-08",
    employmentType: "Full-time",
    summary: "Lead engineer for the document-intelligence platform serving enterprise banking clients.",
    achievements: [
      "Designed an OCR + layout-analysis pipeline that processes 40,000+ documents per day with 96% field-level accuracy.",
      "Cut model inference cost by 38% by distilling a transformer extractor and serving it with ONNX Runtime.",
      "Introduced data-drift monitoring that caught two production regressions before client impact.",
      "Mentor two junior engineers and run the team's fortnightly paper-reading group.",
    ],
    tags: ["Python", "PyTorch", "ONNX", "FastAPI", "Docker", "AWS"],
  },
  {
    // TODO: replace
    role: "Graduate Research Assistant",
    organisation: "Intelligent Systems Lab, University of Engineering and Technology",
    location: "Lahore, Pakistan",
    start: "2021-10",
    end: "2023-07",
    employmentType: "Part-time",
    summary: "Research on federated learning for medical imaging under a funded university research grant.",
    achievements: [
      "Built a federated-learning simulator over 5 hospital datasets (≈ 110,000 chest X-rays).",
      "Co-authored 2 peer-reviewed papers and 1 preprint from the project.",
      "Prepared lab sessions and graded assignments for 120+ undergraduate students.",
    ],
    tags: ["Federated Learning", "PyTorch", "Flower", "Differential Privacy"],
  },
  {
    // TODO: replace
    role: "Associate Software Engineer",
    organisation: "Sample Software House",
    location: "Lahore, Pakistan",
    start: "2020-08",
    end: "2021-09",
    employmentType: "Full-time",
    achievements: [
      "Developed REST APIs and dashboards for a logistics product used by 3 national courier companies.",
      "Reduced average API response time from 820 ms to 210 ms through query optimisation and caching.",
      "Wrote the team's first automated test suite, raising coverage from 12% to 71%.",
    ],
    tags: ["TypeScript", "Node.js", "PostgreSQL", "React", "Redis"],
  },
];

// ---------------------------------------------------------------------------
// Publications — citations, BibTeX and APA are generated automatically.
// ---------------------------------------------------------------------------
export const publications: Publication[] = [
  {
    // TODO: replace — placeholder entry, DOI is intentionally fake
    id: "ahmed2024federated",
    authors: ["Asfandyar Ahmed", "Ayesha Siddiqui", "Supervisor Name"],
    title: "Heterogeneity-Aware Federated Learning for Chest X-Ray Classification Across Non-IID Hospitals",
    venue: "Journal Name (e.g. IEEE Access)",
    year: 2024,
    type: "journal",
    volume: "12",
    pages: "45210-45224",
    publisher: "Publisher Name",
    doi: "10.0000/placeholder.2024.001",
    indexing: ["Scopus", "WoS"],
    hecCategory: "W",
    impactFactor: 3.4,
  },
  {
    // TODO: replace — placeholder entry
    id: "ahmed2023privacy",
    authors: ["Asfandyar Ahmed", "Bilal Hussain", "Supervisor Name"],
    title: "Quantifying the Privacy–Utility Trade-off of Differential Privacy in Federated Medical Imaging",
    venue: "Proceedings of the International Conference Name (e.g. IEEE ICIP)",
    year: 2023,
    type: "conference",
    pages: "1123-1127",
    publisher: "Publisher Name",
    doi: "10.0000/placeholder.2023.002",
    indexing: ["Scopus"],
  },
  {
    // TODO: replace — placeholder entry
    id: "siddiqui2025urdu",
    authors: ["Ayesha Siddiqui", "Asfandyar Ahmed"],
    title: "Benchmarking Small Language Models for Urdu Document Understanding",
    venue: "arXiv preprint arXiv:2500.00000",
    year: 2025,
    type: "preprint",
    url: "https://arxiv.org/abs/2500.00000",
  },
  {
    // TODO: replace — placeholder entry
    id: "ahmed2026explainable",
    authors: ["Asfandyar Ahmed", "Supervisor Name"],
    title: "Explainable Client Selection for Federated Learning under Label Skew",
    venue: "Journal Name (submitted)",
    year: 2026,
    type: "under-review",
  },
];

// ---------------------------------------------------------------------------
// Certifications
// ---------------------------------------------------------------------------
export const certifications: Certification[] = [
  // TODO: replace every entry — credential IDs and verify links are placeholders
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2024-03",
    credentialId: "REPLACE-ME-001",
    verifyUrl: "https://www.credly.com/badges/REPLACE-ME",
    category: "Cloud",
  },
  {
    name: "Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    date: "2023-11",
    credentialId: "REPLACE-ME-002",
    verifyUrl: "https://learn.microsoft.com/api/credentials/share/en-us/REPLACE-ME",
    category: "AI/ML",
  },
  {
    name: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "2022-05",
    credentialId: "REPLACE-ME-003",
    verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/REPLACE-ME",
    category: "AI/ML",
  },
  {
    name: "Machine Learning in Production",
    issuer: "DeepLearning.AI",
    date: "2023-02",
    credentialId: "REPLACE-ME-004",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/REPLACE-ME",
    category: "AI/ML",
  },
  {
    name: "Meta Back-End Developer Professional Certificate",
    issuer: "Meta",
    date: "2021-08",
    credentialId: "REPLACE-ME-005",
    verifyUrl: "https://www.coursera.org/account/accomplishments/professional-cert/REPLACE-ME",
    category: "Development",
  },
  {
    name: "Foundations of Teaching for Learning",
    issuer: "Commonwealth Education Trust",
    date: "2022-09",
    credentialId: "REPLACE-ME-006",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/REPLACE-ME",
    category: "Teaching",
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export const projects: Project[] = [
  // TODO: replace
  {
    name: "FedXRay",
    description: "Open-source federated-learning benchmark for chest X-ray classification with configurable non-IID splits.",
    tech: ["PyTorch", "Flower", "Python"],
    repo: "https://github.com/your-github-username/fedxray",
  },
  {
    name: "UrduDocBench",
    description: "Evaluation suite and leaderboard for Urdu document question-answering with small language models.",
    tech: ["Hugging Face", "Python", "Gradio"],
    repo: "https://github.com/your-github-username/urdudocbench",
    live: "https://huggingface.co/spaces/your-username/urdudocbench",
  },
  {
    name: "Explain-CXR",
    description: "Web demo that overlays Grad-CAM and SHAP explanations on chest X-ray predictions for clinician review.",
    tech: ["Next.js", "FastAPI", "Captum"],
    repo: "https://github.com/your-github-username/explain-cxr",
  },
];

// ---------------------------------------------------------------------------
// Teaching & mentoring
// ---------------------------------------------------------------------------
export const teaching: Teaching[] = [
  // TODO: replace
  {
    course: "CS-471 Machine Learning (Lab)",
    role: "Teaching Assistant",
    institution: "University of Engineering and Technology",
    terms: "Fall 2021, Fall 2022",
    details: "Designed 8 hands-on lab notebooks; held weekly office hours for ~60 students per term.",
  },
  {
    course: "CS-201 Data Structures and Algorithms",
    role: "Teaching Assistant",
    institution: "University of Engineering and Technology",
    terms: "Spring 2022",
    details: "Graded assignments and ran exam-preparation sessions.",
  },
  {
    course: "Introduction to Python for Data Science (community workshop)",
    role: "Instructor",
    institution: "Local Developer Community",
    terms: "2023 – Present",
    details: "Volunteer instructor for a free 6-week weekend course; 150+ learners to date.",
  },
];

// ---------------------------------------------------------------------------
// Awards & honours
// ---------------------------------------------------------------------------
export const awards: Award[] = [
  // TODO: replace
  { title: "Merit Scholarship (full tuition)", body: "University of Engineering and Technology", year: 2021, detail: "Awarded for MS studies" },
  { title: "Best Paper Award (placeholder)", body: "Conference Name", year: 2023 },
  { title: "Dean's Honour List", body: "University of the Punjab", year: 2019 },
];

// ---------------------------------------------------------------------------
// Language tests
// ---------------------------------------------------------------------------
export const testScores: TestScore[] = [
  // TODO: replace
  {
    test: "IELTS Academic",
    overall: "7.5",
    outOf: "9",
    date: "2025-10",
    showInQuickView: true,
    breakdown: [
      { label: "Listening", score: "8.0" },
      { label: "Reading", score: "7.5" },
      { label: "Writing", score: "7.0" },
      { label: "Speaking", score: "7.0" },
    ],
  },
  {
    test: "GRE General",
    overall: "318",
    outOf: "340",
    date: "2025-08",
    breakdown: [
      { label: "Quantitative", score: "165" },
      { label: "Verbal", score: "153" },
      { label: "Analytical Writing", score: "4.0" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Languages spoken
// ---------------------------------------------------------------------------
export const languages: Language[] = [
  // TODO: replace
  { name: "English", level: "C1 — Professional working proficiency" },
  { name: "Urdu", level: "Native" },
  { name: "Punjabi", level: "Native" },
  { name: "German", level: "A1 — Beginner (learning)" },
];

// ---------------------------------------------------------------------------
// Leadership, volunteering & community service
// ---------------------------------------------------------------------------
export const leadership: Leadership[] = [
  // TODO: replace
  {
    role: "President",
    organisation: "Computing Society, University of the Punjab",
    period: "2019 – 2020",
    description: "Led a 25-member team; organised a national programming competition with 300+ participants.",
  },
  {
    role: "Volunteer Mentor",
    organisation: "Women in Tech mentoring programme",
    period: "2022 – Present",
    description: "Mentor undergraduate women preparing for software-engineering and research careers.",
  },
];

// ---------------------------------------------------------------------------
// Referees — emails stay hidden until a visitor clicks "Show contact details"
// ---------------------------------------------------------------------------
export const referees: Referee[] = [
  // TODO: replace
  {
    name: "Dr. Supervisor Name",
    title: "Associate Professor, Department of Computer Science",
    institution: "University of Engineering and Technology",
    relationship: "MS thesis supervisor",
    email: "supervisor@example.edu",
  },
  {
    name: "Dr. Advisor Name",
    title: "Assistant Professor, Department of Software Engineering",
    institution: "University of the Punjab",
    relationship: "BS project supervisor",
    email: "advisor@example.edu",
  },
  {
    name: "Manager Name",
    title: "Head of Engineering",
    institution: "Example Technologies Pvt. Ltd.",
    relationship: "Current line manager",
  },
];

// ---------------------------------------------------------------------------
// Skills (grouped — no percentage bars)
// ---------------------------------------------------------------------------
export const skills: Skills = {
  // TODO: replace
  Programming: ["Python", "TypeScript", "C++", "SQL", "Bash"],
  "ML & Research Tools": ["PyTorch", "scikit-learn", "Hugging Face", "Flower", "Weights & Biases", "LaTeX"],
  "Frameworks & Infrastructure": ["FastAPI", "Next.js", "Docker", "AWS", "PostgreSQL", "Git"],
  "Research Methods": ["Experimental design", "Statistical testing", "Literature review", "Technical writing"],
  "Soft Skills": ["Mentoring", "Public speaking", "Cross-functional collaboration", "Project management"],
};

// ---------------------------------------------------------------------------
// Social & academic profile links (delete a line to hide that icon)
// ---------------------------------------------------------------------------
export const socialLinks: SocialLinks = {
  // TODO: replace
  googleScholar: "https://scholar.google.com/citations?user=REPLACE_ME",
  orcid: "https://orcid.org/0000-0000-0000-0000",
  researchGate: "https://www.researchgate.net/profile/Your-Name",
  linkedin: "https://www.linkedin.com/in/your-linkedin-handle",
  github: "https://github.com/your-github-username",
};
