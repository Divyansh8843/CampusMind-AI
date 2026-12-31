import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Code2,
  FileText,
  MessageSquare,
  Briefcase,
  Activity,
  Users,
  Mic,
  Check,
  Sparkles,
} from 'lucide-react';

// Exact 2x4 grid slots with target offsets (px) pulling each card straight INTO the center hub
const scatteredTools = [
  {
    id: 0,
    title: 'Unstop Hackathons',
    sub: 'Separate browser tab',
    icon: Code2,
    iconBg: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
    tilt: -3,
    duplicate: false,
    flyX: 390,
    flyY: 112,
  },
  {
    id: 1,
    title: 'Notes_final (2).pdf',
    sub: 'Saved on desktop',
    icon: FileText,
    iconBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40',
    tilt: 2.5,
    duplicate: true,
    flyX: 215,
    flyY: 112,
  },
  {
    id: 2,
    title: 'Random AI Chat Tab',
    sub: 'No syllabus context',
    icon: MessageSquare,
    iconBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    tilt: 2,
    duplicate: false,
    flyX: 390,
    flyY: 36,
  },
  {
    id: 3,
    title: 'Internshala Listings',
    sub: 'Manual daily check',
    icon: Briefcase,
    iconBg: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
    tilt: -2,
    duplicate: false,
    flyX: 215,
    flyY: 36,
  },
  {
    id: 4,
    title: 'Resume_v7_FINAL.docx',
    sub: 'Seventh copy in Drive',
    icon: FileText,
    iconBg: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
    tilt: -2.5,
    duplicate: true,
    flyX: 390,
    flyY: -38,
  },
  {
    id: 5,
    title: 'YouTube Prep Lists',
    sub: 'Unstructured watching',
    icon: Activity,
    iconBg: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/40',
    tilt: 3,
    duplicate: false,
    flyX: 215,
    flyY: -38,
  },
  {
    id: 6,
    title: 'LinkedIn Cold DMs',
    sub: 'Unverified replies',
    icon: Users,
    iconBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
    tilt: 2,
    duplicate: false,
    flyX: 390,
    flyY: -112,
  },
  {
    id: 7,
    title: 'Mock_Notes_dump.txt',
    sub: 'Lost in local folder',
    icon: Mic,
    iconBg: 'bg-violet-500/20 text-violet-300 border-violet-400/40',
    tilt: -2.5,
    duplicate: true,
    flyX: 215,
    flyY: -112,
  },
];

