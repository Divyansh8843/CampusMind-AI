import React, { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  ArrowRight,
  ChevronRight,
  GraduationCap,
  UserCheck,
  Shield,
  CheckCircle,
  MessageSquare,
  FileText,
  Mic,
  Briefcase,
  Code2,
  Database,
  Activity,
  Users,
  Search,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScatteredToOneSystem from '../components/ScatteredToOneSystem';

const systemFeatures = [
  {
    id: 'rag',
    title: 'Local Generative RAG',
    desc: 'Upload PDFs and syllabus notes directly into ChromaDB vectors for accurate, citation-grounded answers without external API leaks.',
    badge: 'RAG Studio',
  },
  {
    id: 'interview',
    title: 'AI Mock Interviews',
    desc: 'Practice rigorous FAANG-style technical and systems-design interviews with real-time AI evaluation and feedback.',
    badge: 'Voice AI',
  },
  {
    id: 'alumni',
    title: 'Verified Alumni Network',
    desc: 'Automated AI trust scoring verifies graduates via resume intelligence and LinkedIn signals for authentic mentorship.',
    badge: 'Trust Score',
  },
  {
    id: 'career',
    title: 'Live Jobs & Hackathons',
    desc: 'Real-time scrapers aggregate the newest internships, jobs, and coding competitions into one searchable student hub.',
    badge: 'Live Feed',
  },
  {
    id: 'security',
    title: 'Role-Based Governance',
    desc: 'Dedicated dashboards for Students, Verified Alumni, and Admins backed by domain checks, Turnstile, and Audit Logs.',
    badge: 'Security',
  },
];

// Real crisp UI Snapshot views rendered inside the System Features laptop screen
const FeatureSnapshot = ({ id }) => {
  if (id === 'rag') {
    return (
      <div className="w-full h-full bg-white text-slate-900 p-4 sm:p-5 flex flex-col justify-between text-left font-sans">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="" className="w-5 h-5 object-contain" />
            <span className="font-bold text-xs sm:text-sm text-slate-900">CampusMind RAG Chat</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">ChromaDB Synced</span>
        </div>
        <div className="flex-1 py-3 space-y-2.5 overflow-hidden">
          <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm bg-indigo-600 text-white px-3.5 py-2 text-[11px] sm:text-xs">
            Summarize Unit 3 Operating Systems notes for mid-sem revision.
          </div>
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-100 border border-slate-200 px-3.5 py-2.5 text-[11px] sm:text-xs text-slate-700 space-y-1">
            <p className="font-semibold text-indigo-700 flex items-center gap-1"><MessageSquare size={12} /> Grounded from OS_Unit3.pdf</p>
            <p>• Process scheduling: FCFS, SJF, Round Robin &amp; Priority queues.</p>
            <p>• Deadlock prevention, Banker&apos;s algorithm &amp; safe state checks.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-400">
          <FileText size={13} className="text-indigo-500" /> Ask from your uploaded PDFs...
        </div>
      </div>
    );
  }

  if (id === 'interview') {
    return (
      <div className="w-full h-full bg-slate-950 text-white p-4 sm:p-5 flex flex-col justify-between text-left">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-bold text-xs sm:text-sm flex items-center gap-2"><Mic size={14} className="text-fuchsia-400" /> FAANG Mock Interview</span>
          <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" /> LIVE</span>
        </div>
        <div className="grid grid-cols-2 gap-3 my-3 flex-1">
          <div className="rounded-2xl bg-slate-900 border border-white/10 p-3 flex flex-col items-center justify-center">
            <img src="/ai-interviewer.png" alt="AI Interviewer" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-2 ring-indigo-400/60 mb-2" />
            <p className="text-[11px] font-bold">Senior AI Engineer</p>
            <p className="text-[9px] text-slate-400">System Design Round</p>
          </div>
          <div className="rounded-2xl bg-indigo-950/60 border border-indigo-400/25 p-3 flex flex-col justify-center space-y-2">
            <p className="text-[10px] uppercase font-bold text-sky-300">Live Prompt</p>
            <p className="text-[11px] sm:text-xs leading-relaxed text-slate-200">
              How would you design a Redis caching layer to rate-limit AI inference calls across pods?
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-2.5">
          <span>Evaluation: Real-time scoring</span>
          <span className="text-emerald-400 font-bold">Voice + Transcript</span>
        </div>
      </div>
    );
  }

  if (id === 'alumni') {
    return (
      <div className="w-full h-full bg-white text-slate-900 p-4 sm:p-5 flex flex-col justify-between text-left">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="font-bold text-xs sm:text-sm flex items-center gap-2"><Users size={14} className="text-purple-600" /> Verified Alumni Hub</span>
          <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px] font-bold">AI Trust Verified</span>
        </div>
        <div className="grid grid-cols-2 gap-3 my-3 flex-1">
          <div className="rounded-2xl bg-purple-50 border border-purple-200 p-3.5 space-y-2">
            <div className="flex items-center gap-2.5">
              <img src="/avatar-alumni.jpg" alt="Alumni" className="w-10 h-10 rounded-xl object-cover" />
              <div>
                <p className="text-xs font-bold">Alumni Mentor</p>
                <p className="text-[10px] text-purple-700 font-semibold">Trust Score ≥ 90</p>
              </div>
            </div>
            <p className="text-[10px] text-slate-600 leading-relaxed">Resume &amp; LinkedIn signals verified automatically for safe student mentorship.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 flex flex-col justify-between">
            <p className="text-[10px] uppercase font-bold text-slate-500">Verification Flow</p>
            <ul className="space-y-1.5 text-[10px] text-slate-700">
              <li className="flex items-center gap-1.5"><CheckCircle size={12} className="text-emerald-500" /> Google OAuth sign-in</li>
              <li className="flex items-center gap-1.5"><CheckCircle size={12} className="text-emerald-500" /> Resume intelligence check</li>
              <li className="flex items-center gap-1.5"><CheckCircle size={12} className="text-emerald-500" /> Verified badge unlocked</li>
            </ul>
          </div>
        </div>
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-purple-500 to-emerald-500" />
        </div>
      </div>
    );
  }

  if (id === 'career') {
    return (
      <div className="w-full h-full bg-white text-slate-900 p-4 sm:p-5 flex flex-col justify-between text-left">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="font-bold text-xs sm:text-sm flex items-center gap-2"><Briefcase size={14} className="text-indigo-600" /> Jobs &amp; Hackathons</span>
          <span className="flex items-center gap-1 text-[10px] text-slate-500 border border-slate-200 rounded-full px-2.5 py-0.5"><Search size={10} /> Live Feed</span>
        </div>
        <div className="space-y-2.5 my-3 flex-1">
          {[
            { icon: Briefcase, title: 'Software Engineering Intern', tag: 'Internships', c: 'bg-blue-50 text-blue-700 border-blue-200' },
            { icon: Code2, title: 'National AI Build Hackathon', tag: 'Hackathon', c: 'bg-purple-50 text-purple-700 border-purple-200' },
            { icon: FileText, title: 'ATS Resume Gap Scanner', tag: 'Resume AI', c: 'bg-amber-50 text-amber-700 border-amber-200' },
          ].map((row) => (
            <div key={row.title} className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <row.icon size={15} className="text-indigo-600" />
                <span className="text-xs font-semibold text-slate-800">{row.title}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${row.c}`}>{row.tag}</span>
            </div>
          ))}
        </div>
        <div className="text-[10px] text-slate-400 flex justify-between">
          <span>Aggregated via live scrapers</span>
          <span className="font-bold text-indigo-600">Updated Real-Time</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-950 text-white p-4 sm:p-5 flex flex-col justify-between text-left">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-xs sm:text-sm flex items-center gap-2"><Shield size={14} className="text-emerald-400" /> Admin Governance Console</span>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Protected</span>
      </div>
      <div className="grid grid-cols-3 gap-2.5 my-3 flex-1">
        {[
          { icon: Activity, label: 'Console', note: 'Live Metrics' },
          { icon: Database, label: 'Vault', note: 'Doc Storage' },
          { icon: Shield, label: 'Audit Logs', note: 'Role Security' },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl bg-white/5 border border-white/10 p-3 flex flex-col justify-between">
            <card.icon size={18} className="text-emerald-400" />
            <div>
              <p className="text-xs font-bold">{card.label}</p>
              <p className="text-[9px] text-slate-400">{card.note}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-2.5">
        <span>Turnstile • Domain Checks • RBAC</span>
        <span className="text-emerald-400 font-bold">ONLINE</span>
      </div>
    </div>
  );
};

const headlineLines = ['Redefining', 'Academic', 'Intelligence'];

const About = () => {
  const [activeSys, setActiveSys] = useState(0);
  const [scrollPct, setScrollPct] = useState(20);
  const featuresTrackRef = useRef(null);

  // Smooth 3D Laptop Lid open/close effect synced to scroll entry
  const { scrollYProgress: lidEntryProgress } = useScroll({
    target: featuresTrackRef,
    offset: ['start end', 'start 12%'],
  });
  const rawLidRotate = useTransform(lidEntryProgress, [0, 1], [-65, 0]);
  const rawLidScale = useTransform(lidEntryProgress, [0, 1], [0.88, 1]);
  const rawLidOpacity = useTransform(lidEntryProgress, [0, 0.5, 1], [0.35, 0.85, 1]);
  const smoothLidRotate = useSpring(rawLidRotate, { stiffness: 100, damping: 24 });
  const smoothLidScale = useSpring(rawLidScale, { stiffness: 100, damping: 24 });
  const smoothLidOpacity = useSpring(rawLidOpacity, { stiffness: 100, damping: 24 });

  // Scroll-relative active feature switch
  const { scrollYProgress } = useScroll({
    target: featuresTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    setScrollPct(Math.max(12, Math.round(clamped * 100)));
    const idx = Math.min(
      systemFeatures.length - 1,
      Math.floor(clamped * systemFeatures.length)
    );
    setActiveSys(idx);
  });

  const jumpToFeature = (idx) => {
    setActiveSys(idx);
    if (!featuresTrackRef.current) return;
    const rect = featuresTrackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = featuresTrackRef.current.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetY = trackTop + (idx / (systemFeatures.length - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const currentSys = systemFeatures[activeSys];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white font-sans relative overflow-x-clip">
      <Navbar />

      {/* ============================================================
          SECTION 1: FROM SCATTERED TOOLS TO ONE SYSTEM (Top Hero Flow Diagram)
         ============================================================ */}
      <ScatteredToOneSystem />

      {/* ============================================================
          SECTION 2: SYSTEM FEATURES (SAR Navy Frame + Scroll 3D Laptop Lid + Real UI Snapshots!)
         ============================================================ */}
      <section
        id="system-features"
        ref={featuresTrackRef}
        className="relative bg-white dark:bg-[#060b18] border-t border-slate-200/80 dark:border-white/5 lg:min-h-[260vh]"
      >
        <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex items-center py-20 lg:py-0">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
                  System Features
                </h2>
                <div className="w-16 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
              </div>
              <p className="font-display text-sm font-bold text-slate-400 dark:text-slate-500">
                <span className="text-indigo-600 dark:text-sky-400 text-2xl font-extrabold">
                  {String(activeSys + 1).padStart(2, '0')}
                </span>{' '}
                / {String(systemFeatures.length).padStart(2, '0')}
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* LEFT: Scroll-Relative Feature List */}
              <div className="lg:col-span-5 space-y-1">
                {systemFeatures.map((feat, idx) => {
                  const isActive = idx === activeSys;
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => jumpToFeature(idx)}
                      className={`w-full text-left px-5 py-3.5 border-l-4 transition-all duration-300 rounded-r-2xl ${
                        isActive
                          ? 'border-indigo-500 bg-indigo-500/10 dark:bg-indigo-500/15'
                          : 'border-slate-200 dark:border-white/10 hover:border-indigo-400/50 hover:bg-slate-100/60 dark:hover:bg-white/[0.03]'
                      }`}
                    >
                      <h3
                        className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                          isActive
                            ? 'text-indigo-700 dark:text-white'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {feat.title}
                      </h3>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed overflow-hidden"
                          >
                            {feat.desc}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}

                <div className="pt-5">
                  <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-400"
                      animate={{ width: `${scrollPct}%` }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT: Clean Standalone 3D Scroll-Opening Laptop (Shifted Up to Align Cleanly with Left!) */}
              <div className="lg:col-span-7 lg:-mt-6" style={{ perspective: '1250px' }}>
                <div className="relative mx-auto max-w-2xl">
                  <motion.div
                    style={{
                      rotateX: smoothLidRotate,
                      scale: smoothLidScale,
                      opacity: smoothLidOpacity,
                      transformOrigin: 'center bottom',
                      willChange: 'transform, opacity',
                    }}
                    className="rounded-t-2xl overflow-hidden bg-slate-950 border-[8px] border-slate-900 dark:border-slate-800 shadow-[0_32px_64px_-20px_rgba(15,23,42,0.45)]"
                  >
                    <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/85" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                        {currentSys.badge}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentSys.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="w-full h-full"
                        >
                          <FeatureSnapshot id={currentSys.id} />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </motion.div>
                  {/* Sleek Standalone Laptop Base */}
                  <div className="mx-auto h-3.5 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-slate-600 to-slate-800 shadow-2xl" />
                  <div className="mx-auto -mt-3.5 h-1.5 w-24 rounded-b-md bg-slate-500/80" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: BUILT FOR EVERY ROLE
         ============================================================ */}
      <section className="py-24 bg-[#f8fafc] dark:bg-[#030712] border-t border-slate-200/80 dark:border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#070d1f] p-8 sm:p-10 shadow-card-light dark:shadow-card-dark grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">Built for Every Role</h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Explore dedicated dashboards designed specifically for Students, Verified Alumni, and Administrators.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Students', icon: GraduationCap, to: '/preview?role=student', note: 'Study & Career Hub' },
                { label: 'Verified Alumni', icon: UserCheck, to: '/preview?role=alumni', note: 'AI Mentorship Hub' },
                { label: 'Admin', icon: Shield, to: '/preview?role=admin', note: 'Governance Console' },
              ].map((r) => (
                <Link
                  key={r.label}
                  to={r.to}
                  className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-5 hover:border-indigo-500/50 transition-all group"
                >
                  <r.icon size={22} className="text-indigo-500 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-display font-bold text-sm">{r.label}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                    <CheckCircle size={12} className="text-emerald-500" /> {r.note}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
