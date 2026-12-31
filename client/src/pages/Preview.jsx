import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  UserCheck,
  Shield,
  MessageSquare,
  FileText,
  Calendar,
  Briefcase,
  Code2,
  Users,
  BookOpen,
  Database,
  Activity,
  Award,
  CheckCircle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const roleTabs = [
  { id: 'student', label: 'Student View', icon: GraduationCap, pill: 'from-[#6d4aff] to-indigo-600' },
  { id: 'alumni', label: 'Alumni View', icon: UserCheck, pill: 'from-purple-600 to-fuchsia-600' },
  { id: 'admin', label: 'Admin View', icon: Shield, pill: 'from-emerald-500 to-teal-600' },
];

const roleData = {
  student: {
    title: 'Student Dashboard',
    subtitle: 'Designed for seamless learning, career prep, and resource access',
    icon: GraduationCap,
    portalLabel: 'Student Portal',
    frameClass: 'border-indigo-500/80 shadow-[8px_8px_0px_rgba(99,102,241,0.45)]',
    tabRing: 'border-indigo-500/60',
    features: [
      { icon: MessageSquare, title: 'AI Study Tutor', desc: 'Grounded RAG answers directly from your uploaded PDFs.' },
      { icon: FileText, title: 'Resume AI', desc: 'Beat ATS filters with smart resume gap analysis.' },
      { icon: Calendar, title: 'Study Planner', desc: 'Organize exams and weekly learning roadmaps.' },
      { icon: BookOpen, title: 'Syllabus Tracker', desc: 'Track subject-wise progress in real time.' },
    ],
    stats: [
      { value: 'RAG', label: 'AI Study Chat', bg: 'bg-indigo-950/80 border-indigo-400/20' },
      { value: 'ATS', label: 'Resume Scans', bg: 'bg-purple-950/70 border-purple-400/20' },
    ],
    image: '/platform.png',
    rows: [
      { icon: FileText, title: 'OS Unit 3 Notes', meta: 'PDF Vault • Vector Indexed', action: 'Open' },
      { icon: Briefcase, title: 'Live Internships & Jobs', meta: 'Real-time Scrapers • Active', action: 'Explore' },
      { icon: Code2, title: 'AI Mock Interview', meta: 'FAANG Systems Design', action: 'Start' },
    ],
  },
  alumni: {
    title: 'Alumni Dashboard',
    subtitle: 'AI-verified mentorship hub connecting graduates with students',
    icon: UserCheck,
    portalLabel: 'Alumni Portal',
    frameClass: 'border-fuchsia-500/80 shadow-[8px_8px_0px_rgba(217,70,239,0.4)]',
    tabRing: 'border-fuchsia-500/60',
    features: [
      { icon: CheckCircle, title: 'AI Verification', desc: 'Automated trust scoring via resume & LinkedIn signals.' },
      { icon: Award, title: 'Verified Badge', desc: 'Earn Trusted Alumni Badge with Trust Score ≥ 90.' },
      { icon: Users, title: 'Network Map', desc: 'Connect with peers and students across companies.' },
      { icon: MessageSquare, title: 'Community Q&A', desc: 'Mentor students and build campus reputation.' },
    ],
    stats: [
      { value: '≥ 90', label: 'Trust Score', bg: 'bg-purple-950/80 border-purple-400/20' },
      { value: 'Live', label: 'Network Map', bg: 'bg-indigo-950/70 border-indigo-400/20' },
    ],
    image: '/role-alumni.jpg',
    rows: [
      { icon: UserCheck, title: 'Run AI Verification', meta: 'Resume + LinkedIn Check', action: 'Verify' },
      { icon: Users, title: 'Alumni Mentorship Hub', meta: 'Guide Final Year Students', action: 'Connect' },
      { icon: Award, title: 'Community Q&A', meta: 'Answer Technical Doubts', action: 'Reply' },
    ],
  },
  admin: {
    title: 'Admin Console',
    subtitle: 'Governance dashboard for vault management, audits, and moderation',
    icon: Shield,
    portalLabel: 'Admin Console',
    frameClass: 'border-emerald-400/80 shadow-[8px_8px_0px_rgba(52,211,153,0.45)]',
    tabRing: 'border-emerald-400/60',
    features: [
      { icon: Activity, title: 'Console Overview', desc: 'Monitor students, verified alumni, and system metrics.' },
      { icon: Database, title: 'Document Vault', desc: 'Upload, organize, and manage indexed study files.' },
      { icon: Clock, title: 'Audit Logs', desc: 'Track security events and platform integrity.' },
      { icon: Shield, title: 'Access Control', desc: 'Moderate student and alumni verification requests.' },
    ],
    stats: [
      { value: 'Live', label: 'System Status', bg: 'bg-emerald-950/80 border-emerald-400/20' },
      { value: 'RBAC', label: 'Security Audit', bg: 'bg-teal-950/70 border-teal-400/20' },
    ],
    image: '/role-admin.jpg',
    rows: [
      { icon: Activity, title: 'Platform Analytics', meta: 'Students & Alumni Overview', action: 'View' },
      { icon: Database, title: 'Document Vault', meta: 'Manage Shared PDFs', action: 'Manage' },
      { icon: Shield, title: 'Security Audit Logs', meta: 'Auth & Role Activity', action: 'Inspect' },
    ],
  },
};

