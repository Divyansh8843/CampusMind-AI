import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  BookOpen,
  FileText,
  Mic,
  Briefcase,
  Code2,
  Calendar,
  Users,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';

// 10 real CampusMind AI modules with real platform visual imagery
const ecosystemCards = [
  { icon: MessageSquare, title: 'AI Study Tutor', subtitle: 'Instant RAG answers from your own PDFs', tag: 'AI Engine', image: '/hero-workspace.jpg', tint: 'from-sky-900/70 via-blue-950/50 to-[#060b18]/90', glow: 'shadow-sky-500/30' },
  { icon: BookOpen, title: 'Local Vector RAG', subtitle: 'ChromaDB chunks with offline ML models', tag: 'Core', image: '/role-student.jpg', tint: 'from-indigo-900/70 via-violet-950/50 to-[#060b18]/90', glow: 'shadow-indigo-500/30' },
  { icon: FileText, title: 'Resume AI', subtitle: 'Beat ATS filters with smart gap insights', tag: 'Career', image: '/platform.png', tint: 'from-amber-900/70 via-orange-950/50 to-[#060b18]/90', glow: 'shadow-orange-500/30' },
  { icon: Mic, title: 'Mock Interviews', subtitle: 'Rigorous FAANG-style AI voice practice', tag: 'Interview', image: '/ai-interviewer.png', tint: 'from-fuchsia-900/70 via-pink-950/50 to-[#060b18]/90', glow: 'shadow-pink-500/30' },
  { icon: Briefcase, title: 'Jobs & Internships', subtitle: 'Real-time live scrapers from top portals', tag: 'Live Feed', image: '/role-alumni.jpg', tint: 'from-emerald-900/70 via-teal-950/50 to-[#060b18]/90', glow: 'shadow-emerald-500/30' },
  { icon: Code2, title: 'Hackathons', subtitle: 'Discover trending builds & win prizes', tag: 'Build', image: '/hero-workspace.jpg', tint: 'from-purple-900/70 via-indigo-950/50 to-[#060b18]/90', glow: 'shadow-purple-500/30' },
  { icon: Calendar, title: 'Study Planner', subtitle: 'Break notes into weekly exam roadmaps', tag: 'Organize', image: '/role-student.jpg', tint: 'from-cyan-900/70 via-sky-950/50 to-[#060b18]/90', glow: 'shadow-cyan-500/30' },
  { icon: Users, title: 'Community Q&A', subtitle: 'Ask, answer peers & earn campus XP', tag: 'Peer Hub', image: '/platform.png', tint: 'from-blue-900/70 via-indigo-950/50 to-[#060b18]/90', glow: 'shadow-blue-500/30' },
  { icon: GraduationCap, title: 'Alumni Network', subtitle: 'AI-verified mentors & live network map', tag: 'Verified', image: '/role-alumni.jpg', tint: 'from-teal-900/70 via-emerald-950/50 to-[#060b18]/90', glow: 'shadow-teal-500/30' },
  { icon: ShieldCheck, title: 'Total Privacy', subtitle: 'Sovereign local models, zero data leaks', tag: 'Security', image: '/role-admin.jpg', tint: 'from-slate-900/70 via-indigo-950/50 to-[#060b18]/90', glow: 'shadow-indigo-500/25' },
];

