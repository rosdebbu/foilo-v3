export interface BioSegment {
  text: string;
  href?: string;
  strong?: boolean;
}

export interface RecognitionItem {
  id: string;
  badge: string;
  badgeTone: "gold" | "emerald" | "sky" | "violet";
  title: string;
  summary: string;
  year: string;
  links: { label: string; href: string }[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  orgUrl?: string;
  location: string;
  duration: string;
  role: string;
  period: string;
  summary: string;
  details: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  url: string;
  location: string;
  duration: string;
  degree: string;
  period: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  stack: string[];
  badge: string;
  description: string;
  github: string;
  live?: string;
  paper?: string;
  blueprint?: string;
  caseStudy: {
    problem: string;
    architecture: string;
    metrics: string[];
  };
}

export interface StickerConfig {
  id: string;
  caption: string;
  section: "experience" | "projects";
  rotate: number;
}

export const PROFILE = {
  name: "Debjit Das",
  title: "Debjit Das | Full-Stack, AI/ML & Scientific Computing",
  tagline: "B.Tech CSE (DS) @ SRMIST · NASA Space Apps 2026 Global Nominee · OpenFOAM & AI",
  location: "Chennai, India",
  status: "Open to Internships",
  githubUsername: "rosdebbu",
  portraitDay: "/images/portrait-day.jpg",
  portraitNight: "/images/portrait-night.jpg",
  email: "itsdebjit1986@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=itsdebjit1986@gmail.com&su=Hello%20Debjit",
  resumeUrl: "/Debjit_Das_Resume.pdf",
  socials: {
    twitter: "https://x.com/debjittt_das",
    github: "https://github.com/rosdebbu",
    linkedin: "https://www.linkedin.com/in/debjit-das-6b0452327/",
    zenodo: "https://zenodo.org/records/24333948",
    email: "mailto:itsdebjit1986@gmail.com",
  },
  bioBullets: [
    [
      { text: "Undergraduate Research Fellow & B.Tech CSE (Data Science) student at " },
      { text: "SRMIST, Kattankulathur", href: "https://www.srmist.edu.in/", strong: true },
      { text: " (CGPA 8.5/10), bridging AI/ML, computational physics, and full-stack engineering." },
    ],
    [
      { text: "Official " },
      { text: "Global Nominee & 3rd Place Winner (Chennai)", href: "https://geo-harmonix-delta.vercel.app", strong: true },
      { text: " at NASA Space Apps Challenge 2026 — built GeoHarmonix across 26 years of MODIS & VIIRS fire data." },
    ],
    [
      { text: "Architected " },
      { text: "OpenZess Studio", href: "https://github.com/rosdebbu/openn_fOam", strong: true },
      { text: " — a browser CFD platform combining a WebAssembly FVM kernel, Rust Rayon SIMD sidecar, <50 ms PINN surrogate, and 11× faster SciPy Poisson solver." },
    ],
    [
      { text: "Published ML dataset robustness research on " },
      { text: "Zenodo", href: "https://zenodo.org/records/24333948", strong: true },
      { text: " (DOI: 10.5281/zenodo.24333948) and co-authoring faculty Graph Neural Network (GNN) benchmarks with PyTorch Geometric." },
    ],
    [
      { text: "Building a " },
      { text: "1B-parameter RL-trained physics LLM", strong: true },
      { text: " for zero-cost in-browser simulation workflows alongside " },
      { text: "OpenZess", href: "https://openzess-docs.vercel.app/", strong: true },
      { text: " (251 commits, 86/86 passing CI tests)." },
    ],
  ] as BioSegment[][],
};

export const RECOGNITIONS: RecognitionItem[] = [
  {
    id: "nasa-space-apps",
    badge: "Global Nominee · 3rd Chennai",
    badgeTone: "gold",
    title: "NASA Space Apps Challenge 2026",
    summary:
      "Team HigHonCoDe — harmonized 26 years of NASA MODIS & VIIRS active-fire telemetry, eliminating 8×–14× raw fire-count spikes across Suomi NPP, NOAA-20, and NOAA-21.",
    year: "Nov 2026",
    links: [
      { label: "Live", href: "https://geo-harmonix-delta.vercel.app" },
      { label: "GitHub", href: "https://github.com/rosdebbu/GeoHarmonix" },
    ],
  },
  {
    id: "zenodo-paper",
    badge: "Published Paper",
    badgeTone: "emerald",
    title: "Benchmark Accuracy Is Not Field Reliability",
    summary:
      "Audited crop and fertilizer recommendation ML datasets for sensor-noise robustness and field generalization on Zenodo (DOI: 10.5281/zenodo.24333948).",
    year: "Nov 2026",
    links: [
      { label: "Zenodo DOI", href: "https://zenodo.org/records/24333948" },
      { label: "Live", href: "https://crop-fertilizer-ml.vercel.app/" },
    ],
  },
  {
    id: "srmist-gnn",
    badge: "Faculty Research",
    badgeTone: "violet",
    title: "GNN & 1B RL Physics LLM Research",
    summary:
      "Co-authoring faculty research using PyTorch Geometric & spectral graph theory, plus training a 1B-parameter RL LLM for zero-cost browser CFD assistance.",
    year: "2026",
    links: [{ label: "GitHub", href: "https://github.com/rosdebbu" }],
  },
  {
    id: "openzess-oss",
    badge: "251 Commits · 86/86 CI",
    badgeTone: "sky",
    title: "OpenZess & OpenClaw Platform",
    summary:
      "Dual-interface TUI + React 19 autonomous agent workspace, Rust Axum sidecar, ChromaDB vector memory, and OpenClaw robotic grip control toolkit.",
    year: "2026",
    links: [
      { label: "Docs", href: "https://openzess-docs.vercel.app/" },
      { label: "GitHub", href: "https://github.com/rosdebbu/openzess" },
    ],
  },
  {
    id: "cfd-webgl",
    badge: "<50ms PINN · 11× SciPy",
    badgeTone: "sky",
    title: "Browser-Native WASM/Rust CFD",
    summary:
      "Architected OpenZess Studio combining fvm_solver.wasm, Rust Rayon SIMD sidecar, <50 ms PINN AI surrogate, and Three.js/VTK.js visualization.",
    year: "2026",
    links: [
      { label: "OpenZess Studio", href: "https://github.com/rosdebbu/openn_fOam" },
      { label: "FoamTwin", href: "https://github.com/rosdebbu/foamtwin--cfd" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "srmist-fellow",
    organization: "SRM Institute of Science and Technology (SRMIST)",
    orgUrl: "https://www.srmist.edu.in/",
    location: "Chennai, Tamil Nadu, India",
    duration: "Research Fellow",
    role: "Undergraduate Research Fellow",
    period: "Feb 2026 – Present",
    summary:
      "Architected OpenZess Studio (browser-based OpenFOAM-inspired CFD platform), developing a 1B-parameter RL physics LLM, and co-authoring faculty Graph Neural Network research.",
    details: [
      "Architected OpenZess Studio combining a WebAssembly FVM kernel (fvm_solver.wasm), Rust Rayon SIMD sidecar, <50 ms PINN AI surrogate, and 11× faster SciPy sparse Poisson solver with Three.js/VTK.js visualization.",
      "Developing a domain-specific 1B-parameter RL-trained open-source LLM to enable zero-cost AI-assisted physics simulation workflows directly in the browser.",
      "Co-authoring Graph Neural Network (GNN) research with university faculty using PyTorch Geometric and spectral graph theory, and auditing ML dataset robustness under sensor noise.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "srmist",
    institution: "SRM Institute of Science and Technology (SRMIST)",
    url: "https://www.srmist.edu.in/",
    location: "Chennai, Tamil Nadu",
    duration: "CGPA 8.5 / 10",
    degree: "Bachelor of Technology — Computer Science & Engineering (Data Science)",
    period: "Aug 2024 – Jul 2028",
    highlights: [
      "Focused on Full-Stack Systems, AI/ML (GNNs, PINNs, RL LLMs), and Scientific Computing (OpenFOAM, WebAssembly, WebGL).",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle",
    date: "May 2026",
  },
  {
    title: "CS207: Fundamentals of Machine Learning",
    issuer: "Saylor Academy",
    date: "May 2026",
  },
  {
    title: "Data Science & Analytics",
    issuer: "HP LIFE",
    date: "May 2026",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C", "C++", "Rust", "Java", "SQL", "Bash"],
  },
  {
    category: "AI/ML & Scientific",
    items: ["PyTorch", "PyTorch Geometric (GNNs)", "Scikit-learn", "SciPy", "OpenFOAM", "WebAssembly", "PINNs"],
  },
  {
    category: "Web & Backend",
    items: ["React 19", "Next.js", "Tailwind CSS", "Three.js / WebGL", "FastAPI", "Node.js", "Axum (Rust)", "WebSockets"],
  },
  {
    category: "Data, Cloud & Tools",
    items: ["PostgreSQL", "MySQL", "ChromaDB", "Prisma", "Docker", "Linux (Ubuntu/Arch)", "Oracle Cloud (OCI)", "Vercel"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "openzess-studio",
    title: "OpenZess Studio",
    period: "Feb 2026 – Present",
    stack: ["WebAssembly", "Rust SIMD", "PINNs", "SciPy", "Three.js / VTK.js"],
    badge: "<50 ms PINN · 11× Faster Poisson Solver",
    description:
      "Browser-based OpenFOAM-inspired CFD platform combining a WebAssembly FVM kernel (fvm_solver.wasm), Rust Rayon SIMD sidecar, and AI physics surrogate.",
    github: "https://github.com/rosdebbu/openn_fOam",
    blueprint: "/blueprints/openzess-studio.svg",
    caseStudy: {
      problem:
        "Traditional OpenFOAM CFD workflows require heavy desktop installs, manual CLI meshing, and slow CPU-bound iteration loops inaccessible inside a browser.",
      architecture:
        "Compiled a Finite Volume Method kernel to WebAssembly (fvm_solver.wasm), paired with a Rust Rayon SIMD native sidecar, an <50 ms Physics-Informed Neural Network (PINN) surrogate, and a sparse SciPy Poisson backend streaming fields to Three.js/VTK.js.",
      metrics: [
        "<50 ms real-time PINN surrogate inference for live boundary/angle-of-attack sweeps",
        "11× faster sparse Poisson pressure solve via vectorized SciPy operators",
        "Zero-install browser viewport with VTK/ParaView export compatibility",
      ],
    },
  },
  {
    id: "geoharmonix",
    title: "GeoHarmonix",
    period: "Nov 2026",
    stack: ["Python", "TypeScript", "3D WebGL", "NASA FIRMS", "MODIS / VIIRS"],
    badge: "Global Nominee · 3rd Chennai (NASA Space Apps)",
    description:
      "26-year cross-sensor (MODIS + VIIRS) harmonized active-fire archive and interactive 3D Burning Activity Calendar eliminating 8×–14× raw count spikes.",
    github: "https://github.com/rosdebbu/GeoHarmonix",
    live: "https://geo-harmonix-delta.vercel.app",
    caseStudy: {
      problem:
        "Combining NASA MODIS and newer VIIRS (Suomi NPP, NOAA-20, NOAA-21) active-fire archives produces artificial 8×–14× raw fire-count spikes due to pixel resolution and orbital swath differences.",
      architecture:
        "Built a physics-based orbital mechanics and elliptical footprint calibration pipeline in Python to harmonize 26 years of cross-sensor detections, served into an interactive 3D WebGL globe and Burning Activity Calendar.",
      metrics: [
        "Official Global Nominee & 3rd Place Winner (Chennai) — NASA Space Apps 2026",
        "Eliminated artificial 8×–14× cross-sensor raw fire-count spikes across 3 VIIRS satellites",
        "Harmonized 26 continuous years of MODIS + VIIRS NASA FIRMS satellite records",
      ],
    },
  },
  {
    id: "openzess",
    title: "OpenZess",
    period: "Apr 2026 – Present",
    stack: ["Python", "Rust (Axum)", "React 19", "FastAPI", "PostgreSQL", "ChromaDB"],
    badge: "251 Commits · 86/86 Passing CI Tests",
    description:
      "Dual-interface (terminal TUI + React 19 web) autonomous AI workspace & OpenClaw robotic grip control toolkit with Rust Axum sidecar and multi-agent debates.",
    github: "https://github.com/rosdebbu/openzess",
    live: "https://openzess-docs.vercel.app/",
    blueprint: "/blueprints/openzess.svg",
    caseStudy: {
      problem:
        "Agent tooling is split between opaque terminal scripts and locked-down SaaS UIs, with poor observability into live tool runs, memory state, and hardware control.",
      architecture:
        "Engineered a dual-interface TUI + React 19 workspace powered by FastAPI, a low-latency Rust Axum sidecar, provider-agnostic LLM routing, ChromaDB vector memory, WebSocket live matrix viewer, and the OpenClaw robotic grip control toolkit.",
      metrics: [
        "251 commits with 86/86 automated CI tests passing",
        "Provider-agnostic LLM routing with multi-agent debate workflows",
        "Real-time WebSocket telemetry matrix & OpenClaw hardware control bridge",
      ],
    },
  },
  {
    id: "agrotech-ml",
    title: "AgroTech ML",
    period: "Aug – Nov 2026",
    stack: ["Python", "Scikit-learn", "FastAPI", "ML Robustness"],
    badge: "99.55% Acc · Published Zenodo Paper",
    description:
      "Dual ML pipelines for 22-class crop recommendation (99.55% accuracy) and 7-class fertilizer prediction (100k rows) with a published Zenodo noise-robustness audit.",
    github: "https://github.com/rosdebbu/crop-fertilizer-ml",
    live: "https://crop-fertilizer-ml.vercel.app/",
    paper: "https://zenodo.org/records/24333948",
    caseStudy: {
      problem:
        "Published agricultural ML models often report ~99% clean benchmark accuracy while silently collapsing under real-world low-cost field sensor drift and noise.",
      architecture:
        "Trained dual Scikit-learn classification pipelines (22-class crop + 100k-row 7-class fertilizer) served via FastAPI, then stress-tested both against calibrated sensor-noise perturbations in a peer-accessible Zenodo audit.",
      metrics: [
        "99.55% accuracy on 22-class crop recommendation benchmark",
        "100,000-row 7-class fertilizer prediction pipeline served over FastAPI",
        "Published on Zenodo (DOI: 10.5281/zenodo.24333948): 'Benchmark Accuracy Is Not Field Reliability'",
      ],
    },
  },
  {
    id: "shoresense",
    title: "ShoreSense",
    period: "Oct – Nov 2026",
    stack: ["ESP32", "Python", "Fuzzy Logic", "Scikit-learn", "Streamlit"],
    badge: "73.3% Acc (0.75 F1) vs 40% Baseline",
    description:
      "Low-cost ESP32 multi-sensor oceanographic IoT probe (temp, salinity, turbidity, mud resistivity) deployed across a 100 m Elliot's Beach transect.",
    github: "https://github.com/rosdebbu/shoresense",
    live: "https://shoresense-data.vercel.app",
    blueprint: "/blueprints/shoresense.svg",
    caseStudy: {
      problem:
        "Coastal zone classification typically relies on expensive oceanographic sondes or noisy single-sensor readings that fail to separate transitional beach zones.",
      architecture:
        "Built a custom low-cost ESP32 multi-sensor probe measuring temperature, salinity, turbidity, and mud resistivity across a real 100 m Elliot's Beach transect, fused through a Fuzzy Logic + Scikit-learn classifier and live Streamlit dashboard.",
      metrics: [
        "73.3% classification accuracy (0.75 macro-F1) vs. 40% baseline",
        "Field-collected data across a 100 m coastal transect at Elliot's Beach, Chennai",
        "4 synchronized physical telemetry channels on low-cost ESP32 hardware",
      ],
    },
  },
  {
    id: "foamtwin",
    title: "FoamTwin CFD",
    period: "Jun – Nov 2026",
    stack: ["Three.js", "WebGL", "React 19", "Vue 3", "Python", "OpenFOAM"],
    badge: "Real-Time 2D/3D Fluid & Heat Twin",
    description:
      "Interactive digital-twin CFD visualizer streaming live Navier–Stokes velocity, pressure, and thermal fields over WebSockets with VTK/ParaView export.",
    github: "https://github.com/rosdebbu/foamtwin--cfd",
    caseStudy: {
      problem:
        "Inspecting multi-field CFD outputs (velocity magnitude, vorticity wakes, thermal plumes) normally requires exporting gigabytes to desktop ParaView after a run finishes.",
      architecture:
        "Connected an asynchronous Python Navier–Stokes solver over binary WebSockets to a hardware-accelerated Three.js/WebGL viewport supporting live field switching, boundary body inspection, and VTK export.",
      metrics: [
        "60fps interactive WebGL scalar/vector field rendering in the browser",
        "Live WebSocket solver streaming with VTK/ParaView export pipeline",
        "Multi-field support: velocity streamlines, vorticity wake, pressure iso-lines & thermal plumes",
      ],
    },
  },
];

export const STICKERS: StickerConfig[] = [
  { id: "cfd", caption: "navier–stokes @ 60fps", section: "experience", rotate: -7 },
  { id: "lens", caption: "night frames through my lens", section: "experience", rotate: 6 },
  { id: "nasa", caption: "nasa space apps global nominee!", section: "projects", rotate: -6 },
  { id: "rust", caption: "rust + wasm + fast backends", section: "projects", rotate: 7 },
  { id: "gnn", caption: "graphs > flat tables", section: "projects", rotate: 5 },
  { id: "chennai", caption: "built from chennai, IN", section: "projects", rotate: -5 },
];
