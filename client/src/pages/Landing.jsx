import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Brain,
  Sparkles,
  BookOpen,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Users,
  Layers,
  CheckCircle,
  ChevronDown,
  FileText,
  Globe,
  GraduationCap,
  UserCheck,
  Shield,
  Eye,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroLiveStats from "../components/HeroLiveStats";
import HeroFanWheel from "../components/HeroFanWheel";
import OrbitalCardDeck from "../components/OrbitalCardDeck";

const features = [
  {
    icon: BookOpen,
    title: "Local Generative RAG",
    desc: "Understands your PDFs natively. Uses Local LLMs and HuggingFace chunks with zero external API calls.",
    image: "/hero-workspace.jpg",
    glow: "from-sky-500 via-blue-500 to-indigo-500",
    iconWrap: "bg-sky-500/15 text-sky-600 dark:text-sky-400 ring-1 ring-sky-500/30",
    badge: "RAG Core",
  },
  {
    icon: ShieldCheck,
    title: "Total Data Privacy",
    desc: "Your resumes, syllabus files, and chats never leave the server. True sovereign machine learning.",
    image: "/platform.png",
    glow: "from-emerald-500 via-teal-500 to-cyan-500",
    iconWrap: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/30",
    badge: "Zero Leak",
  },
  {
    icon: Users,
    title: "Global Peer Match",
    desc: "Find students studying your exact topic worldwide. Features real-time video and shared whiteboards.",
    image: "/platform.png",
    glow: "from-violet-500 via-purple-500 to-fuchsia-500",
    iconWrap: "bg-violet-500/15 text-violet-600 dark:text-violet-400 ring-1 ring-violet-500/30",
    badge: "Live Rooms",
  },
  {
    icon: Zap,
    title: "Real-time Live Scrapers",
    desc: "Aggregates live hackathons, jobs, and internships globally from unstop, internshala, and more.",
    image: "/hero-workspace.jpg",
    glow: "from-amber-500 via-orange-500 to-rose-500",
    iconWrap: "bg-amber-500/15 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/30",
    badge: "Real-Time",
  },
  {
    icon: CheckCircle,
    title: "FAANG Mock Interviews",
    desc: "Extremely rigorous AI video interviews that enforce real-world MNC systems-design constraints.",
    image: "/ai-interviewer.png",
    glow: "from-indigo-500 via-blue-500 to-purple-500",
    iconWrap: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/30",
    badge: "AI Voice",
  },
  {
    icon: FileText,
    title: "Project Genesis & Planner",
    desc: "Automatically breaks down uploaded notes into weekly study plans and generates resume-ready projects.",
    image: "/hero-workspace.jpg",
    glow: "from-pink-500 via-rose-500 to-purple-500",
    iconWrap: "bg-pink-500/15 text-pink-600 dark:text-pink-400 ring-1 ring-pink-500/30",
    badge: "Planner",
  },
];