// Clean bespoke SVG mini-diagrams matched to CampusMind's sky/indigo/violet/emerald theme
const MiniDiagram = ({ type, active }) => {
  const glow = active ? 'opacity-100' : 'opacity-35';
  if (type === 'rag') {
    return (
      <svg viewBox="0 0 180 76" className={`w-full h-20 transition-opacity duration-500 ${glow}`} fill="none">
        <rect x="26" y="18" width="54" height="40" rx="8" stroke="#64748b" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6" />
        <rect x="44" y="14" width="60" height="44" rx="9" fill="#0f1b38" stroke="#a855f7" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.65" />
        <rect x="76" y="16" width="66" height="44" rx="10" fill="#16254a" stroke="#38bdf8" strokeWidth="1.6" />
        <rect x="86" y="26" width="28" height="6" rx="3" fill="#6366f1" opacity="0.85" />
        <rect x="86" y="37" width="44" height="4" rx="2" fill="#cbd5e1" opacity="0.5" />
        <rect x="86" y="46" width="32" height="4" rx="2" fill="#cbd5e1" opacity="0.35" />
        <circle cx="139" cy="18" r="9" fill="#38bdf8" />
        <path d="M135 18.2l2.5 2.5 5-5.2" stroke="#081024" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'jobs') {
    return (
      <svg viewBox="0 0 180 76" className={`w-full h-20 transition-opacity duration-500 ${glow}`} fill="none">
        <rect x="34" y="12" width="12" height="50" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
        <rect x="37" y="18" width="6" height="8" rx="2" fill="#6366f1" />
        <rect x="37" y="30" width="6" height="8" rx="2" fill="#38bdf8" />
        <rect x="37" y="42" width="6" height="8" rx="2" fill="#64748b" />
        <rect x="54" y="10" width="84" height="50" rx="10" fill="#16254a" stroke="#818cf8" strokeWidth="1.5" />
        <rect x="64" y="20" width="40" height="5" rx="2.5" fill="#38bdf8" opacity="0.75" />
        <rect x="64" y="30" width="62" height="12" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1" />
        <rect x="64" y="46" width="50" height="8" rx="3" fill="#0f172a" stroke="#475569" strokeWidth="1" />
        <rect x="108" y="46" width="38" height="16" rx="5" fill="#6366f1" />
        <path d="M122 54h10M127 49v10" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'interview') {
    return (
      <svg viewBox="0 0 180 76" className={`w-full h-20 transition-opacity duration-500 ${glow}`} fill="none">
        <rect x="28" y="10" width="76" height="48" rx="9" fill="#16254a" stroke="#818cf8" strokeWidth="1.5" />
        <rect x="38" y="42" width="8" height="10" rx="2" fill="#64748b" />
        <rect x="50" y="32" width="8" height="20" rx="2" fill="#818cf8" />
        <rect x="62" y="24" width="8" height="28" rx="2" fill="#38bdf8" />
        <rect x="74" y="34" width="8" height="18" rx="2" fill="#c084fc" />
        <rect x="86" y="20" width="8" height="32" rx="2" fill="#34d399" />
        <circle cx="128" cy="24" r="14" stroke="#6366f1" strokeWidth="4" opacity="0.85" />
        <path d="M128 10a14 14 0 0 1 12 7" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <rect x="112" y="44" width="38" height="20" rx="5" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
        <path d="M117 58l7-5 6 3 9-7 6 4" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 76" className={`w-full h-20 transition-opacity duration-500 ${glow}`} fill="none">
      <line x1="90" y1="38" x2="54" y2="20" stroke="#818cf8" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.7" />
      <line x1="90" y1="38" x2="126" y2="20" stroke="#38bdf8" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.7" />
      <line x1="90" y1="38" x2="54" y2="56" stroke="#c084fc" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.7" />
      <line x1="90" y1="38" x2="126" y2="56" stroke="#34d399" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.7" />
      <rect x="78" y="22" width="24" height="32" rx="5" fill="#16254a" stroke="#818cf8" strokeWidth="1.5" />
      <rect x="83" y="30" width="14" height="3" rx="1.5" fill="#cbd5e1" opacity="0.65" />
      <rect x="83" y="37" width="14" height="3" rx="1.5" fill="#cbd5e1" opacity="0.45" />
      <rect x="83" y="44" width="9" height="3" rx="1.5" fill="#cbd5e1" opacity="0.45" />
      <circle cx="99" cy="24" r="6" fill="#34d399" />
      <path d="M96.5 24l1.7 1.7 3.3-3.4" stroke="#081024" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {[
        { cx: 52, cy: 20, ring: '#38bdf8' },
        { cx: 128, cy: 20, ring: '#c084fc' },
        { cx: 52, cy: 56, ring: '#34d399' },
        { cx: 128, cy: 56, ring: '#818cf8' },
      ].map((n, idx) => (
        <g key={idx}>
          <circle cx={n.cx} cy={n.cy} r="10" fill="#0f172a" stroke={n.ring} strokeWidth="1.5" />
          <circle cx={n.cx} cy={n.cy - 2.2} r="3" fill={n.ring} opacity="0.9" />
          <path d={`M${n.cx - 4.8} ${n.cy + 5.5}c.8-3 8.8-3 9.6 0`} stroke={n.ring} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
};

const unifiedCards = [
  {
    type: 'rag',
    title: 'AI Study RAG',
    desc: 'Upload PDFs once and chat privately with syllabus-grounded answers.',
  },
  {
    type: 'jobs',
    title: 'Live Jobs & Hackathons',
    desc: 'Real-time scraped opportunities aggregated inside one clean feed.',
  },
  {
    type: 'interview',
    title: 'FAANG Mock Interviews',
    desc: 'Voice AI interviews and instant rubric feedback built right in.',
  },
  {
    type: 'alumni',
    title: 'Verified Alumni Hub',
    desc: 'Mentorship and Q&A backed by AI verification scoring.',
  },
];

const problemPills = [
  'Separate portals',
  'Lost study PDFs',
  'Duplicate resumes',
  'Fragmented prep',
];

const ScatteredToOneSystem = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2, once: false });

  const [mergedCount, setMergedCount] = useState(0);
  const [rightFlowStarted, setRightFlowStarted] = useState(false);
  const [rightLit, setRightLit] = useState(0);
  const [absorbing, setAbsorbing] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    let cancelled = false;
    const timers = [];

    const runCycle = () => {
      if (cancelled) return;
      setMergedCount(0);
      setRightFlowStarted(false);
      setRightLit(0);
      setAbsorbing(false);

      // Step 1: Absorb all 8 scattered tools into the center hub one by one
      scatteredTools.forEach((_, idx) => {
        timers.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setAbsorbing(true);
            setMergedCount(idx + 1);
            timers.push(
              window.setTimeout(() => {
                if (!cancelled) setAbsorbing(false);
              }, 360)
            );
          }, 900 + idx * 520)
        );
      });

      // Step 2: Dramatic charge-up beat (1.4s) where center border glows & left dotted lines keep marching
      const rightStart = 900 + scatteredTools.length * 520 + 1400;
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) setRightFlowStarted(true);
        }, rightStart)
      );

      // Step 3: Light up the 4 right-side unified cards sequentially
      unifiedCards.forEach((_, idx) => {
        timers.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setRightLit(idx + 1);
          }, rightStart + 250 + idx * 420)
        );
      });

      // Step 4: Hold the completed unified state, then smoothly replay
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) runCycle();
        }, rightStart + 250 + unifiedCards.length * 420 + 3800)
      );
    };

    runCycle();

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [isInView]);

  const remaining = scatteredTools.length - mergedCount;
  const allMerged = remaining === 0;

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 pb-8 lg:pt-[84px] lg:pb-10 bg-[#030712] text-white overflow-hidden"
    >
      {/* CampusMind Ambient Aurora Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full bg-indigo-600/20 blur-[135px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[26rem] h-[22rem] rounded-full bg-sky-500/12 blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[26rem] h-[22rem] rounded-full bg-purple-600/15 blur-[120px]" />
      </div>

      {/* Inline keyframes for marching dotted flow lines */}
      <style>{`
        @keyframes cmDashFlow {
          from { stroke-dashoffset: 36; }
          to { stroke-dashoffset: 0; }
        }
        .cm-dash-flow {
          animation: cmDashFlow 1.2s linear infinite;
        }
      `}</style>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-7 lg:mb-9"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] font-extrabold tracking-tight text-white mb-2.5">
            From scattered tools to{' '}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400">
              one system
            </span>
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
            Hackathons, mock interviews, study chatbots, resumes, and alumni
            advice used to live in separate tabs and folders. CampusMind AI
            keeps all of it in one private place.
          </p>
        </motion.div>

        {/* 3-Column Auto-Playing Flow Diagram */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-4 items-center relative">
          {/* LEFT: BEFORE (8 Scattered Floating Cards + Marching Dotted Lines that disappear on completion) */}
          <div className="lg:col-span-5 relative z-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3.5">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              Before
            </div>

            {/* Marching Dotted SVG Guide Lines — stay alive through the glow charge beat, fade once right flow begins */}
            <motion.svg
              animate={{ opacity: rightFlowStarted ? 0 : 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="hidden lg:block pointer-events-none absolute -right-24 top-8 w-[340px] h-[300px] overflow-visible z-0"
              viewBox="0 0 340 300"
              fill="none"
            >
              {scatteredTools.map((t, i) => {
                const startX = i % 2 === 0 ? 12 : 165;
                const row = Math.floor(i / 2);
                const startY = 34 + row * 70;
                const isAbsorbed = i < mergedCount;
                const d = `M ${startX} ${startY} Q ${startX + 125} ${startY + (142 - startY) * 0.25}, 340 142`;
                return (
                  <g key={t.id}>
                    <path
                      d={d}
                      stroke={isAbsorbed ? 'rgba(56,189,248,0.5)' : 'rgba(129,140,248,0.45)'}
                      strokeWidth="1.4"
                      strokeDasharray="4 6"
                      className="cm-dash-flow"
                    />
                    {!isAbsorbed && (
                      <circle r="2.2" fill="#38bdf8" opacity="0.85">
                        <animateMotion
                          dur={`${1.9 + (i % 3) * 0.35}s`}
                          repeatCount="indefinite"
                          path={d}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </motion.svg>

            <div className="relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 relative z-10">
                {scatteredTools.map((tool, i) => {
                  const Icon = tool.icon;
                  const isAbsorbed = i < mergedCount;
                  return (
                    <div key={tool.id} className="relative h-[62px]">
                      {/* Empty Ghost Slot left behind */}
                      <div
                        className="absolute inset-0 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
                        style={{ transform: `rotate(${tool.tilt}deg)` }}
                      />

                      {/* Gently Wiggling / Floating Card that flies straight INTO the center hub */}
                      <motion.div
                        initial={false}
                        animate={
                          isAbsorbed
                            ? {
                                x: tool.flyX,
                                y: tool.flyY,
                                scale: 0.16,
                                opacity: 0,
                                rotate: 0,
                              }
                            : {
                                x: [0, i % 2 === 0 ? 3 : -3, 0],
                                y: [0, i % 2 === 0 ? -5 : 5, 0],
                                scale: 1,
                                opacity: 1,
                                rotate: [tool.tilt - 1, tool.tilt + 1, tool.tilt - 1],
                              }
                        }
                        transition={
                          isAbsorbed
                            ? { duration: 0.72, ease: [0.45, 0, 0.2, 1] }
                            : {
                                x: { duration: 3.4 + (i % 3) * 0.5, repeat: Infinity, ease: 'easeInOut' },
                                y: { duration: 2.8 + (i % 3) * 0.5, repeat: Infinity, ease: 'easeInOut' },
                                rotate: { duration: 3.8 + (i % 2) * 0.6, repeat: Infinity, ease: 'easeInOut' },
                                scale: { duration: 0.4 },
                                opacity: { duration: 0.4 },
                              }
                        }
                        className={`relative z-20 h-full rounded-2xl border ${
                          tool.duplicate
                            ? 'border-rose-400/55 bg-[#121a35]'
                            : 'border-indigo-400/25 bg-[#0c142c]'
                        } px-3.5 flex items-center gap-3 shadow-xl`}
                      >
                        {tool.duplicate && (
                          <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-bold uppercase tracking-wider shadow">
                            Duplicate
                          </span>
                        )}
                        <div
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${tool.iconBg}`}
                        >
                          <Icon size={17} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">
                            {tool.title}
                          </p>
                          <p className="text-[10px] text-slate-400 truncate">
                            {tool.sub}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* Floating "Nothing left scattered" Pill */}
              <AnimatePresence>
                {allMerged && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center z-30"
                  >
                    <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0d1730]/95 border border-sky-400/45 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9),0_0_30px_-8px_rgba(56,189,248,0.4)] backdrop-blur-md">
                      <span className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-950 flex items-center justify-center shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span className="font-display font-bold text-sm sm:text-base text-white">
                        Nothing left scattered
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Problem Pills */}
            <motion.div
              animate={{ opacity: allMerged ? 0 : 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-2 mt-6"
            >
              {problemPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/50 border border-rose-400/35 text-rose-200 text-xs font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  {pill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* CENTER: SINGLE PERMANENT HUB WITH GLOWING INNER BOUNDARY & ROTATING DOTTED RING */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center relative py-6 z-20">
            {/* Animated Right-Side Curved Flow Lines + Travelling Pulses */}
            <svg
              className="hidden lg:block absolute -right-5 top-[42%] -translate-y-1/2 w-14 h-72 pointer-events-none overflow-visible"
              viewBox="0 0 80 280"
              fill="none"
            >
              <motion.path
                d="M 0 140 C 36 140, 42 56, 80 56"
                stroke="url(#cmFlowGrad)"
                strokeWidth="1.8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: rightFlowStarted ? 1 : 0 }}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
              />
              <motion.path
                d="M 0 140 C 36 140, 42 224, 80 224"
                stroke="url(#cmFlowGrad)"
                strokeWidth="1.8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: rightFlowStarted ? 1 : 0 }}
                transition={{ duration: 0.55, ease: 'easeInOut', delay: 0.1 }}
              />
              <defs>
                <linearGradient id="cmFlowGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
              </defs>
              {rightFlowStarted && (
                <>
                  <circle r="3.2" fill="#38bdf8">
                    <animateMotion
                      dur="1.7s"
                      repeatCount="indefinite"
                      path="M 0 140 C 36 140, 42 56, 80 56"
                    />
                  </circle>
                  <circle r="3.2" fill="#c084fc">
                    <animateMotion
                      dur="1.7s"
                      begin="0.4s"
                      repeatCount="indefinite"
                      path="M 0 140 C 36 140, 42 224, 80 224"
                    />
                  </circle>
                </>
              )}
            </svg>

            {/* Double Ring + Glowing Inner Boundary + Rotating Dotted Orbit */}
            <motion.div
              animate={{ scale: absorbing ? 1.07 : allMerged ? 1.03 : 1 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center shrink-0"
            >
              {/* Outer rotating dotted orbit */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-sky-400/60 animate-[spin_18s_linear_infinite]" />
              {/* Inner glowing boundary ring */}
              <div
                className={`absolute inset-2.5 rounded-full border-2 transition-all duration-500 ${
                  allMerged || absorbing
                    ? 'border-indigo-400/90 shadow-[0_0_28px_rgba(99,102,241,0.7),inset_0_0_20px_rgba(56,189,248,0.55)]'
                    : 'border-sky-400/45 shadow-[0_0_16px_rgba(56,189,248,0.35),inset_0_0_12px_rgba(99,102,241,0.35)]'
                }`}
              />
              {/* Core WHITE logo disc with radiant glowing border */}
              <div
                className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-4 flex items-center justify-center transition-all duration-500 ${
                  allMerged || absorbing
                    ? 'ring-4 ring-sky-400/80 shadow-[inset_0_0_18px_rgba(99,102,241,0.28),0_0_65px_-4px_rgba(56,189,248,0.85)]'
                    : 'ring-2 ring-indigo-400/60 shadow-[inset_0_0_12px_rgba(99,102,241,0.2),0_0_32px_-8px_rgba(99,102,241,0.5)]'
                }`}
              >
                <img
                  src="/logo.png"
                  alt="CampusMind AI"
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>

            <h3 className="font-display text-xl font-extrabold text-white mt-4">
              CampusMind AI
            </h3>
            <p className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-indigo-300 font-semibold tracking-wide mt-0.5">
              Unified Academic OS
            </p>

            {/* Live Counter Pill */}
            <motion.div
              animate={{ scale: allMerged ? [1, 1.08, 1] : 1 }}
              transition={{ duration: 0.35 }}
              className={`mt-3.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-500 flex items-center gap-1.5 whitespace-nowrap ${
                allMerged
                  ? 'bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 text-white shadow-[0_0_28px_rgba(99,102,241,0.6)]'
                  : 'bg-[#0f172a] text-slate-200 border border-indigo-400/30'
              }`}
            >
              {allMerged ? (
                <>
                  <Sparkles size={13} /> 1 central system
                </>
              ) : remaining === scatteredTools.length ? (
                `${remaining} separate tools`
              ) : (
                `${remaining} still scattered`
              )}
            </motion.div>
          </div>

          {/* RIGHT: WITH CAMPUSMIND AI (4 Cards with CampusMind-Themed SVG Mini-Diagrams) */}
          <div className="lg:col-span-5 relative z-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3.5">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              With CampusMind AI
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {unifiedCards.map((card, i) => {
                const isLit = i < rightLit;
                return (
                  <motion.div
                    key={card.title}
                    animate={{
                      opacity: isLit ? 1 : 0.24,
                      y: isLit ? 0 : 8,
                    }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    whileHover={isLit ? { y: -4 } : undefined}
                    className={`rounded-2xl border p-5 transition-all duration-500 shadow-xl ${
                      isLit
                        ? 'border-indigo-400/45 bg-[#0c152e] hover:border-sky-400/70 shadow-[0_18px_40px_-18px_rgba(99,102,241,0.45)]'
                        : 'border-white/10 bg-[#080f22]'
                    }`}
                  >
                    <div className="mb-3">
                      <MiniDiagram type={card.type} active={isLit} />
                    </div>
                    <h4 className="font-display font-bold text-base text-white mb-1.5">
                      {card.title}
                    </h4>
                    <p className="text-xs text-slate-300/90 leading-relaxed">
                      {card.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScatteredToOneSystem;
