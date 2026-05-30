import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion";
import {
  Github, Linkedin, Mail, Phone, MapPin, Instagram, ExternalLink, Download,
  Cpu, Code2, Eye, Brain, Layers, Award, Trophy, Medal, GraduationCap,
  Briefcase, Users, Star, ArrowUpRight, Menu, X, Sun, Moon, ChevronRight,
  Terminal, Database, GitBranch, Zap, Target, BookOpen, Sparkles, Send,
} from "lucide-react";

/* ============================ THEME ============================ */
const ACCENT = "#5eead4"; // teal
const ACCENT2 = "#818cf8"; // indigo

/* ============================ DATA ============================ */
const DATA = {
  name: "Nandigam Sasi Kumar",
  // Drop your photo into  public/profile.jpg  and it appears automatically.
  // Leave as-is to show the "NSK" monogram fallback.
  photo: "/profile.jpg",
  roles: ["AI Engineer", "Full Stack Developer", "Computer Vision Developer", "Machine Learning Engineer", "MERN Developer"],
  tagline: "Electronics & Communication Engineering @ IIIT Sri City",
  summary:
    "Engineering student with hands-on experience in Full-Stack Development, Machine Learning, Computer Vision, and LLM-based applications. I design scalable systems, solve complex problems, and ship AI-powered solutions end-to-end using the MERN stack, Generative AI, and modern software engineering practices.",
  contact: {
    email: "sasikumarnandigam333@gmail.com",
    phone: "+91 6305477075",
    location: "Sri City, Andhra Pradesh, India",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    instagram: "https://instagram.com/",
  },
  stats: [
    { label: "CGPA", value: 9.2, suffix: "/10", decimals: 1 },
    { label: "Projects", value: 12, suffix: "+" },
    { label: "Certifications", value: 8, suffix: "+" },
    { label: "Internships", value: 1, suffix: "" },
    { label: "Achievements", value: 5, suffix: "+" },
  ],
  about: {
    objective:
      "To build intelligent, scalable systems at the intersection of AI and software engineering — contributing to products used by millions while continuously growing as an engineer.",
    story:
      "From securing State Rank 3 in my Intermediate exams to interning at ISRO on agentic AI pipelines, my journey has been driven by curiosity and a relentless need to build. I started with embedded systems and electronics, fell in love with code, and found my calling where machine intelligence meets real-world products.",
    whyAI:
      "AI fascinates me because it turns data into decisions. Working on LLMs, RAG, and computer vision lets me build systems that perceive, reason, and act — pushing the boundary of what software can do.",
    whyDev:
      "Software development is where ideas become real. The MERN stack and modern tooling let me ship full products — from a streaming AI agent backend to a polished, accessible frontend.",
  },
  academics: [
    {
      level: "Primary School", school: "Primary Education", location: "Andhra Pradesh",
      years: "Class 1–5", detail: "Foundation years", percentage: "—",
      awards: ["Consistent academic excellence"],
    },
    {
      level: "Secondary School", school: "Secondary Education", location: "Andhra Pradesh",
      years: "Class 6–10", detail: "10th Standard", percentage: "Distinction",
      awards: ["Top 10 State Rank — SIMO/SISO Olympiad (Class 9)"],
    },
    {
      level: "Intermediate (MPC)", school: "Narayana Junior College", location: "Andhra Pradesh",
      years: "2021–2023", detail: "Score: 987/1000", percentage: "98.7%",
      stateRank: "State Rank 3", collegeRank: "College Rank 1",
      awards: ["State Rank 3 in IPE", "1st in College"],
    },
    {
      level: "Engineering", school: "IIIT Sri City", location: "Andhra Pradesh",
      years: "2023–2027", detail: "B.Tech, Electronics & Communication Engineering",
      cgpa: "9.2 / 10", percentage: "92%",
      coursework: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "Computer Networks", "Machine Learning", "Digital Signal Processing"],
      awards: ["CGPA 9.2/10", "Placement Coordinator"],
    },
  ],
  experience: [
    {
      org: "Indian Space Research Organisation (ISRO)",
      role: "AI/ML Intern — Agentic AI",
      duration: "May 2025 – Jun 2025",
      tech: ["Deep Learning", "LLMs", "Prompt Engineering", "RAG", "Agentic AI"],
      responsibilities: [
        "Worked on AI and Deep Learning models for data-driven analysis and intelligent decision-making applications.",
        "Explored LLMs, prompt engineering, and Retrieval-Augmented Generation (RAG) for advanced AI workflows.",
        "Developed and evaluated agentic AI pipelines involving autonomous task planning, reasoning, and multi-agent interactions.",
      ],
      outcomes: "Built and evaluated multi-agent reasoning pipelines for autonomous decision-making.",
    },
  ],
  projects: [
    {
      name: "DevMind", category: "AI", year: "2026",
      tagline: "AI-Powered Developer Assistant Platform",
      stack: ["MERN", "Google Gemini", "SSE", "JWT", "MongoDB"],
      description: "A multi-agent platform with 4 specialized LLM agents (Planner, Coder, Debugger, Docs) and an orchestrator that routes user intent to the right agent.",
      features: [
        "4 specialized LLM agents + intent-routing orchestrator",
        "Google Gemini API with token-by-token streaming over Server-Sent Events",
        "JWT auth and per-project conversation persistence in MongoDB",
      ],
      challenges: "Streaming token-by-token responses reliably across multiple agents while preserving per-project context.",
      results: "Deployed end-to-end on Vercel + Render + MongoDB Atlas.",
      github: "#", demo: "#",
    },
    {
      name: "SentinelAI", category: "AI", year: "2026",
      tagline: "Agentic Visual Intelligence Platform",
      stack: ["React", "Express", "FastAPI", "Docker", "RAG", "RBAC"],
      description: "A 4-agent reasoning pipeline (Watcher, Investigator, Analyst, Responder) with a RAG layer that grounds every alert in retrieved evidence to prevent hallucinated outputs.",
      features: [
        "4-agent reasoning pipeline with evidence-grounded RAG",
        "3-service microservice architecture (React, Express, Python/FastAPI)",
        "JWT + role-based access control across 6 roles, 13-page operations dashboard",
      ],
      challenges: "Designing a microservice architecture that grounds every alert in retrieved evidence to eliminate hallucinations.",
      results: "Containerized with Docker; deployed on Vercel + Render + MongoDB Atlas.",
      github: "#", demo: "#",
    },
    {
      name: "Intelligent Mobility System", category: "Computer Vision", year: "2026",
      tagline: "Real-time Vehicle Analytics",
      stack: ["YOLOv8", "DeepSORT", "PyTorch", "OpenCV", "Python"],
      description: "A real-time vehicle detection and multi-object tracking system using YOLOv8 + DeepSORT, classifying and tracking 10+ vehicle types from live traffic video.",
      features: [
        "Real-time detection + multi-object tracking of 10+ vehicle types",
        "Lane-wise bidirectional counting at 95%+ accuracy in dense traffic",
        "Speed-estimation module for anomaly detection; optimized with frame sampling + ROI filtering",
      ],
      challenges: "Maintaining 95%+ accuracy under dense, heterogeneous road conditions in real time.",
      results: "Achieved 95%+ detection accuracy with real-time inference performance.",
      github: "#", demo: "#",
    },
  ],
  achievements: [
    { tier: "Intermediate", title: "State Rank 3 — IPE", desc: "Secured State Rank 3 in the Intermediate Public Examination across the state, ranked 1st in college.", date: "2021–2023", rank: "Rank 3", icon: "trophy", highlight: true },
    { tier: "Engineering", title: "Uthkrista IoT Hackathon Winner", desc: "Won for a Water Management System — built the frontend for real-time monitoring and visualization.", date: "2025", rank: "Winner", icon: "medal", highlight: true },
    { tier: "School", title: "Top 10 State Rank — SIMO/SISO Olympiad", desc: "Achieved Top 10 State Rank in the SIMO/SISO Olympiad during Class 9.", date: "Class 9", rank: "Top 10", icon: "award", highlight: true },
  ],
  positions: [
    { role: "Placement Coordinator", org: "IIIT Sri City", duration: "2025 – Present", responsibilities: ["Coordinating placement activities and recruiter engagement for 500+ students", "Student coordination", "Recruiter relationship management"], impact: "500+ students" },
    { role: "Hospitality Team Lead", org: "Abhisarga Technical Fest", duration: "Mar 2026", responsibilities: ["Managed hospitality, logistics, and guest coordination", "Led a team for the flagship technical fest"], impact: "3,000+ participants" },
  ],
  skills: {
    Programming: [{ n: "Python", l: 92 }, { n: "C++", l: 85 }, { n: "C", l: 82 }, { n: "JavaScript", l: 88 }],
    "Full Stack": [{ n: "React", l: 90 }, { n: "Node.js", l: 85 }, { n: "Express.js", l: 85 }, { n: "MongoDB", l: 84 }, { n: "Tailwind CSS", l: 90 }, { n: "SQL", l: 78 }],
    "AI / ML": [{ n: "Machine Learning", l: 88 }, { n: "Deep Learning", l: 85 }, { n: "Computer Vision", l: 88 }, { n: "OpenCV", l: 86 }, { n: "PyTorch", l: 82 }],
    "Generative AI": [{ n: "LLM Applications", l: 88 }, { n: "RAG", l: 86 }, { n: "LangChain", l: 84 }, { n: "Prompt Engineering", l: 90 }, { n: "Vector DBs", l: 80 }],
    Tools: [{ n: "Git", l: 90 }, { n: "GitHub", l: 90 }, { n: "Linux", l: 85 }, { n: "Docker", l: 78 }, { n: "REST APIs", l: 88 }],
  },
  certifications: [
    { name: "Machine Learning Specialization", org: "Coursera", date: "2024", cat: "Machine Learning" },
    { name: "Deep Learning", org: "Coursera", date: "2024", cat: "AI" },
    { name: "Full Stack Web Development", org: "MERN", date: "2025", cat: "Full Stack" },
    { name: "Python Programming", org: "HackerRank", date: "2024", cat: "Programming" },
    { name: "Generative AI with LLMs", org: "DeepLearning.AI", date: "2025", cat: "AI" },
    { name: "Computer Vision", org: "OpenCV", date: "2025", cat: "AI" },
  ],
};

