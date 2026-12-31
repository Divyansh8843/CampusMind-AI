import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Github,
  Linkedin,
  Mail,
  Globe,
  Code2,
  ShieldCheck,
  ExternalLink,
  GraduationCap,
  Terminal,
  Briefcase,
  Award,
  Rocket,
  Calendar,
  MapPin,
  Brain,
  Map,
  HeartPulse,
  Wallet,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Real project logo renderer with crisp container & icon fallback
const ProjectLogo = ({ logo, alt, FallbackIcon, iconBg, large = false }) => {
  const [imgError, setImgError] = useState(false);
  const sizeClass = large ? 'w-12 h-12' : 'w-11 h-11';
  if (logo && !imgError) {
    return (
      <div
        className={`${sizeClass} rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-white/15 p-1.5 flex items-center justify-center shrink-0 shadow-sm overflow-hidden transition-transform duration-300 group-hover:scale-110`}
      >
        <img
          src={logo}
          alt={alt}
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }
  return (
    <div
      className={`${sizeClass} rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${iconBg}`}
    >
      <FallbackIcon size={large ? 23 : 20} />
    </div>
  );
};

// Underlined Section Heading matching Image 2 (sleek short gold/indigo accent bar)
const UnderlinedTitle = ({ children, small = false }) => (
  <div className="inline-block">
    <h2
      className={`font-display ${
        small ? 'text-2xl' : 'text-3xl'
      } font-extrabold tracking-tight text-slate-900 dark:text-white`}
    >
      {children}
    </h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="origin-left h-[3px] w-16 mt-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500"
    />
  </div>
);

// Left-Edge Tree/Timeline Spine Branch pointing horizontally with an arrow into a Section Title
const TimelineBranch = ({ isLast = false, children }) => (
  <div className="relative pl-11 sm:pl-14">
    {/* Continuous Left Vertical Spine Line running all the way through the end of Featured Projects */}
    <div className="pointer-events-none absolute left-[11px] sm:left-[13px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-sky-400/80 via-indigo-500/80 to-purple-500/80" />

    {/* Horizontal Branch Arrow starting cleanly behind the node dot & pointing with space before the title */}
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="origin-left pointer-events-none absolute left-[12px] sm:left-[14px] top-[20px] w-7 sm:w-9 flex items-center z-0"
    >
      <div className="h-[2px] flex-1 bg-gradient-to-r from-indigo-500 to-sky-400" />
      <span className="w-0 h-0 border-y-[4.5px] border-y-transparent border-l-[6px] border-l-sky-400 shrink-0" />
    </motion.div>

    {/* Glowing Node Dot centered precisely over the horizontal arrow */}
    <motion.span
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="pointer-events-none absolute left-[6px] sm:left-[8px] top-[18.5px] w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-[#f8fafc] dark:ring-[#030712] shadow-[0_0_12px_rgba(99,102,241,0.85)] z-10"
    />

    {/* Subtle end cap dot at the bottom of the final section */}
    {isLast && (
      <span className="pointer-events-none absolute left-[8px] sm:left-[10px] bottom-0 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.9)]" />
    )}

    {children}
  </div>
);

const quickStats = [
  { label: 'B.Tech CGPA', value: '8.47 / 10', icon: GraduationCap, color: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 ring-sky-500/20' },
  { label: 'DSA Problems', value: '650+', icon: Code2, color: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 ring-violet-500/20' },
  { label: 'Internships', value: '2', icon: Briefcase, color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 ring-emerald-500/20' },
  { label: 'Projects', value: '5', icon: Rocket, color: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 ring-amber-500/20' },
];

const workExperience = [
  {
    company: 'Gravit InfoSystems',
    role: 'AI/ML Developer Intern',
    period: 'Jul 2026 – Aug 2026',
    location: 'Gwalior, India',
    accent: 'from-violet-500 to-indigo-600',
    summary: 'Built agentic AI workflows & ChromaDB RAG pipelines using Python, LangChain, and LangGraph with LLM evaluation.',
  },
  {
    company: 'Blink Tech',
    role: 'Full Stack Developer Intern',
    period: 'Feb 2026 – May 2026',
    location: 'Remote',
    accent: 'from-sky-500 to-cyan-600',
    summary: 'Delivered React/Node.js REST features, JWT/OAuth auth, PostgreSQL/MongoDB schemas, and GitHub Actions CI/CD.',
  },
];

const featuredProjects = [
  {
    title: 'CampusMind AI',
    subtitle: 'Intelligent Academic & Career Platform',
    desc: 'Three-tier full-stack + AI microservice platform with LangChain/ChromaDB RAG study chat, WebRTC rooms, AI resume analyzer, mock interviews, and Redis caching.',
    tags: ['React 18', 'Node.js', 'FastAPI', 'ChromaDB', 'Redis'],
    logo: '/logo.png',
    icon: Brain,
    iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    liveTo: '/',
    githubUrl: 'https://github.com/Divyansh8843',
  },
  {
    title: 'NagrikSetu',
    subtitle: 'Civic Issue Reporting System (SIH)',
    desc: 'Community civic grievance platform with JWT admin workflows, geo-tagged photo reporting, Socket.io live status alerts, and interactive Mapbox GL JS issue maps.',
    tags: ['React 18', 'TypeScript', 'Node.js', 'MongoDB', 'Mapbox'],
    logo: 'https://nagriksetusih.vercel.app/logo.png',
    icon: Map,
    iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    liveUrl: 'https://nagriksetusih.vercel.app/',
    githubUrl: 'https://github.com/Divyansh8843',
  },
];

const secondaryProjects = [
  {
    title: 'AISpire',
    subtitle: 'Intelligent Career Platform',
    desc: 'AI-powered career guidance workspace featuring interactive skill mapping, personalized roadmaps, ATS resume optimization, and mock interview preparation.',
    tags: ['React', 'Next.js', 'AI / LLM', 'Tailwind'],
    logo: '/logo-aispire.png',
    icon: Sparkles,
    iconBg: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
    accent: 'from-sky-500 via-violet-500 to-purple-500',
    liveUrl: 'https://ai-spire-career.vercel.app/',
    githubUrl: 'https://github.com/Divyansh8843',
  },
  {
    title: 'JeevanRakhsak',
    subtitle: 'Emergency Response & Road Safety',
    desc: 'Safety ecosystem designed for faster emergency response with instant distress alerts, live tracking & navigation, and community first-aid coordination.',
    tags: ['React', 'Node.js', 'Real-Time', 'Maps'],
    logo: 'https://jeevan-rakshak-official.vercel.app/logo.png',
    icon: HeartPulse,
    iconBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    accent: 'from-rose-500 via-orange-500 to-amber-500',
    liveUrl: 'https://jeevan-rakshak-official.vercel.app/',
    githubUrl: 'https://github.com/Divyansh8843',
  },
  {
    title: 'FinTrack',
    subtitle: 'Personal Finance Tracker',
    desc: 'Clean finance & expense tracker with categorized transaction logging, real-time balance overview, spending visual analytics, and responsive dashboard UI.',
    tags: ['React', 'Node.js', 'Analytics', 'Tailwind'],
    logo: 'https://fintrack-ten-omega.vercel.app/_next/image?url=%2Flogo.png&w=96&q=75',
    icon: Wallet,
    iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    accent: 'from-emerald-500 via-teal-500 to-sky-500',
    liveUrl: 'https://fintrack-ten-omega.vercel.app/',
    githubUrl: 'https://github.com/Divyansh8843',
  },
];

const Developer = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white font-sans transition-colors duration-300 relative overflow-x-clip">
      <Navbar />

      <main className="relative pt-28 pb-20 lg:pt-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-grid-pattern mask-radial-fade opacity-60" />
        <div className="pointer-events-none absolute top-20 left-1/4 w-96 h-96 bg-blue-500/15 dark:bg-blue-600/20 rounded-full blur-[130px]" />
        <div className="pointer-events-none absolute top-44 right-1/4 w-96 h-96 bg-purple-500/15 dark:bg-violet-600/20 rounded-full blur-[130px]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-5"
            >
              <Terminal size={13} /> Meet the Developer
            </motion.div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Behind{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500 animate-text-shimmer">
                  CampusMind AI
                </span>
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed"
            >
              Full-stack software &amp; AI/ML engineer building scalable, privacy-first intelligent platforms.
            </motion.p>
          </div>

          {/* Hero Profile Card */}
          <section className="relative rounded-[2rem] p-[1.5px] overflow-hidden shadow-2xl shadow-slate-900/10 dark:shadow-black/60">
            <div className="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,#38bdf8_90deg,#818cf8_180deg,#e879f9_270deg,transparent_360deg)] animate-spin-conic opacity-75" />
            <div className="relative rounded-[30.5px] bg-white/95 dark:bg-[#070d1f]/95 backdrop-blur-xl p-7 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center overflow-hidden">
              <div className="lg:col-span-4 flex justify-center lg:justify-start">
                <motion.div
                  initial={{ clipPath: 'inset(0% 0% 100% 0% round 1.5rem)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0% round 1.5rem)' }}
                  transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-56 h-56 sm:w-60 sm:h-60 rounded-3xl overflow-hidden ring-4 ring-white dark:ring-white/10 shadow-2xl group"
                >
                  <motion.img
                    src="/Divyansh.jpg"
                    alt="Divyansh Agrawal"
                    initial={{ scale: 1.14 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>
              </div>

              <div className="lg:col-span-8 text-center lg:text-left space-y-4 relative z-10">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-sky-300 text-xs font-bold uppercase tracking-wider">
                    <Globe size={12} /> Developer
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-300 text-xs font-semibold">
                    <GraduationCap size={13} /> MITS Gwalior · 2023 – 2027
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                    <ShieldCheck size={13} /> B.Tech CSE
                  </span>
                </div>

                <div className="overflow-hidden">
                  <motion.h2
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                  >
                    Divyansh Agrawal
                  </motion.h2>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-slate-600 dark:text-slate-300 leading-relaxed text-base max-w-2xl mx-auto lg:mx-0"
                >
                  Crafted with passion to revolutionize the academic experience using Agentic AI. Built for the future of education.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1"
                >
                  <a
                    href="https://divyansh8843.github.io/Portfolio-Website/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    <Globe size={16} /> Portfolio
                  </a>
                  <a
                    href="https://github.com/Divyansh8843"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-semibold text-sm hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-950 hover:-translate-y-0.5 transition-all"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/divyansh-agrawal-4556a0299"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-semibold text-sm hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] hover:-translate-y-0.5 transition-all"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                  <a
                    href="mailto:divyanshagrawal8843@gmail.com"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-semibold text-sm hover:bg-rose-500 hover:text-white hover:border-rose-500 hover:-translate-y-0.5 transition-all"
                  >
                    <Mail size={16} /> Email
                  </a>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Compact Resume Stats Bar */}
          <motion.div
            id="stats"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="scroll-mt-24 rounded-3xl p-[1px] bg-gradient-to-r from-sky-500/35 via-indigo-500/30 to-purple-500/35 shadow-xl"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-x divide-slate-200/80 dark:divide-white/10 lg:divide-y-0 rounded-[23px] bg-white/95 dark:bg-[#070d1f]/95 backdrop-blur-xl overflow-hidden">
              {quickStats.map((s) => (
                <div key={s.label} className="group flex items-center gap-4 px-5 py-5 sm:px-7 hover:bg-slate-50/80 dark:hover:bg-white/[0.04] transition-colors">
                  <div className={`w-11 h-11 shrink-0 rounded-2xl ring-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${s.color}`}>
                    <s.icon size={20} />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-white leading-none">{s.value}</p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Left-Side Vertical Border Spine with Horizontal Branch Arrows: Education → Experience → Featured Projects */}
          <div className="flex flex-col">
            {/* Branch 1: Education & Achievements */}
            <TimelineBranch>
              <section id="education" className="scroll-mt-24 pb-14 space-y-6">
                <div className="pt-1">
                  <UnderlinedTitle>Education &amp; Achievements</UnderlinedTitle>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -4 }}
                    className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#070d1f] p-7 shadow-card-light dark:shadow-card-dark hover:border-sky-400/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                          <GraduationCap size={20} />
                        </div>
                        <h3 className="font-display text-xl font-extrabold">Education</h3>
                      </div>
                      <h4 className="font-display text-lg font-bold">Madhav Institute of Technology and Science, Gwalior</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">B.Tech, Computer Science and Engineering</p>
                    </div>
                    <div className="flex items-center justify-between pt-5 mt-5 border-t border-slate-200/70 dark:border-white/10 text-sm font-semibold">
                      <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400"><Calendar size={14} /> 2023 – 2027</span>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20">CGPA: 8.47 / 10</span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 }}
                    whileHover={{ y: -4 }}
                    className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#070d1f] p-7 shadow-card-light dark:shadow-card-dark hover:border-amber-400/50 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                        <Award size={20} />
                      </div>
                      <h3 className="font-display text-xl font-extrabold">Achievements &amp; Certifications</h3>
                    </div>
                    <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                      <li className="flex items-start gap-2.5"><span className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 shrink-0" /><span><strong>Academic Excellence:</strong> 8.47 / 10 CGPA in B.Tech CSE.</span></li>
                      <li className="flex items-start gap-2.5"><span className="mt-1.5 w-2 h-2 rounded-full bg-purple-500 shrink-0" /><span><strong>Competitive Programming:</strong> 650+ DSA problems on LeetCode &amp; GeeksforGeeks.</span></li>
                      <li className="flex items-start gap-2.5"><span className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0" /><span><strong>Certification:</strong> AWS Educate – Introduction to Cloud 101 Badge.</span></li>
                    </ul>
                  </motion.div>
                </div>
              </section>
            </TimelineBranch>

            {/* Branch 2: Work Experience */}
            <TimelineBranch>
              <section id="experience" className="scroll-mt-24 pb-14 space-y-6">
                <div className="pt-1">
                  <UnderlinedTitle>Work Experience</UnderlinedTitle>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  {workExperience.map((exp, idx) => (
                    <motion.div
                      key={exp.company}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.08 }}
                      whileHover={{ y: -5, scale: 1.01 }}
                      className="group relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#070d1f] p-5 shadow-card-light dark:shadow-card-dark hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
                    >
                      <div className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${exp.accent} opacity-0 group-hover:opacity-100 transition-opacity`} />
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exp.accent} text-white flex items-center justify-center shrink-0`}>
                            <Briefcase size={18} />
                          </div>
                          <div>
                            <h3 className="font-display text-lg font-extrabold leading-tight">{exp.company}</h3>
                            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{exp.role}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-3">
                        <span className="inline-flex items-center gap-1"><Calendar size={11} /> {exp.period}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1"><MapPin size={11} /> {exp.location}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{exp.summary}</p>
                    </motion.div>
                  ))}
                </div>
              </section>
            </TimelineBranch>

            {/* Branch 3: Featured Projects (Terminates spine neatly) */}
            <TimelineBranch isLast>
              <section id="projects" className="scroll-mt-24 space-y-6">
                <div className="pt-1">
                  <UnderlinedTitle>Featured Projects</UnderlinedTitle>
                </div>

                {/* Top Row: 2 Featured Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                  {featuredProjects.map((proj, idx) => (
                    <motion.div
                      key={proj.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.08 }}
                      whileHover={{ y: -6, scale: 1.015 }}
                      className="group relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#070d1f] p-7 shadow-card-light dark:shadow-card-dark flex flex-col justify-between hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/15 transition-all duration-300"
                    >
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3.5">
                            <ProjectLogo
                              logo={proj.logo}
                              alt={`${proj.title} logo`}
                              FallbackIcon={proj.icon}
                              iconBg={proj.iconBg}
                              large
                            />
                            <div>
                              <h3 className="font-display text-xl font-extrabold">{proj.title}</h3>
                              <p className="text-xs font-semibold text-indigo-600 dark:text-sky-400">{proj.subtitle}</p>
                            </div>
                          </div>
                          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300 shrink-0">
                            Featured
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">{proj.desc}</p>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {proj.tags.map((t) => (
                            <span key={t} className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2.5 pt-4 border-t border-slate-200/70 dark:border-white/10">
                        {proj.liveTo ? (
                          <Link to={proj.liveTo} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-colors">
                            <ExternalLink size={13} /> Live
                          </Link>
                        ) : (
                          <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-colors">
                            <ExternalLink size={13} /> Live
                          </a>
                        )}
                        <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 dark:border-white/15 text-xs font-bold hover:border-indigo-500/40 transition-colors">
                          <Github size={13} /> Code
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom Row: 3 Cards (AISpire, JeevanRakhsak, FinTrack) with Full Hover Effects & Real Logos! */}
                <div className="grid md:grid-cols-3 gap-6">
                  {secondaryProjects.map((proj, idx) => (
                    <motion.div
                      key={proj.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.08 }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className="group relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#070d1f] p-6 shadow-card-light dark:shadow-card-dark flex flex-col justify-between hover:border-indigo-500/55 hover:shadow-2xl hover:shadow-indigo-500/15 transition-all duration-300"
                    >
                      <div className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${proj.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <ProjectLogo
                            logo={proj.logo}
                            alt={`${proj.title} logo`}
                            FallbackIcon={proj.icon}
                            iconBg={proj.iconBg}
                          />
                          <div>
                            <h3 className="font-display text-lg font-extrabold leading-tight">{proj.title}</h3>
                            <p className="text-[11px] font-semibold text-indigo-600 dark:text-sky-400">{proj.subtitle}</p>
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{proj.desc}</p>
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {proj.tags.map((t) => (
                            <span key={t} className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200/70 dark:border-white/10">
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-colors">
                          <ExternalLink size={12} /> Live
                        </a>
                        <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-white/15 text-xs font-bold hover:border-indigo-500/40 transition-colors">
                          <Github size={12} /> Code
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </TimelineBranch>
          </div>

          {/* Contact CTA Card */}
          <div id="contact" className="scroll-mt-24 rounded-3xl p-[1px] bg-gradient-to-r from-sky-500/40 via-indigo-500/40 to-purple-500/40">
            <div className="rounded-[23px] bg-white dark:bg-[#070d1f] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <UnderlinedTitle small>Let&apos;s Connect &amp; Build Together</UnderlinedTitle>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mt-3">
                  Feedback, collaboration ideas, or opportunities? Reach out directly via email or social profiles.
                </p>
              </div>
              <a
                href="mailto:divyanshagrawal8843@gmail.com"
                className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-bold text-sm hover:scale-105 transition-transform shadow-lg"
              >
                <Mail size={18} /> Email Me
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Developer;
