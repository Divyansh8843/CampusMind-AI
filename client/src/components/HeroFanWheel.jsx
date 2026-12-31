import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const baseCards = [
  { title: 'AI Study Tutor', tag: 'RAG', image: '/hero-workspace.jpg' },
  { title: 'Student Hub', tag: 'Study', image: '/avatar-student.jpg' },
  { title: 'Resume AI', tag: 'ATS', image: '/platform.png' },
  { title: 'Mock Interviews', tag: 'Voice AI', image: '/ai-interviewer.png' },
  { title: 'Alumni Mentors', tag: 'Verified', image: '/avatar-alumni.jpg' },
  { title: 'Career Map', tag: 'Network', image: '/role-alumni.jpg' },
  { title: 'Admin Vault', tag: 'Security', image: '/avatar-admin.jpg' },
  { title: 'Live Scrapers', tag: 'Jobs', image: '/role-student.jpg' },
  { title: 'Hackathons', tag: 'Build', image: '/role-admin.jpg' },
];

// 18 cards evenly around 360deg (20deg step) -> lush Dumroo crown arch!
const wheelCards = [...baseCards, ...baseCards];
const RADIUS = 540;
const STEP_DEG = 360 / wheelCards.length;

const HeroFanWheel = () => {
  const containerRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [autoAngle, setAutoAngle] = useState(0);

  // Ultra-smooth slow clockwise auto-rotation (pauses on hover)
  useEffect(() => {
    if (paused) return;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setAutoAngle((prev) => (prev + dt * 1.6) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  // True scroll-relative wheel rotation starting at EXACTLY 0deg (zero sideways shift on load!)
  const { scrollY } = useScroll();
  const scrollRotate = useTransform(scrollY, [0, 900], [0, 72]);
  const smoothScrollRotate = useSpring(scrollRotate, {
    stiffness: 95,
    damping: 24,
    mass: 0.4,
  });

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative mx-auto mt-8 h-[350px] sm:h-[385px] w-full max-w-[1060px] overflow-hidden"
    >
      {/* Warm/Indigo ambient glow at the base center of the arch (Dumroo signature!) */}
      <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[24rem] h-[16rem] rounded-full bg-gradient-to-tr from-amber-400/25 via-indigo-500/30 to-sky-400/25 blur-3xl z-20" />

      {/* Locked dead-center wheel pivot raised slightly (RADIUS + 132px) so cards sit higher & prouder */}
      <div
        className="absolute left-1/2"
        style={{
          top: `${RADIUS + 132}px`,
          width: 0,
          height: 0,
        }}
      >
        {/* Outer scroll-driven rotation (starts at exact 0deg!) */}
        <motion.div
          style={{
            rotate: smoothScrollRotate,
            transformOrigin: '0px 0px',
            willChange: 'transform',
          }}
          className="relative w-0 h-0"
        >
          {/* Inner gentle clockwise auto-drift */}
          <div
            style={{
              transform: `rotate(${autoAngle}deg)`,
              transformOrigin: '0px 0px',
              willChange: 'transform',
            }}
            className="relative w-0 h-0"
          >
            {wheelCards.map((card, i) => {
              const angle = i * STEP_DEG;
              return (
                <div
                  key={`${card.title}-${i}`}
                  className="absolute"
                  style={{
                    left: 0,
                    top: 0,
                    transform: `rotate(${angle}deg) translateY(-${RADIUS}px) translate(-50%, -50%)`,
                    zIndex: i,
                  }}
                >
                  <div className="group relative w-[178px] sm:w-[198px] h-[222px] sm:h-[248px] rounded-3xl overflow-hidden border-2 border-white/80 dark:border-white/25 bg-white dark:bg-[#070d1f] shadow-2xl shadow-slate-900/25 dark:shadow-black/65 transition-all duration-300 hover:-translate-y-4 hover:scale-105 hover:z-50 hover:border-indigo-400 cursor-pointer">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-sky-200">
                      {card.tag}
                    </span>
                    <p className="absolute bottom-3 left-3 right-3 font-display text-xs sm:text-sm font-bold text-white truncate">
                      {card.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Equal safe edge fade masks on both left & right */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-[#f8fafc] dark:from-[#030712] to-transparent z-30" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-[#f8fafc] dark:from-[#030712] to-transparent z-30" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#f8fafc] dark:from-[#030712] to-transparent z-30" />
    </div>
  );
};

export default HeroFanWheel;
