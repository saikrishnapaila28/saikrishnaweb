export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  period: string;
  status: string;
  summary: string;
  problem: string;
  built: string[];
  decisions: string[];
  stack: string[];
  specs: ProjectSpec[];
  repoUrl?: string;
  repoLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  contributions: string[];
  links?: { label: string; href: string }[];
  stack: string[];
}

export interface SkillCategory {
  title: string;
  note: string;
  items: string[];
}

export const SITE_CONFIG = {
  name: "Sai Krishna Paila",
  shortName: "SK",
  role: "Software Engineer | Full-Stack Development & AI Automation",
  heroIntro:
    "I build web experiences, intelligent workflows and creative production systems at the intersection of software engineering and technology.",
  location: "New Delhi, India",
  email: "saikrishnapaila28@gmail.com",
  github: "https://github.com/saikrishnapaila28",
  linkedin: "https://linkedin.com/in/saikrishnapaila",
  resumePath: "/Sai_Krishna_Paila_Resume.pdf",
  resumeFileName: "Sai_Krishna_Paila_Resume.pdf",
  siteUrl: "https://saikrishnaweb.vercel.app",
  title: "Sai Krishna Paila — Software Engineer & Creative Technologist",
  description:
    "Software engineer and Computer Science student building full-stack web applications, AI automation systems, creative production tools and applied machine-learning projects.",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "beyond-glyphs",
    number: "01",
    title: "Beyond Glyphs",
    subtitle: "AI-Assisted Animation Production Engine",
    period: "2026 – Present",
    status: "Published episodic animated series",
    summary:
      "A reusable local 3D animation production pipeline built with Remotion, Three.js, React and TypeScript to direct, mix and render episodic vertical animation on a single 6 GB laptop GPU.",
    problem:
      "Producing recurring animated episodes usually demands heavy studio render farms and manual rework for every scene, camera cut, subtitle track and audio stem.",
    built: [
      "Deterministic 3D scene engine in Remotion, Three.js, React and TypeScript producing vertical 1080 × 1920 episodes at 30 FPS.",
      "Agent-assisted workflows for scene direction, character continuity, dialogue lip-sync, subtitle timing and contact-sheet storyboard review.",
      "Offline multi-bus audio mixing pipeline and GPU-accelerated FFmpeg / NVENC encoding tuned for 6 GB VRAM.",
      "Reusable cast rigs, environment assets and subject-aware camera setups shared across episodes.",
    ],
    decisions: [
      "Separated camera-independent world evaluation from shot framing so mid-scene cuts never reset character rigs or props.",
      "Added a low-cost storyboard contact-sheet gate before full GPU video encoding to catch framing and timing defects early.",
      "Pinned NVENC hardware encoding with bounded render concurrency to keep memory predictable on a 6 GB laptop GPU.",
    ],
    stack: [
      "Remotion",
      "Three.js",
      "React",
      "TypeScript",
      "FFmpeg",
      "NVENC",
      "AI coding agents",
    ],
    specs: [
      { label: "Output format", value: "1080 × 1920 at 30 FPS" },
      { label: "Hardware target", value: "6 GB VRAM laptop GPU" },
      { label: "Video encoding", value: "FFmpeg with h264_nvenc" },
      { label: "Audio pipeline", value: "Offline 48 kHz stem mix" },
    ],
  },
  {
    id: "campxtask",
    number: "02",
    title: "CampxTask",
    subtitle: "Containerized Task Management API",
    period: "2026",
    status: "Local Kubernetes deployment, 9 passing tests",
    summary:
      "A Flask REST API for task and class management, packaged with Docker and Gunicorn, validated by automated pytest checks and deployed to a local Kubernetes cluster.",
    problem:
      "Student task and class workflows often stop at local scripts without production packaging, health probing or repeatable test coverage.",
    built: [
      "Flask REST API for managing tasks and classes, served behind Gunicorn inside a python:3.12-slim Docker image.",
      "Kubernetes Deployment running two ready application replicas with /health liveness and readiness probes.",
      "Service exposure through a Kubernetes NodePort on port 30080 and a nine-test automated pytest verification suite.",
    ],
    decisions: [
      "Ran Gunicorn with two worker processes per container and explicit CPU and memory bounds for predictable replica behavior.",
      "Kept automated pytest validation tightly coupled to API routes so container builds verify behavior before cluster rollout.",
    ],
    stack: ["Python", "Flask", "Docker", "Gunicorn", "Kubernetes", "pytest"],
    specs: [
      { label: "Replicas", value: "2 ready Kubernetes pods" },
      { label: "Test suite", value: "9 passing pytest tests" },
      { label: "Exposure", value: "Kubernetes NodePort (30080)" },
      { label: "Environment", value: "Local cluster deployment" },
    ],
    repoUrl: "https://github.com/saikrishnapaila28/CampxTask",
    repoLabel: "View source on GitHub",
  },
  {
    id: "uncertacat",
    number: "03",
    title: "UncertaCat",
    subtitle: "Cataract Screening & Uncertainty Quantification",
    period: "2026",
    status: "Academic applied ML research prototype",
    summary:
      "An academic machine-learning research project investigating cataract screening models paired with uncertainty estimation to surface low-confidence predictions.",
    problem:
      "Standard classification models output a label even when visual evidence is ambiguous, which makes raw predictions unreliable for decision-support research.",
    built: [
      "Trained a cataract screening model and built a prototype interface to inspect individual screening outputs.",
      "Explored uncertainty estimation methods to flag low-confidence predictions rather than presenting every output as equally certain.",
    ],
    decisions: [
      "Scoped the interface strictly as an academic decision-support prototype so uncertain cases trigger review cues instead of hard clinical claims.",
      "Evaluated prediction confidence alongside class output to study safer human-in-the-loop screening workflows.",
    ],
    stack: ["Python", "Machine Learning", "Uncertainty Quantification"],
    specs: [
      { label: "Project scope", value: "Academic ML research" },
      { label: "Core focus", value: "Flagging low-confidence outputs" },
      { label: "Interface", value: "Deployed research prototype" },
      { label: "Clinical status", value: "Research prototype, non-clinical" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Gridixa",
    role: "Software Engineer",
    period: "Jan 2026 – Nov 2026",
    summary:
      "Delivered Next.js SEO and performance upgrades, maintained production web workflows, and collaborated on the AI Olympiad platform.",
    contributions: [
      "Implemented SEO and performance improvements for the Gridixa company website using Next.js and maintained production web workflows.",
      "Collaborated on the AI Olympiad platform using Next.js, Tailwind CSS and Supabase, including page integration and course-day logic.",
      "Supported AWS content deployment for production web assets and platform updates.",
    ],
    links: [
      { label: "gridixa.in", href: "https://www.gridixa.in" },
      { label: "ai.gridixa.in", href: "https://ai.gridixa.in" },
    ],
    stack: ["Next.js", "Tailwind CSS", "Supabase", "AWS", "SEO"],
  },
  {
    company: "TheYouthTalks",
    role: "Content Analyst Intern",
    period: "Oct 2025 – Jan 2026",
    summary:
      "Combined editorial publishing with hands-on website maintenance and practical MERN-stack web tasks.",
    contributions: [
      "Wrote and edited published articles while maintaining consistency across website pages.",
      "Maintained website content and applied MERN-stack concepts to day-to-day web tasks.",
    ],
    stack: ["MERN Stack", "Web Maintenance", "Editorial"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming languages",
    note: "Systems, scripting and typed web development",
    items: ["C++", "Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Web development and databases",
    note: "Full-stack interfaces, APIs and persistence",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Flask",
      "MongoDB",
      "Supabase",
    ],
  },
  {
    title: "Cloud, DevOps and engineering tools",
    note: "Containerization, deployment and automated testing",
    items: ["AWS", "Docker", "Kubernetes", "Git", "GitHub", "pytest"],
  },
  {
    title: "AI and creative engineering",
    note: "Programmatic video, 3D rigs and agent workflows",
    items: [
      "Remotion",
      "Three.js",
      "FFmpeg",
      "AI coding agents",
      "Agent skill design",
      "Creative automation",
    ],
  },
];

export const EDUCATION = {
  institution: "IILM University, Greater Noida",
  degree: "B.Tech in Computer Science & Engineering (Data Science)",
  period: "2024 – 2028 (Expected)",
} as const;

export const CREATIVE_INTERESTS = [
  "Music composition",
  "Music production (FL Studio)",
  "3D animation",
  "Photography",
  "Creative technology",
] as const;