const Preview = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRole = ['student', 'alumni', 'admin'].includes(searchParams.get('role'))
    ? searchParams.get('role')
    : 'student';
  const [activeRole, setActiveRole] = useState(initialRole);

  useEffect(() => {
    const paramRole = searchParams.get('role');
    if (['student', 'alumni', 'admin'].includes(paramRole)) {
      setActiveRole(paramRole);
    }
  }, [searchParams]);

  const handleSelectRole = (id) => {
    setActiveRole(id);
    setSearchParams({ role: id }, { replace: true });
  };

  const data = roleData[activeRole];
  const HeaderIcon = data.icon;

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white font-sans relative overflow-x-clip">
      <Navbar />

      <main className="relative pt-28 pb-20 lg:pt-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-grid-pattern mask-radial-fade opacity-60" />
        <div className="pointer-events-none absolute top-20 left-1/4 w-96 h-96 bg-indigo-500/15 rounded-full blur-[130px]" />
        <div className="pointer-events-none absolute top-40 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[130px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header (Screenshot 3!) */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              Dashboard Preview
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Explore student, alumni, and admin dashboards to see the complete platform experience
            </p>
          </div>

          {/* Role Switcher Pill Bar (Border aligned with active tab!) */}
          <div className="flex justify-center">
            <div className={`inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-white/90 dark:bg-[#070d1f] border shadow-lg backdrop-blur-xl transition-colors duration-300 ${data.tabRing}`}>
              {roleTabs.map((r) => {
                const isActive = activeRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleSelectRole(r.id)}
                    className={`relative px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all ${
                      isActive ? 'text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="previewRolePill"
                        className={`absolute inset-0 rounded-full bg-gradient-to-r ${r.pill}`}
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <r.icon size={16} className="relative z-10" />
                    <span className="relative z-10">{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split Dashboard Preview — Left Details (2x2) + Right Tilted Mockup (EXACT Screenshot 3!) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              {/* LEFT: Role Heading + 2×2 Feature Cards */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full border border-indigo-400/40 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
                      <HeaderIcon size={20} />
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold">{data.title}</h2>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                    {data.subtitle}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {data.features.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-2xl border border-slate-200/80 dark:border-white/15 bg-white dark:bg-[#0b1120] p-4 flex items-start gap-3.5 hover:border-indigo-400/60 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
                        <feat.icon size={18} />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold">{feat.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: Compact Original Role Dashboard UI Preview Fitted & Color-Aligned */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className={`w-full max-w-lg rounded-3xl border-2 bg-[#0d1226] text-white p-4 sm:p-5 transform lg:rotate-1 hover:rotate-0 transition-all duration-500 ${data.frameClass}`}>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-white p-1">
                        <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                      </div>
                      <span className="font-display text-sm font-extrabold">CampusMind AI</span>
                    </div>
                    <span className="px-3 py-0.5 rounded-full border border-white/25 text-[11px] font-bold bg-white/5">
                      {data.portalLabel}
                    </span>
                  </div>

                  {/* Mini KPI Row */}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    {data.stats.map((s) => (
                      <div key={s.label} className={`rounded-2xl border p-3.5 ${s.bg}`}>
                        <p className="font-display text-2xl font-extrabold leading-none">{s.value}</p>
                        <p className="text-[11px] text-slate-300 mt-1 font-medium">{s.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Live-Style Dashboard Module Rows */}
                  <div className="space-y-2">
                    {data.rows.map((row) => (
                      <div
                        key={row.title}
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0">
                            <row.icon size={14} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-xs truncate">{row.title}</p>
                            <p className="text-[10px] text-slate-400 truncate">{row.meta}</p>
                          </div>
                        </div>
                        <Link
                          to="/login"
                          className="shrink-0 px-3 py-1 rounded-full bg-white/10 hover:bg-indigo-600 text-white text-[10px] font-bold transition-colors"
                        >
                          {row.action}
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom CTA */}
          <div className="text-center pt-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold shadow-xl shadow-indigo-500/25 hover:scale-105 transition-transform"
            >
              Sign In to Access Your Dashboard <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Preview;