const OrbitalCardDeck = () => {
  const total = ecosystemCards.length;
  const angleStep = 360 / total;
  const radius = 385;

  const [ringAngle, setRingAngle] = useState(0);
  const [paused, setPaused] = useState(false);

  // Smooth continuous 3D orbit driven by rAF so center "10" stays counter-rotated & faces camera!
  useEffect(() => {
    if (paused) return;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setRingAngle((prev) => (prev - dt * 11) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  // Deterministic swirling particle ring around "10" (like Image 3!)
  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 140; i++) {
      const theta = (i / 140) * Math.PI * 2;
      const jitterR = ((i * 37) % 100) / 100 - 0.5;
      const jitterY = ((i * 53) % 100) / 100 - 0.5;
      const r = 215 + jitterR * 58;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const y = 32 + jitterY * 34;
      const size = 2 + ((i * 19) % 4);
      const color = i % 3 === 0 ? '#f59e0b' : i % 2 === 0 ? '#3b82f6' : '#818cf8';
      arr.push({ x, y, z, size, color });
    }
    return arr;
  }, []);

  return (
    <section className="relative py-24 overflow-x-clip bg-white dark:bg-[#050a16] border-t border-slate-200/80 dark:border-white/5">
      {/* Ambient radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[56rem] h-[28rem] bg-gradient-to-r from-sky-500/15 via-indigo-500/25 to-fuchsia-500/15 rounded-full blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-300 text-[11px] font-bold uppercase tracking-widest mb-4">
            Unified Platform
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Explore the Ecosystem
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Hover any card to pause the orbit and discover every tool powering your academic journey.
          </p>
        </motion.div>
      </div>

      {/* DESKTOP: TRUE 3D Ring where "10" sits physically INSIDE the center (front cards pass IN FRONT, back cards pass BEHIND!) */}
      <div
        className="hidden lg:flex items-center justify-center relative h-[520px] w-full overflow-x-clip cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{ perspective: '1350px' }}
      >
        <div
          className="relative w-0 h-0"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(-11deg) rotateY(${ringAngle}deg)`,
          }}
        >
          {/* CENTER "10" — Dumroo Royal Electric Blue + Gentle Vertical Float Inside Ring */}
          <div
            className="pointer-events-none select-none absolute flex flex-col items-center justify-center"
            style={{
              width: '260px',
              height: '220px',
              left: '-130px',
              top: '-132px',
              transform: `rotateY(${-ringAngle}deg) rotateX(11deg)`,
              transformOrigin: 'center center',
            }}
          >
            <motion.div
              animate={{ y: [-9, 9, -9] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center"
            >
              <span
                className="font-display text-[11.5rem] font-black leading-none tracking-tighter"
                style={{
                  color: '#2563eb',
                  textShadow:
                    '0 2px 0 #1d4ed8, 0 4px 0 #1e40af, 0 6px 0 #1e3a8a, 0 8px 0 #172554, 0 0 36px rgba(37,99,235,0.65)',
                }}
              >
                10
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-blue-500 dark:text-sky-300 mt-1">
                AI Modules
              </span>
            </motion.div>
          </div>

          {/* 3D Particle Ring swirling around the base of "10" */}
          {particles.map((p, idx) => (
            <div
              key={idx}
              className="pointer-events-none absolute rounded-full opacity-80"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                boxShadow: `0 0 8px ${p.color}`,
                transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px)`,
              }}
            />
          ))}

          {/* 10 Orbiting Visual Cards */}
          {ecosystemCards.map((card, i) => {
            const angle = i * angleStep;
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="absolute left-0 top-0 cursor-pointer"
                style={{
                  transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  className={`group w-[184px] h-[228px] rounded-3xl p-[1.5px] bg-gradient-to-br from-white/60 via-indigo-400/35 to-purple-400/35 shadow-2xl ${card.glow} transition-transform duration-300 hover:scale-110`}
                >
                  <div className="relative w-full h-full rounded-[22.5px] overflow-hidden bg-[#060b18] p-4 flex flex-col justify-between text-white text-left">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-b ${card.tint}`} />

                    <div className="flex items-center justify-between relative z-10">
                      <div className="w-8 h-8 rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/25 flex items-center justify-center">
                        <Icon size={16} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-black/45 backdrop-blur-md border border-white/20">
                        {card.tag}
                      </span>
                    </div>

                    <div className="relative z-10 rounded-xl bg-slate-950/65 backdrop-blur-md border border-white/15 p-2.5">
                      <h3 className="font-display text-sm font-extrabold leading-snug mb-0.5">
                        {card.title}
                      </h3>
                      <p className="text-[10px] text-white/85 leading-relaxed">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE / TABLET: Smooth Infinite Horizontal Marquee */}
      <div className="lg:hidden marquee-container mask-fade-x overflow-hidden py-6">
        <div className="animate-marquee-track gap-4 px-2">
          {[...ecosystemCards, ...ecosystemCards].map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={`${card.title}-${i}`}
                className={`relative w-[220px] h-[215px] shrink-0 rounded-3xl overflow-hidden bg-[#060b18] p-5 flex flex-col justify-between text-white text-left shadow-xl ${card.glow}`}
              >
                <img src={card.image} alt={card.title} className="absolute inset-0 w-full h-full object-cover opacity-85" />
                <div className={`absolute inset-0 bg-gradient-to-b ${card.tint}`} />
                <div className="flex items-center justify-between relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/25 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/40 border border-white/20">
                    {card.tag}
                  </span>
                </div>
                <div className="relative z-10 rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/10 p-3">
                  <h3 className="font-display text-base font-bold mb-0.5">{card.title}</h3>
                  <p className="text-[11px] text-white/85 leading-relaxed">{card.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OrbitalCardDeck;
