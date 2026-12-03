/**
 * Everything you'd change lives here: who he is, the words, and the crowd of coloured cursors that builds the
 * hero when the page opens. Colours are in globals.css (--c1 … --c6).
 */
export const SITE = {
  logo: "gour4v97",
  title: "Gaurav Manjhi — Applied ML and local-first software",
  description: "Portfolio of Gaurav Manjhi (gour4v97) — Data Science undergraduate in Gwalior building applied ML prototypes, local voice tools, and Windows desktop software.",
  nav: ["Work", "About", "Services", "Contact"],
  talk: "Say hello",
  /** his name: the first name is set huge behind him, the full name in the hello line */
  first: "Gaurav",
  name: "Gaurav Manjhi",
  hello: "Hi, I'm Gaurav",
  /** the line under the hello; [brackets] put a word in a colour block, {braces} give it a highlighter mark */
  line: ["I build [ML]", "& local {software.}"],
  intro: "Data Science undergraduate in Gwalior building calibrated ML prototypes, on-device voice agents, and zero-telemetry Windows apps.",
  primary: { label: "Explore projects", href: "#work" },
  secondary: { label: "GitHub", href: "https://github.com/gour4v97" },
  /** the comments pinned round him, like notes in a shared file (each in a cursor colour) */
  notes: ["Applied ML", "Voice AI", "Windows Apps"],
  available: "Gwalior, India · @gour4v97",
  /** the numbers, each counted up by a cursor */
  stats: [
    { value: 485, suffix: "+", label: "commits" },
    { value: 8, suffix: "", label: "public repos" },
    { value: 26, suffix: "", label: "active days" },
  ],
  /**
   * Portrait: a cut-out on a transparent background (PNG or WebP), about 1024 × 1536, waist up.
   * Leave it empty to show the drawn stand-in.
   */
  portrait: "",
  version: "© 2026 Gaurav Manjhi",
  /** the people in the avatar stack (initials) */
  team: ["GM", "PY", "ML", "TS", "AI"],
  /** how many cursors build the hero, and how many layers the status counts */
  agents: 20,
  layers: 248,
};

/** the tech & domains in the moving strip under the hero */
export const CLIENTS = ["Python", "PySide6", "FastAPI", "SHAP", "Whisper", "TypeScript", "Svelte", "Next.js", "Docker", "PowerShell"];

/**
 * The work grid. `img` is a cover (leave it empty for a colour stand-in), `tone`
 * is the colour behind it (1–6, the --c colours), `kind` the filter it sits under.
 */
export const WORK = [
  { id: "remi", name: "Remi Suite", kind: "Voice AI", what: "Two Windows voice apps in pure Python: push-to-talk dictation & voice-controlled browser with local Whisper", year: 2026, tone: 2, img: "" },
  { id: "3d-cardio", name: "3D Cardio Risk", kind: "Applied ML", what: "3D coronary viewer with FastAPI + SHAP explanations estimating stenosis likelihood from 54 clinical features", year: 2026, tone: 4, img: "" },
  { id: "windowbar", name: "Windows Bar", kind: "Desktop", what: "A smart dock for Windows 10/11 in PySide6: 28 live widgets, calendar, media, screen time, zero telemetry", year: 2026, tone: 5, img: "" },
  { id: "glasstab", name: "GlassTab", kind: "Browser", what: "Comet-style glassmorphism New Tab for Brave/Chrome with AI-first search and frosted glass cards", year: 2026, tone: 6, img: "" },
  { id: "dropfix", name: "DropFix", kind: "Voice AI", what: "Hackathon prototype: voice-first civic water-leak reporting in English, Tamil & Hindi", year: 2026, tone: 1, img: "" },
  { id: "remii", name: "Remii", kind: "Desktop", what: "Python & Svelte local-first desktop companion", year: 2026, tone: 3, img: "" },
];
export const FILTERS = ["All", "Applied ML", "Voice AI", "Desktop", "Browser"];

/** about him: the lead, a few facts and the tools he lives in */
export const ABOUT = {
  photo: "",
  lead: "I'm Gaurav Manjhi, a Data Science undergraduate in Gwalior interested in applied machine learning, statistics, and building reliable local-first software.",
  facts: [["Based in", "Gwalior, India"], ["Focus", "Applied ML & Local AI"], ["Speaks", "English · Hindi · Hinglish"], ["GitHub", "@gour4v97"]],
  tools: ["Python", "PySide6", "FastAPI", "TypeScript", "Svelte", "SHAP"],
};

/** what he builds: one colour tile each */
export const SERVICES = [
  { title: "Applied ML", text: "Calibrated models, clinical risk prototypes and SHAP explainability.", items: ["Python", "FastAPI", "SHAP"], tone: 2 },
  { title: "Voice AI", text: "On-device Whisper transcription and multilingual voice-first interfaces.", items: ["Whisper", "CDP", "Local AI"], tone: 1 },
  { title: "Windows Apps", text: "Zero-telemetry desktop software and live system widgets.", items: ["PySide6", "Inno Setup", "PowerShell"], tone: 4 },
  { title: "Web & Browser", text: "Fast interfaces, browser extensions and interactive data tools.", items: ["TypeScript", "Svelte", "Next.js"], tone: 3 },
];

/** how a build goes, one card per step on the sideways track */
export const STEPS = [
  { title: "Frame", text: "Start from a concrete problem and real constraints — latency, privacy, and local hardware.", out: "Problem · Scope · Stack", tone: 5 },
  { title: "Prototype", text: "Build a working end-to-end slice fast with Python, FastAPI, or PySide6.", out: "Model · API · UI", tone: 6 },
  { title: "Calibrate", text: "Measure outputs, inspect SHAP feature attributions, and strip away bloat.", out: "Metrics · Benchmarks", tone: 2 },
  { title: "Ship", text: "Package cleanly with zero-telemetry defaults and clear documentation.", out: "Repo · Installer · Docs", tone: 1 },
];

/**
 * The people/stack tags on the cursors: their first names go on the cursors' tags, in this order.
 */
export const TEAM = [
  { name: "Gaurav Manjhi" }, { name: "Python" }, { name: "PySide6" }, { name: "FastAPI" },
  { name: "Whisper" }, { name: "SHAP" }, { name: "Svelte" }, { name: "TypeScript" },
];

export const QUOTES = [
  { text: "Zero-telemetry local-first software that runs directly on your machine without accounts or cloud lock-in.", who: "Gaurav Manjhi", role: "Data Science · Gwalior", tone: 2 },
  { text: "From 3D coronary risk exploration with SHAP explanations to 28 live Windows dock widgets in PySide6.", who: "gour4v97", role: "8 Public Repositories · 485+ Commits", tone: 4 },
];

export const CONTACT = {
  big: ["Let's build", "something [real]."],
  line: "Open to applied ML projects, local-first software, and collaborations. I reply within a day.",
  email: "gouravmanjhi97@gmail.com",
  zone: "Asia/Kolkata",
  city: "Gwalior, IST",
  socials: [["GitHub", "https://github.com/gour4v97"], ["Email", "mailto:gouravmanjhi97@gmail.com"]],
};