/* ============================ HELPERS ============================ */
const roleIcon = { trophy: Trophy, medal: Medal, award: Award };

function useCounter(target, decimals = 0, start) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf, t0;
    const dur = 1600;
    const step = (t) => {
      if (!t0) t0 = t;
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
      else setVal(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, start]);
  return decimals ? val.toFixed(decimals) : Math.round(val);
}

/* ============================ PARTICLES ============================ */
function Particles({ dark }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf;
    const dots = [];
    const N = 60;
    const resize = () => {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    };
    resize();
    for (let i = 0; i < N; i++) {
      dots.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.6 + 0.4 });
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const col = dark ? "94,234,212" : "99,102,241";
      for (let i = 0; i < N; i++) {
        const d = dots[i];
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},0.6)`;
        ctx.fill();
        for (let j = i + 1; j < N; j++) {
          const e = dots[j];
          const dist = Math.hypot(d.x - e.x, d.y - e.y);
          if (dist < 130 * devicePixelRatio) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y); ctx.lineTo(e.x, e.y);
            ctx.strokeStyle = `rgba(${col},${0.12 * (1 - dist / (130 * devicePixelRatio))})`;
            ctx.lineWidth = devicePixelRatio * 0.6;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [dark]);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

/* ============================ SECTION WRAP ============================ */
function Section({ id, label, title, children, accent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id={id} ref={ref} className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="h-px w-8" style={{ background: accent }} />
          <span className="text-xs font-mono uppercase tracking-[0.3em]" style={{ color: accent }}>{label}</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ fontFamily: "'Sora',sans-serif" }}>{title}</h2>
      </motion.div>
      {children}
    </section>
  );
}

/* ============================ MAIN ============================ */
export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [projFilter, setProjFilter] = useState("All");
  const [skillCat, setSkillCat] = useState("Programming");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [activeSec, setActiveSec] = useState("hero");

  // theme tokens
  const T = dark
    ? { bg: "#070a0f", bg2: "#0c1018", card: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.09)", text: "#e8ecf1", sub: "#94a3b8" }
    : { bg: "#f7f8fb", bg2: "#ffffff", card: "rgba(15,23,42,0.03)", border: "rgba(15,23,42,0.1)", text: "#0f172a", sub: "#475569" };

  const statsRef = useRef(null);
  const statsIn = useInView(statsRef, { once: true });

  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % DATA.roles.length), 2400);
    return () => clearInterval(t);
  }, []);

  const nav = [
    ["About", "about"], ["Journey", "academics"], ["Experience", "experience"],
    ["Projects", "projects"], ["Achievements", "achievements"], ["Skills", "skills"],
    ["Recruiter", "recruiter"], ["Contact", "contact"],
  ];

  // section list for the floating dot navigator (includes hero + certs + resume)
  const dotSections = [
    ["Home", "hero"], ["About", "about"], ["Journey", "academics"], ["Experience", "experience"],
    ["Projects", "projects"], ["Achievements", "achievements"], ["Skills", "skills"],
    ["Certs", "certs"], ["Recruiter", "recruiter"], ["Resume", "resume"], ["Contact", "contact"],
  ];

  // scroll spy: highlight the section currently in view
  useEffect(() => {
    const ids = dotSections.map(([, id]) => id);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSec(e.target.id); });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredProjects = projFilter === "All" ? DATA.projects : DATA.projects.filter((p) => p.category === projFilter);
  const projCats = ["All", ...new Set(DATA.projects.map((p) => p.category))];

  return (
    <div style={{ background: T.bg, color: T.text, fontFamily: "'Manrope',sans-serif", minHeight: "100vh", transition: "background .4s,color .4s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;}
        ::selection{background:${ACCENT};color:#04140f;}
        .font-mono{font-family:'JetBrains Mono',monospace;}
        html{scroll-behavior:smooth;}
        .glass{backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);}
        .glow{box-shadow:0 0 40px -10px ${ACCENT}55;}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        .scrollbar-hide::-webkit-scrollbar{display:none;}
      `}</style>

      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 glass" style={{ background: dark ? "rgba(7,10,15,0.7)" : "rgba(247,248,251,0.8)", borderBottom: `1px solid ${T.border}` }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button onClick={() => scrollTo("hero")} className="font-bold text-lg tracking-tight flex items-center gap-2" style={{ fontFamily: "'Sora',sans-serif" }}>
            <span style={{ color: ACCENT }} className="font-mono">{"</>"}</span> NSK
          </button>
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map(([l, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="px-3 py-2 text-sm rounded-lg transition-colors hover:bg-white/5" style={{ color: activeSec === id ? ACCENT : T.sub, fontWeight: activeSec === id ? 700 : 500 }}>
                {l}
              </button>
            ))}
            <button onClick={() => setDark(!dark)} className="ml-2 p-2 rounded-lg" style={{ border: `1px solid ${T.border}` }}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </nav>
          <div className="flex lg:hidden items-center gap-2">
            <button onClick={() => setDark(!dark)} className="p-2 rounded-lg" style={{ border: `1px solid ${T.border}` }}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
            <button onClick={() => setMenu(!menu)} className="p-2 rounded-lg" style={{ border: `1px solid ${T.border}` }}>{menu ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden glass" style={{ background: dark ? "rgba(7,10,15,0.95)" : "rgba(255,255,255,0.95)", borderBottom: `1px solid ${T.border}` }}>
              <div className="px-5 py-3 flex flex-col">
                {nav.map(([l, id]) => (
                  <button key={id} onClick={() => scrollTo(id)} className="py-3 text-left text-sm border-b" style={{ borderColor: T.border, color: T.sub }}>{l}</button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* FLOATING SECTION NAVIGATOR */}
      <DotNav items={dotSections} active={activeSec} onJump={scrollTo} T={T} />

      {/* HERO */}
      <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0"><Particles dark={dark} /></div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 60% 50% at 70% 30%, ${ACCENT}18, transparent 60%), radial-gradient(ellipse 50% 50% at 20% 70%, ${ACCENT2}18, transparent 60%)` }} />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-[1.4fr_1fr] gap-12 items-center w-full py-20">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 glass" style={{ border: `1px solid ${T.border}`, background: T.card }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: ACCENT }} />
              <span className="text-xs font-mono" style={{ color: T.sub }}>Open to SWE / AI-ML / CV internships</span>
            </motion.div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-tight mb-4" style={{ fontFamily: "'Sora',sans-serif" }}>
              Nandigam<br />Sasi Kumar
            </h1>
            <div className="h-10 mb-5 flex items-center">
              <span className="font-mono text-lg sm:text-2xl" style={{ color: ACCENT }}>
                <AnimatePresence mode="wait">
                  <motion.span key={roleIdx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} className="inline-block">
                    {DATA.roles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed mb-8" style={{ color: T.sub }}>{DATA.summary}</p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => scrollTo("resume")} className="px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 glow transition-transform hover:-translate-y-0.5" style={{ background: ACCENT, color: "#04140f" }}>
                <Download size={16} /> View Resume
              </button>
              <button onClick={() => scrollTo("projects")} className="px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 glass transition-transform hover:-translate-y-0.5" style={{ border: `1px solid ${T.border}`, background: T.card }}>
                <Layers size={16} /> View Projects
              </button>
              <button onClick={() => scrollTo("contact")} className="px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 glass transition-transform hover:-translate-y-0.5" style={{ border: `1px solid ${T.border}`, background: T.card }}>
                <Mail size={16} /> Contact Me
              </button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }} className="relative hidden md:flex justify-center">
            <div className="relative" style={{ animation: "float 6s ease-in-out infinite" }}>
              <div className="absolute -inset-6 rounded-full blur-2xl opacity-40" style={{ background: `conic-gradient(from 0deg, ${ACCENT}, ${ACCENT2}, ${ACCENT})` }} />
              <div className="relative w-56 h-56 lg:w-72 lg:h-72 rounded-full grid place-items-center glass overflow-hidden" style={{ border: `2px solid ${ACCENT}55`, background: T.card }}>
                <ProfileImage src={DATA.photo} />
              </div>
              {[Brain, Eye, Code2, Cpu].map((Ic, i) => (
                <motion.div key={i} className="absolute glass rounded-2xl p-3 glow" style={{ border: `1px solid ${T.border}`, background: T.bg2, top: ["8%", "70%", "12%", "75%"][i], left: ["-12%", "-16%", "92%", "88%"][i] }} animate={{ y: [0, -8, 0] }} transition={{ duration: 3 + i, repeat: Infinity }}>
                  <Ic size={22} style={{ color: i % 2 ? ACCENT2 : ACCENT }} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* STATS */}
        <div ref={statsRef} className="absolute bottom-0 inset-x-0">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-8">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {DATA.stats.map((s, i) => <StatCard key={i} s={s} start={statsIn} T={T} delay={i * 0.1} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" label="01 / About" title="The engineer behind the work" accent={ACCENT}>
        <div className="grid md:grid-cols-2 gap-6">
          <Card T={T}>
            <Target size={22} style={{ color: ACCENT }} className="mb-3" />
            <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "'Sora',sans-serif" }}>Career Objective</h3>
            <p style={{ color: T.sub }} className="leading-relaxed">{DATA.about.objective}</p>
          </Card>
          <Card T={T}>
            <BookOpen size={22} style={{ color: ACCENT2 }} className="mb-3" />
            <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "'Sora',sans-serif" }}>My Story</h3>
            <p style={{ color: T.sub }} className="leading-relaxed">{DATA.about.story}</p>
          </Card>
          <Card T={T}>
            <Brain size={22} style={{ color: ACCENT }} className="mb-3" />
            <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "'Sora',sans-serif" }}>Why AI interests me</h3>
            <p style={{ color: T.sub }} className="leading-relaxed">{DATA.about.whyAI}</p>
          </Card>
          <Card T={T}>
            <Code2 size={22} style={{ color: ACCENT2 }} className="mb-3" />
            <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "'Sora',sans-serif" }}>Why software dev interests me</h3>
            <p style={{ color: T.sub }} className="leading-relaxed">{DATA.about.whyDev}</p>
          </Card>
        </div>
      </Section>

      {/* ACADEMICS */}
      <Section id="academics" label="02 / Academic Journey" title="From foundations to frontier" accent={ACCENT2}>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px" style={{ background: T.border }} />
          <div className="space-y-8">
            {DATA.academics.map((a, i) => (
              <TimelineItem key={i} i={i} T={T}>
                <Card T={T} accent>
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider" style={{ color: ACCENT }}>{a.level}</span>
                      <h3 className="font-bold text-lg mt-1" style={{ fontFamily: "'Sora',sans-serif" }}>{a.school}</h3>
                      <p className="text-sm" style={{ color: T.sub }}>{a.location} • {a.years}</p>
                    </div>
                    <div className="text-right">
                      {a.cgpa && <div className="text-2xl font-bold" style={{ color: ACCENT }}>{a.cgpa}</div>}
                      {a.percentage && a.percentage !== "—" && !a.cgpa && <div className="text-2xl font-bold" style={{ color: ACCENT }}>{a.percentage}</div>}
                    </div>
                  </div>
                  <p className="text-sm mt-2" style={{ color: T.sub }}>{a.detail}</p>
                  {(a.stateRank || a.collegeRank) && (
                    <div className="flex gap-2 mt-3 flex-wrap">
                      {a.stateRank && <Pill T={T} accent>{a.stateRank}</Pill>}
                      {a.collegeRank && <Pill T={T}>{a.collegeRank}</Pill>}
                    </div>
                  )}
                  {a.awards && (
                    <ul className="mt-3 space-y-1">
                      {a.awards.map((w, j) => <li key={j} className="text-sm flex items-center gap-2" style={{ color: T.sub }}><Star size={12} style={{ color: ACCENT }} /> {w}</li>)}
                    </ul>
                  )}
                  {a.coursework && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {a.coursework.map((c) => <span key={c} className="text-xs px-2 py-1 rounded-md font-mono" style={{ background: T.card, border: `1px solid ${T.border}`, color: T.sub }}>{c}</span>)}
                    </div>
                  )}
                </Card>
              </TimelineItem>
            ))}
          </div>
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" label="03 / Experience" title="Where I've built" accent={ACCENT}>
        {DATA.experience.map((e, i) => (
          <Card key={i} T={T} accent>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl shrink-0 glass glow" style={{ border: `1px solid ${T.border}`, background: T.card }}>
                <Briefcase size={24} style={{ color: ACCENT }} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-xl" style={{ fontFamily: "'Sora',sans-serif" }}>{e.org}</h3>
                  <span className="text-sm font-mono" style={{ color: ACCENT }}>{e.duration}</span>
                </div>
                <p className="font-semibold mt-1" style={{ color: ACCENT2 }}>{e.role}</p>
                <div className="flex flex-wrap gap-1.5 my-3">
                  {e.tech.map((t) => <Pill key={t} T={T}>{t}</Pill>)}
                </div>
                <ul className="space-y-2">
                  {e.responsibilities.map((r, j) => (
                    <li key={j} className="text-sm flex gap-2" style={{ color: T.sub }}>
                      <ChevronRight size={16} style={{ color: ACCENT }} className="shrink-0 mt-0.5" /> {r}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 p-3 rounded-lg" style={{ background: T.card, border: `1px solid ${T.border}` }}>
                  <span className="text-xs font-mono uppercase tracking-wider" style={{ color: ACCENT }}>Outcome</span>
                  <p className="text-sm mt-1" style={{ color: T.text }}>{e.outcomes}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </Section>

      {/* PROJECTS */}
      <Section id="projects" label="04 / Projects" title="Selected work" accent={ACCENT2}>
        <div className="flex flex-wrap gap-2 mb-8">
          {projCats.map((c) => (
            <button key={c} onClick={() => setProjFilter(c)} className="px-4 py-2 rounded-lg text-sm font-medium transition-all" style={{ background: projFilter === c ? ACCENT : T.card, color: projFilter === c ? "#04140f" : T.sub, border: `1px solid ${projFilter === c ? ACCENT : T.border}` }}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((p, i) => (
            <motion.div key={p.name} layout initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <button onClick={() => setActiveProject(p)} className="text-left w-full h-full group">
                <div className="h-full rounded-2xl p-6 glass transition-all group-hover:-translate-y-1" style={{ border: `1px solid ${T.border}`, background: T.card }}>
                  <div className="h-32 rounded-xl mb-4 grid place-items-center relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${ACCENT}22, ${ACCENT2}22)`, border: `1px solid ${T.border}` }}>
                    {p.category === "Computer Vision" ? <Eye size={40} style={{ color: ACCENT }} /> : <Brain size={40} style={{ color: ACCENT }} />}
                    <span className="absolute top-2 right-2 text-xs font-mono px-2 py-1 rounded-md glass" style={{ background: T.bg2, color: T.sub }}>{p.year}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg" style={{ fontFamily: "'Sora',sans-serif" }}>{p.name}</h3>
                    <ArrowUpRight size={18} className="opacity-50 group-hover:opacity-100 transition-opacity" style={{ color: ACCENT }} />
                  </div>
                  <p className="text-sm mb-3" style={{ color: ACCENT2 }}>{p.tagline}</p>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: T.sub }}>{p.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 4).map((t) => <Pill key={t} T={T}>{t}</Pill>)}
                    {p.stack.length > 4 && <Pill T={T}>+{p.stack.length - 4}</Pill>}
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ACHIEVEMENTS */}
      <Section id="achievements" label="05 / Achievements" title="Milestones that matter" accent={ACCENT}>
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {DATA.achievements.map((a, i) => {
            const Ic = roleIcon[a.icon];
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} whileHover={{ y: -6 }} className="rounded-2xl p-6 glass relative overflow-hidden glow" style={{ border: `1px solid ${ACCENT}44`, background: T.card }}>
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-30" style={{ background: ACCENT }} />
                <Ic size={32} style={{ color: ACCENT }} className="mb-3" />
                <span className="text-xs font-mono uppercase tracking-wider" style={{ color: T.sub }}>{a.tier}</span>
                <h3 className="font-bold text-lg mt-1 mb-2" style={{ fontFamily: "'Sora',sans-serif" }}>{a.title}</h3>
                <p className="text-sm mb-3" style={{ color: T.sub }}>{a.desc}</p>
                <div className="flex items-center justify-between">
                  <Pill T={T} accent>{a.rank}</Pill>
                  <span className="text-xs font-mono" style={{ color: T.sub }}>{a.date}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* POSITIONS */}
        <div className="flex items-center gap-3 mb-6 mt-16">
          <Users size={20} style={{ color: ACCENT2 }} />
          <h3 className="text-xl font-bold" style={{ fontFamily: "'Sora',sans-serif" }}>Positions of Responsibility</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {DATA.positions.map((p, i) => (
            <Card key={i} T={T}>
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <h4 className="font-bold text-lg" style={{ fontFamily: "'Sora',sans-serif" }}>{p.role}</h4>
                  <p className="text-sm" style={{ color: ACCENT2 }}>{p.org}</p>
                </div>
                <span className="text-xs font-mono" style={{ color: ACCENT }}>{p.duration}</span>
              </div>
              <Pill T={T} accent>{p.impact}</Pill>
              <ul className="mt-3 space-y-1.5">
                {p.responsibilities.map((r, j) => <li key={j} className="text-sm flex gap-2" style={{ color: T.sub }}><ChevronRight size={14} style={{ color: ACCENT }} className="shrink-0 mt-0.5" /> {r}</li>)}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" label="06 / Skills" title="Technical arsenal" accent={ACCENT2}>
        <div className="flex flex-wrap gap-2 mb-8">
          {Object.keys(DATA.skills).map((c) => (
            <button key={c} onClick={() => setSkillCat(c)} className="px-4 py-2 rounded-lg text-sm font-medium transition-all" style={{ background: skillCat === c ? ACCENT2 : T.card, color: skillCat === c ? "#fff" : T.sub, border: `1px solid ${skillCat === c ? ACCENT2 : T.border}` }}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-5">
          {DATA.skills[skillCat].map((s, i) => <SkillBar key={s.n} s={s} i={i} T={T} />)}
        </div>
      </Section>

      {/* CERTIFICATIONS */}
      <Section id="certs" label="07 / Certifications" title="Verified credentials" accent={ACCENT}>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {DATA.certifications.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} whileHover={{ y: -4 }} className="rounded-xl p-5 glass" style={{ border: `1px solid ${T.border}`, background: T.card }}>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg" style={{ background: `${ACCENT}1a` }}><Award size={18} style={{ color: ACCENT }} /></div>
                <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: T.card, border: `1px solid ${T.border}`, color: T.sub }}>{c.cat}</span>
              </div>
              <h4 className="font-semibold mb-1" style={{ fontFamily: "'Sora',sans-serif" }}>{c.name}</h4>
              <p className="text-sm" style={{ color: T.sub }}>{c.org} • {c.date}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* RECRUITER DASHBOARD */}
      <Section id="recruiter" label="08 / Recruiter Snapshot" title="Everything in 60 seconds" accent={ACCENT2}>
        <div className="rounded-2xl p-6 md:p-8 glass glow" style={{ border: `1px solid ${ACCENT}33`, background: T.card }}>
          <div className="grid md:grid-cols-3 gap-6">
            <SnapBox T={T} icon={Zap} title="At a glance">
              <p className="text-sm" style={{ color: T.sub }}>B.Tech ECE @ IIIT Sri City • CGPA 9.2 • ISRO AI/ML intern. Builds full-stack AI products end-to-end.</p>
            </SnapBox>
            <SnapBox T={T} icon={Cpu} title="Top skills">
              <div className="flex flex-wrap gap-1.5">{["Python", "React", "PyTorch", "RAG", "Computer Vision", "MERN"].map((s) => <Pill key={s} T={T}>{s}</Pill>)}</div>
            </SnapBox>
            <SnapBox T={T} icon={Briefcase} title="Experience">
              <p className="text-sm" style={{ color: T.sub }}>ISRO — Agentic AI pipelines, LLMs, RAG, multi-agent reasoning (2025).</p>
            </SnapBox>
            <SnapBox T={T} icon={Layers} title="Flagship projects">
              <p className="text-sm" style={{ color: T.sub }}>DevMind, SentinelAI (multi-agent), Intelligent Mobility (YOLOv8 @ 95%+).</p>
            </SnapBox>
            <SnapBox T={T} icon={Trophy} title="Achievements">
              <p className="text-sm" style={{ color: T.sub }}>State Rank 3 (IPE), Hackathon winner, Olympiad Top 10.</p>
            </SnapBox>
            <SnapBox T={T} icon={Download} title="Resume">
              <button onClick={() => scrollTo("resume")} className="px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2" style={{ background: ACCENT, color: "#04140f" }}><Download size={14} /> Get Resume</button>
            </SnapBox>
          </div>
        </div>
      </Section>

      {/* RESUME */}
      <Section id="resume" label="09 / Resume" title="Take the full document" accent={ACCENT}>
        <div className="rounded-2xl p-8 glass text-center" style={{ border: `1px solid ${T.border}`, background: T.card }}>
          <GraduationCap size={40} style={{ color: ACCENT }} className="mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Sora',sans-serif" }}>ATS-Optimized Resume</h3>
          <p className="mb-6 max-w-md mx-auto" style={{ color: T.sub }}>One-page, recruiter-ready, structured for applicant tracking systems.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 glow" style={{ background: ACCENT, color: "#04140f" }}><Download size={16} /> Download PDF</button>
            <button onClick={() => window.print()} className="px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 glass" style={{ border: `1px solid ${T.border}`, background: T.card }}><BookOpen size={16} /> Print</button>
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" label="10 / Contact" title="Let's build something" accent={ACCENT2}>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            {[
              [Mail, "Email", DATA.contact.email],
              [Phone, "Phone", DATA.contact.phone],
              [MapPin, "Location", DATA.contact.location],
            ].map(([Ic, l, v]) => (
              <div key={l} className="flex items-center gap-4 rounded-xl p-4 glass" style={{ border: `1px solid ${T.border}`, background: T.card }}>
                <div className="p-2.5 rounded-lg" style={{ background: `${ACCENT}1a` }}><Ic size={18} style={{ color: ACCENT }} /></div>
                <div><div className="text-xs font-mono uppercase tracking-wider" style={{ color: T.sub }}>{l}</div><div className="font-medium text-sm break-all">{v}</div></div>
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              {[[Github, DATA.contact.github], [Linkedin, DATA.contact.linkedin], [Instagram, DATA.contact.instagram]].map(([Ic, href], i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer" className="p-3 rounded-xl glass transition-transform hover:-translate-y-1" style={{ border: `1px solid ${T.border}`, background: T.card }}><Ic size={20} style={{ color: ACCENT }} /></a>
              ))}
            </div>
          </div>
          <div className="rounded-2xl p-6 glass" style={{ border: `1px solid ${T.border}`, background: T.card }}>
            {sent ? (
              <div className="h-full grid place-items-center text-center py-10">
                <div><Send size={32} style={{ color: ACCENT }} className="mx-auto mb-3" /><p className="font-semibold">Message ready to send!</p><p className="text-sm mt-1" style={{ color: T.sub }}>Connect a backend to deliver it.</p></div>
              </div>
            ) : (
              <div className="space-y-3">
                {["name", "email", "subject"].map((f) => (
                  <input key={f} placeholder={f[0].toUpperCase() + f.slice(1)} value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} className="w-full px-4 py-3 rounded-lg text-sm outline-none" style={{ background: T.bg2, border: `1px solid ${T.border}`, color: T.text }} />
                ))}
                <textarea placeholder="Message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-lg text-sm outline-none resize-none" style={{ background: T.bg2, border: `1px solid ${T.border}`, color: T.text }} />
                <button onClick={() => setSent(true)} className="w-full px-5 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 glow" style={{ background: ACCENT, color: "#04140f" }}><Send size={16} /> Send Message</button>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t" style={{ borderColor: T.border }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm" style={{ color: T.sub }}>© 2026 Nandigam Sasi Kumar. Built with React + Framer Motion.</p>
          <div className="flex gap-3">
            {[[Github, DATA.contact.github], [Linkedin, DATA.contact.linkedin], [Mail, `mailto:${DATA.contact.email}`]].map(([Ic, h], i) => (
              <a key={i} href={h} className="p-2 rounded-lg" style={{ color: T.sub }}><Ic size={18} /></a>
            ))}
          </div>
        </div>
      </footer>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center p-4" style={{ background: "rgba(0,0,0,0.7)" }} onClick={() => setActiveProject(null)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl max-h-[85vh] overflow-y-auto scrollbar-hide rounded-2xl glass" style={{ background: T.bg2, border: `1px solid ${T.border}` }}>
              <div className="h-40 grid place-items-center relative" style={{ background: `linear-gradient(135deg, ${ACCENT}22, ${ACCENT2}22)` }}>
                {activeProject.category === "Computer Vision" ? <Eye size={56} style={{ color: ACCENT }} /> : <Brain size={56} style={{ color: ACCENT }} />}
                <button onClick={() => setActiveProject(null)} className="absolute top-3 right-3 p-2 rounded-lg glass" style={{ background: T.bg2, border: `1px solid ${T.border}` }}><X size={18} /></button>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-2xl font-bold" style={{ fontFamily: "'Sora',sans-serif" }}>{activeProject.name}</h3>
                  <span className="text-sm font-mono" style={{ color: ACCENT }}>{activeProject.year}</span>
                </div>
                <p className="font-medium mb-4" style={{ color: ACCENT2 }}>{activeProject.tagline}</p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: T.sub }}>{activeProject.description}</p>
                <ModalBlock title="Key Features" T={T}><ul className="space-y-1.5">{activeProject.features.map((f, i) => <li key={i} className="text-sm flex gap-2" style={{ color: T.sub }}><ChevronRight size={14} style={{ color: ACCENT }} className="shrink-0 mt-0.5" /> {f}</li>)}</ul></ModalBlock>
                <ModalBlock title="Challenges" T={T}><p className="text-sm" style={{ color: T.sub }}>{activeProject.challenges}</p></ModalBlock>
                <ModalBlock title="Results" T={T}><p className="text-sm" style={{ color: T.sub }}>{activeProject.results}</p></ModalBlock>
                <div className="flex flex-wrap gap-1.5 my-4">{activeProject.stack.map((t) => <Pill key={t} T={T}>{t}</Pill>)}</div>
                <div className="flex gap-3">
                  <a href={activeProject.github} className="flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 glass" style={{ border: `1px solid ${T.border}`, background: T.card }}><Github size={16} /> Code</a>
                  <a href={activeProject.demo} className="flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2" style={{ background: ACCENT, color: "#04140f" }}><ExternalLink size={16} /> Live Demo</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================ SUBCOMPONENTS ============================ */
function ProfileImage({ src }) {
  const [ok, setOk] = useState(true);
  if (ok && src) {
    return (
      <img
        src={src}
        alt="Nandigam Sasi Kumar"
        onError={() => setOk(false)}
        className="w-full h-full object-cover"
        style={{ display: "block" }}
      />
    );
  }
  return <span className="text-7xl font-extrabold" style={{ fontFamily: "'Sora',sans-serif", color: ACCENT }}>NSK</span>;
}

function DotNav({ items, active, onJump, T }) {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-3">
      {items.map(([label, id]) => (
        <button
          key={id}
          onClick={() => onJump(id)}
          className="group relative flex items-center justify-end"
          aria-label={label}
        >
          <span
            className="absolute right-6 px-2 py-1 rounded-md text-xs font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none glass"
            style={{ background: T.bg2, border: `1px solid ${T.border}`, color: T.text }}
          >
            {label}
          </span>
          <span
            className="rounded-full transition-all"
            style={{
              width: active === id ? 12 : 8,
              height: active === id ? 12 : 8,
              background: active === id ? ACCENT : T.sub,
              boxShadow: active === id ? `0 0 12px ${ACCENT}` : "none",
              opacity: active === id ? 1 : 0.5,
            }}
          />
        </button>
      ))}
    </div>
  );
}

function StatCard({ s, start, T, delay }) {
  const val = useCounter(s.value, s.decimals || 0, start);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={start ? { opacity: 1, y: 0 } : {}} transition={{ delay }} className="rounded-xl p-3 sm:p-4 glass text-center" style={{ border: `1px solid ${T.border}`, background: T.card }}>
      <div className="text-xl sm:text-3xl font-extrabold" style={{ fontFamily: "'Sora',sans-serif", color: ACCENT }}>{val}{s.suffix}</div>
      <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider mt-1" style={{ color: T.sub }}>{s.label}</div>
    </motion.div>
  );
}

function Card({ children, T, accent }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl p-6 glass" style={{ border: `1px solid ${accent ? ACCENT + "33" : T.border}`, background: T.card }}>
      {children}
    </motion.div>
  );
}

function TimelineItem({ children, i, T }) {
  const left = i % 2 === 0;
  return (
    <motion.div initial={{ opacity: 0, x: left ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`relative md:w-1/2 pl-12 md:pl-0 ${left ? "md:pr-10" : "md:ml-auto md:pl-10"}`}>
      <span className="absolute left-2.5 md:left-auto top-6 w-3 h-3 rounded-full glow" style={{ background: ACCENT, [left ? "right" : "left"]: "-6px" }} />
      {children}
    </motion.div>
  );
}

function Pill({ children, T, accent }) {
  return <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: accent ? ACCENT + "22" : T.card, color: accent ? ACCENT : T.sub, border: `1px solid ${accent ? ACCENT + "44" : T.border}` }}>{children}</span>;
}

function SkillBar({ s, i, T }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref}>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium">{s.n}</span>
        <span className="text-xs font-mono" style={{ color: ACCENT }}>{s.l}%</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: T.card }}>
        <motion.div initial={{ width: 0 }} animate={inView ? { width: `${s.l}%` } : {}} transition={{ duration: 1, delay: i * 0.08, ease: "easeOut" }} className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${ACCENT2}, ${ACCENT})` }} />
      </div>
    </div>
  );
}

function SnapBox({ icon: Ic, title, children, T }) {
  return (
    <div className="rounded-xl p-4" style={{ background: T.bg2, border: `1px solid ${T.border}` }}>
      <div className="flex items-center gap-2 mb-2"><Ic size={16} style={{ color: ACCENT }} /><span className="text-xs font-mono uppercase tracking-wider" style={{ color: T.sub }}>{title}</span></div>
      {children}
    </div>
  );
}

function ModalBlock({ title, children, T }) {
  return (
    <div className="mb-4">
      <h4 className="text-xs font-mono uppercase tracking-wider mb-2" style={{ color: ACCENT }}>{title}</h4>
      {children}
    </div>
  );
}