const Landing = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isLoggedIn = !!localStorage.getItem("token");
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  // Smooth scroll progress bar at top
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Gentle auto-cycle for the Dumroo-style Features Spotlight visual
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const currentFeature = features[activeFeature];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white font-sans selection:bg-indigo-500/30 transition-colors duration-300 relative overflow-x-clip">
      {/* Scroll Progress Beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 pointer-events-none"
      />

      <Navbar />

      {/* ============================================================
          HERO — Dumroo.ai-Style Centered Headline + Rotating Image Fan Arch
         ============================================================ */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
        {/* Ambient Mesh & Grid */}
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern mask-radial-fade opacity-65" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 left-1/4 w-[34rem] h-[34rem] bg-blue-500/15 dark:bg-blue-600/20 rounded-full blur-[130px]"
        />
        <motion.div
          animate={{ x: [0, -28, 0], y: [0, 24, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-16 right-1/4 w-[32rem] h-[32rem] bg-purple-500/15 dark:bg-violet-600/25 rounded-full blur-[130px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-7xl mx-auto"
          >
            <p className="max-w-2xl mx-auto text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300/90 mb-4 leading-relaxed">
              India-wide AI platform for students and alumni. Smart study,
              AI alumni verification, live network map, resume analysis, mock
              interviews &amp; career prep.
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.4rem] font-extrabold tracking-tight leading-[1.08] mb-7 lg:whitespace-nowrap text-slate-900 dark:text-white">
              Your Intelligent{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 animate-text-shimmer">
                Academic Copilot
              </span>
            </h1>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              {isLoggedIn ? (
                <>
                  <NavLink
                    to={user?.role === "admin" ? "/admin" : "/dashboard"}
                    className="group w-full sm:w-auto px-8 py-3 rounded-xl text-sm sm:text-base font-bold bg-gradient-to-r from-blue-600 via-indigo-500 to-amber-400 text-white hover:scale-[1.04] hover:shadow-xl hover:shadow-indigo-500/35 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                  >
                    {user?.role === "admin"
                      ? "Admin Console"
                      : "Go to Dashboard"}{" "}
                    <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                  </NavLink>
                  {user?.role === "admin" && (
                    <NavLink
                      to="/admin/documents"
                      className="w-full sm:w-auto px-7 py-3 rounded-xl text-sm sm:text-base font-semibold bg-white dark:bg-white/10 text-slate-900 dark:text-white border border-slate-200 dark:border-white/15 hover:border-indigo-500/40 transition-all flex items-center justify-center gap-2"
                    >
                      <FileText size={17} /> Manage Resources
                    </NavLink>
                  )}
                </>
              ) : (
                <NavLink
                  to="/login"
                  className="group w-full sm:w-auto px-8 py-3 rounded-xl text-sm sm:text-base font-bold bg-gradient-to-r from-blue-600 via-indigo-500 to-amber-400 text-white hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-[1.04] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                >
                  Student Login <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                </NavLink>
              )}
              {(!isLoggedIn || user?.role !== "admin") && (
                <NavLink
                  to="/pricing"
                  className="w-full sm:w-auto px-7 py-3 rounded-xl text-sm sm:text-base font-bold bg-white/90 dark:bg-white/10 text-slate-900 dark:text-white border border-slate-200 dark:border-white/15 hover:border-amber-400 hover:scale-[1.04] transition-all duration-200 flex items-center justify-center gap-2 shadow-md"
                >
                  <Sparkles size={17} className="text-amber-500 fill-amber-500" /> View Plans
                </NavLink>
              )}
            </div>
          </motion.div>

          {/* Dumroo-Style Scroll-Driven Rotating Image Fan Wheel */}
          <HeroFanWheel />

          {/* Floating Dumroo-Style Pill Stats Bar sitting cleanly over arch base */}
          <div className="relative z-40 -mt-12 sm:-mt-16 px-4">
            <HeroLiveStats />
          </div>
        </div>
      </section>

      {/* ============================================================
          10-CARD 3D ROTATING ORBITAL CAROUSEL (dumroo.ai/hackathon style)
         ============================================================ */}
      <OrbitalCardDeck />

      {/* ============================================================
          FEATURES — Dumroo Hero-Style Animated Spotlight + Interactive Image Frame
         ============================================================ */}
      <section
        id="features"
        className="relative py-24 bg-[#f8fafc] dark:bg-[#030712] border-t border-slate-200/80 dark:border-white/5 overflow-hidden"
      >
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[58rem] h-[30rem] bg-indigo-500/10 rounded-full blur-[130px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
              Features
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              Powered by pure Local ML and GenAI RAG Fundamentals. Zero reliance
              on OpenAI or external APIs. Total privacy, maximum power.
            </p>
          </motion.div>

          {/* Interactive Spotlight Split: Left Feature Selector + Right Dumroo-Style Conic Spotlight Image */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT: Interactive Feature List */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              {features.map((feature, idx) => {
                const isActive = idx === activeFeature;
                const Icon = feature.icon;
                return (
                  <motion.button
                    type="button"
                    key={feature.title}
                    onClick={() => setActiveFeature(idx)}
                    onMouseEnter={() => setActiveFeature(idx)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className={`group text-left relative overflow-hidden rounded-2xl p-5 border transition-all duration-300 ${
                      isActive
                        ? "bg-white dark:bg-[#0b132b] border-indigo-500/60 shadow-xl shadow-indigo-500/15 -translate-y-0.5"
                        : "bg-white/75 dark:bg-white/5 border-slate-200/80 dark:border-white/10 hover:border-indigo-500/35"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeFeatureBar"
                        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${feature.glow}`}
                      />
                    )}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${feature.iconWrap}`}>
                        <Icon size={20} strokeWidth={2.1} />
                      </div>
                      <ArrowUpRight
                        size={16}
                        className={`transition-all ${
                          isActive
                            ? "text-indigo-500 translate-x-0.5 -translate-y-0.5"
                            : "text-slate-400 opacity-40"
                        }`}
                      />
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {feature.desc}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* RIGHT: Dumroo Hero-Style Conic Spotlight Image Stage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 relative"
            >
              {/* Soft dynamic spotlight bloom */}
              <div
                className={`pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-tr ${currentFeature.glow} opacity-25 blur-3xl transition-all duration-700`}
              />

              {/* Rotating conic glow border frame */}
              <div className="relative rounded-[2rem] p-[2px] overflow-hidden shadow-2xl shadow-slate-900/25 dark:shadow-black/70">
                <div className="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,#38bdf8_70deg,#6366f1_160deg,#d946ef_250deg,transparent_360deg)] animate-spin-conic opacity-90" />

                <div className="relative rounded-[30px] bg-[#060b18] p-3 sm:p-4 overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-slate-400 z-0">
                      <Sparkles size={32} className="mb-2 text-indigo-400 opacity-70" />
                      <p className="text-sm font-medium">Platform Demo Loading...</p>
                    </div>
                    <video
                      src="/demo.mp4"
                      className="relative z-10 w-full h-full object-cover transition-opacity duration-500"
                      autoPlay
                      loop
                      muted
                      playsInline
                      onError={(e) => { e.target.style.opacity = '0'; }}
                      onLoadedData={(e) => { e.target.style.opacity = '1'; }}
                      onTimeUpdate={(e) => {
                        if (e.target.currentTime >= 25) {
                          e.target.currentTime = 0;
                          e.target.play();
                        }
                      }}
                      style={{ opacity: 0 }}
                    />
                    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#060b18]/80 via-transparent to-transparent" />

                    {/* Floating Glass Caption Pill */}
                    <div className="absolute bottom-4 left-4 right-4 z-20 rounded-2xl bg-slate-950/70 backdrop-blur-xl border border-white/15 px-4 py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center p-1 shrink-0 shadow-sm">
                          <img src="/logo.png" alt="CampusMind Logo" className="w-full h-full object-contain" />
                        </div>
                        <div className="text-left min-w-0">
                          <h4 className="font-display text-white font-bold text-sm leading-tight truncate">
                            {currentFeature.title}
                          </h4>
                          <p className="text-[11px] text-white/70 truncate">
                            CampusMind AI • Live Demo
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                        <span className="text-white text-[10px] font-bold tracking-wider">LIVE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          HOW IT WORKS — MITStudy Screenshot 2 Vertical Connected Timeline
         ============================================================ */}
      <section
        id="how-it-works"
        className="relative py-24 bg-white dark:bg-[#060b18] border-t border-slate-200/80 dark:border-white/5 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-40 mask-radial-fade" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* LEFT: Sticky Editorial Heading + Live Animated Counter */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-300 text-[11px] font-bold uppercase tracking-widest mb-5">
                Seamless Workflow
              </span>
              <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-5">
                How It Works
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed max-w-md mb-8">
                Transforming your study materials into an intelligent knowledge
                base in three simple steps.
              </p>

              {/* Big Dynamic Counter like MITStudy */}
              <div className="flex items-baseline gap-2 font-display select-none">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeStep}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-emerald-400"
                  >
                    {String(activeStep + 1).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
                <span className="text-2xl sm:text-3xl font-bold text-slate-400 dark:text-slate-500">
                  / 03
                </span>
              </div>
            </motion.div>

            {/* RIGHT: Vertical Connected Timeline Cards */}
            <div className="lg:col-span-7 flex flex-col">
              {[
                {
                  num: "01",
                  title: "Upload Securely",
                  desc: "Upload PDFs and notes. Files immediately go to your private, self-hosted vault.",
                  image: "/role-admin.jpg",
                  activeBg: "bg-[#6d4aff] border-emerald-300/80 text-white shadow-[0_20px_50px_-15px_rgba(109,74,255,0.55)]",
                },
                {
                  num: "02",
                  title: "Local Vector Index",
                  desc: "Our offline ML models automatically chunk and index your content into ChromaDB.",
                  image: "/hero-workspace.jpg",
                  activeBg: "bg-indigo-600 border-emerald-300/80 text-white shadow-[0_20px_50px_-15px_rgba(79,70,229,0.55)]",
                },
                {
                  num: "03",
                  title: "Agentic Learning",
                  desc: "Chat with the local LLM to get instant answers drawn perfectly from your vectors.",
                  image: "/how-agentic.jpg",
                  activeBg: "bg-[#13223f] border-emerald-400/90 text-white shadow-[0_20px_50px_-15px_rgba(16,185,129,0.35)]",
                },
              ].map((step, idx, arr) => {
                const isActive = idx === activeStep;
                return (
                  <React.Fragment key={step.num}>
                    <motion.div
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: idx * 0.1 }}
                      onMouseEnter={() => setActiveStep(idx)}
                      onClick={() => setActiveStep(idx)}
                      className={`group cursor-pointer rounded-3xl border-2 p-5 sm:p-6 transition-all duration-300 flex items-center justify-between gap-5 ${
                        isActive
                          ? `${step.activeBg} scale-[1.02]`
                          : "bg-slate-50/90 dark:bg-[#0d152a]/90 border-emerald-400/35 hover:border-emerald-400/80 text-slate-900 dark:text-white"
                      }`}
                    >
                      <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                        <div
                          className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center font-display text-sm font-extrabold border-2 transition-colors ${
                            isActive
                              ? "bg-white text-indigo-700 border-white"
                              : "bg-slate-900 text-white dark:bg-slate-950 border-emerald-400/50"
                          }`}
                        >
                          {step.num}
                        </div>
                        <div className="min-w-0">
                          <h3
                            className={`font-display text-xl sm:text-2xl font-extrabold mb-1.5 ${
                              isActive ? "text-white" : "text-slate-900 dark:text-white"
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p
                            className={`text-sm leading-relaxed ${
                              isActive ? "text-white/90" : "text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            {step.desc}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`hidden sm:block relative w-28 h-20 md:w-32 md:h-24 shrink-0 rounded-2xl overflow-hidden bg-[#090f24] transition-all duration-300 ${
                          isActive
                            ? "ring-2 ring-white/70 shadow-xl shadow-black/40"
                            : "ring-1 ring-emerald-400/35 shadow-md group-hover:ring-emerald-400/80"
                        }`}
                      >
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-indigo-950/25 via-transparent to-white/10" />
                      </div>
                    </motion.div>

                    {/* Vertical glowing connector between steps */}
                    {idx < arr.length - 1 && (
                      <div className="flex justify-center py-2">
                        <div className="w-[3px] h-10 rounded-full bg-gradient-to-b from-emerald-400 via-indigo-500 to-emerald-400 opacity-80" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          USER ROLES — MITS-Inspired Role-Based Platform Access
         ============================================================ */}
      <section
        id="roles"
        className="relative py-24 border-t border-slate-200/80 dark:border-white/5 bg-[#f8fafc] dark:bg-[#030712] overflow-hidden"
      >
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[22rem] bg-indigo-500/10 rounded-full blur-[130px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-300 text-[11px] font-bold uppercase tracking-widest mb-4">
              Role-Based Access
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
              User Roles
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              Dedicated workspaces tailored for every member of the CampusMind AI ecosystem.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-7 items-center">
            {/* LEFT CARD — Admin (SAR Dark Slate Card Style + Preview) */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/15 bg-white dark:bg-[#13223f]/90 hover:bg-emerald-50/90 dark:hover:bg-[#082f2e] p-7 shadow-xl dark:shadow-black/40 transition-all duration-500 hover:border-emerald-400/80 hover:shadow-[0_20px_50px_-15px_rgba(16,185,129,0.45)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-cyan-500/15 dark:from-emerald-500/25 dark:via-teal-600/20 dark:to-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/25 group-hover:bg-emerald-500 group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                    <Shield size={21} />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-800 dark:group-hover:text-emerald-100 transition-colors duration-300">
                    Admin
                  </h3>
                </div>
                <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-white/30 group-hover:ring-emerald-400/70 shadow-lg shrink-0 bg-[#f8fafc] transition-all duration-300">
                  <img src="/avatar-admin.jpg" alt="Admin" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
              </div>

              <ul className="divide-y divide-slate-200/70 dark:divide-white/10 mb-7">
                {[
                  "Manage platform users & verification",
                  "Oversee Document Vault resources",
                  "Monitor System & Security Audit logs",
                  "Review real-time analytics & metrics",
                  "Control role-based platform access",
                ].map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 py-3 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <NavLink
                  to={isLoggedIn && user?.role === "admin" ? "/admin" : "/login"}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-slate-300 dark:border-white/25 text-slate-900 dark:text-white font-semibold text-xs sm:text-sm hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all"
                >
                  {isLoggedIn && user?.role === "admin" ? "Open Console" : "Get Started"} <ArrowRight size={14} />
                </NavLink>
                <NavLink
                  to="/preview?role=admin"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 font-semibold text-xs sm:text-sm hover:bg-emerald-500/20 hover:text-emerald-600 dark:hover:text-emerald-300 transition-all"
                >
                  <Eye size={14} /> Preview
                </NavLink>
              </div>
              </div>
            </motion.div>

            {/* CENTER ELEVATED CARD — Verified Alumni (SAR Highlighted Contrast Card!) */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group relative overflow-hidden md:-translate-y-4 rounded-3xl border-2 border-indigo-200 dark:border-white/80 hover:border-indigo-400 dark:hover:border-indigo-300 bg-[#f8f9ff] dark:bg-[#faf8f4] p-8 shadow-2xl shadow-indigo-900/20 dark:shadow-[8px_8px_0px_rgba(52,211,153,0.45)] hover:shadow-[12px_12px_0px_rgba(99,102,241,0.55)] transition-all duration-500"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-100 via-violet-100/90 to-fuchsia-100/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#13223f] group-hover:bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md transition-colors duration-300">
                    <UserCheck size={21} />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900 group-hover:text-indigo-900 transition-colors duration-300">
                    Alumni
                  </h3>
                </div>
                <div className="w-24 h-24 rounded-2xl overflow-hidden ring-2 ring-indigo-200 group-hover:ring-indigo-400 shadow-lg shrink-0 bg-[#f8fafc] transition-all duration-300">
                  <img src="/avatar-alumni.jpg" alt="Alumni" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
              </div>

              <ul className="divide-y divide-slate-200 group-hover:divide-indigo-200/70 mb-7 transition-colors duration-300">
                {[
                  "Sign in with personal email address",
                  "Run AI Alumni Verification scoring",
                  "Earn Verified Alumni Badge (Score ≥ 90)",
                  "Mentor students on Alumni Network",
                  "Contribute in Community Q&A hub",
                ].map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 py-3 text-sm text-slate-700 font-medium">
                    <CheckCircle size={15} className="text-indigo-600 shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <NavLink
                  to={isLoggedIn && user?.role === "alumni" ? "/alumni" : "/login"}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#13223f] text-white font-bold text-xs sm:text-sm hover:bg-indigo-600 transition-all shadow-lg"
                >
                  {isLoggedIn && user?.role === "alumni" ? "Open Alumni Hub" : "Get Started"} <ArrowRight size={14} />
                </NavLink>
                <NavLink
                  to="/preview?role=alumni"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-full border border-indigo-200 bg-white text-indigo-700 font-bold text-xs sm:text-sm hover:bg-indigo-50 transition-all"
                >
                  <Eye size={14} /> Preview
                </NavLink>
              </div>
              </div>
            </motion.div>

            {/* RIGHT CARD — Students (MITStudy Vibrant Violet + Mint Offset Glow Style!) */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-emerald-300/60 hover:border-cyan-200/90 bg-gradient-to-br from-[#6d4aff] via-[#5b3ff5] to-[#4c2fe0] p-7 text-white shadow-[8px_8px_0px_rgba(52,211,153,0.45)] hover:shadow-[12px_12px_0px_rgba(56,189,248,0.65)] transition-all duration-500"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-slate-950/35 ring-1 ring-white/25 group-hover:bg-white group-hover:text-teal-700 text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                    <GraduationCap size={22} />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    Students
                  </h3>
                </div>
                <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-white/40 group-hover:ring-white/80 shadow-lg shrink-0 bg-[#f8fafc] transition-all duration-300">
                  <img src="/avatar-student.jpg" alt="Students" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
              </div>

              <ul className="divide-y divide-white/15 mb-7">
                {[
                  "AI Study Tutor & Local Vector RAG",
                  "Resume AI & ATS score analysis",
                  "FAANG Mock Interviews & Planner",
                  "Live Jobs, Hackathons & Peer Match",
                  "Track progress on Syllabus Tracker",
                ].map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 py-3 text-sm text-white/95 font-medium">
                    <CheckCircle size={15} className="text-emerald-300 shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <NavLink
                  to={isLoggedIn && user?.role === "student" ? "/dashboard" : "/login"}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-slate-950 text-white font-semibold text-xs sm:text-sm hover:bg-white hover:text-indigo-700 transition-all shadow-lg"
                >
                  {isLoggedIn && user?.role === "student" ? "Open Dashboard" : "Get Started"} <ArrowRight size={14} />
                </NavLink>
                <NavLink
                  to="/preview?role=student"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-white/15 border border-white/25 text-white font-semibold text-xs sm:text-sm hover:bg-white/25 transition-all"
                >
                  <Eye size={14} /> Preview
                </NavLink>
              </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ — Split Editorial Layout
         ============================================================ */}
      <section
        id="faq"
        className="py-24 border-t border-slate-200/80 dark:border-white/5 bg-[#f8fafc] dark:bg-[#030712] relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4 lg:sticky lg:top-28"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                Common questions about CampusMind AI.
              </p>
            </motion.div>

            <div className="lg:col-span-8 space-y-4">
              {[
                {
                  q: "Is my data sent to OpenAI or ChatGPT?",
                  a: "NO. CampusMind AI operates on a strictly 100% Local Agentic ML foundation. We use sovereign locally-hosted models (like Ollama and HuggingFace vectors). Your data never touches a 3rd party API.",
                },
                {
                  q: "How do the Mock Interviews work?",
                  a: "Our AI assumes the role of a strict FAANG/MNC Senior Engineer. It expects deep domain knowledge, code optimization, and highly specific algorithm logic in a real-time voice setting.",
                },
                {
                  q: "Is the job/hackathon data real?",
                  a: "Yes. Our platform uses live scrapers to aggregate the newest tech opportunities and hackathons globally, right as they are posted on sites like Unstop or Internshala.",
                },
                {
                  q: "How does the AI Study RAG work?",
                  a: "When you upload a PDF, we locally vectorize the data into ChromaDB. When you chat, our Agentic Engine accesses those EXACT mathematical vectors to guarantee zero hallucinations.",
                },
              ].map((faq, i) => (
                <motion.details
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group relative bg-white dark:bg-white/5 rounded-2xl border border-slate-200/80 dark:border-white/10 overflow-hidden transition-all duration-200 open:border-indigo-500/40 dark:open:bg-[#0b132b]"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 p-6 font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white transition-colors list-none select-none">
                    <span>{faq.q}</span>
                    <span className="flex-shrink-0 w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-300 group-open:bg-indigo-600 group-open:text-white group-open:border-indigo-600 transition-all">
                      <ChevronDown size={18} className="transition-transform duration-300 group-open:rotate-180" />
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/60 dark:border-white/5 pt-4 text-sm sm:text-base">
                    {faq.a}
                  </div>
                </motion.details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FINAL CTA — Floating Conic-Glow Aurora Showcase Card
         ============================================================ */}
      <section className="py-20 bg-[#f8fafc] dark:bg-[#030712] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-6xl mx-auto rounded-[2.5rem] p-[2px] overflow-hidden shadow-2xl shadow-indigo-900/25"
        >
          <div className="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,#38bdf8_90deg,#6366f1_180deg,#e879f9_270deg,transparent_360deg)] animate-spin-conic opacity-75" />
          <div className="relative rounded-[2.4rem] bg-gradient-to-br from-[#070d1f] via-[#131942] to-[#0a0f29] px-6 py-20 sm:px-12 text-center overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-20" />
            <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-sky-500/25 rounded-full blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 bg-fuchsia-500/25 rounded-full blur-[120px]" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 text-white leading-tight">
                Ready to Transform Your Academic Journey?
              </h2>
              <p className="text-blue-100/85 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                Join students worldwide. Pay once, unlock unlimited AI. Experience
                the power of AI-driven education today.
              </p>
              {isLoggedIn ? (
                <NavLink
                  to={user?.role === "admin" ? "/admin" : "/dashboard"}
                  className="group inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl bg-white text-slate-950 font-extrabold text-base hover:bg-sky-50 transition-all shadow-2xl hover:scale-105"
                >
                  {user?.role === "admin" ? "Admin Console" : "Go to Dashboard"}{" "}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </NavLink>
              ) : (
                <NavLink
                  to="/login"
                  className="group inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl bg-white text-slate-950 font-extrabold text-base hover:bg-sky-50 transition-all shadow-2xl hover:scale-105"
                >
                  Get Started Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </NavLink>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
