import React from 'react';
import { motion } from 'framer-motion';

const AppPreloader = ({ progress = 0 }) => {
  const safeProgress = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#030712]"
    >
      {/* CampusMind Theme Ambient Mesh + Grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern mask-radial-fade opacity-55" />
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-blue-600/25 blur-[130px]"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-purple-600/25 blur-[130px]"
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-md w-full">
        {/* Sleek Rounded-Square Logo Emblem with Rotating Conic Border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative w-28 h-28 mb-7 rounded-3xl p-[2px] overflow-hidden shadow-2xl shadow-indigo-500/30"
        >
          <div className="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,#38bdf8_90deg,#818cf8_180deg,#e879f9_270deg,transparent_360deg)] animate-spin-conic" />
          <div className="relative w-full h-full rounded-[22px] bg-[#070d1f] p-4 flex items-center justify-center">
            <img
              src="/logo.png"
              alt="CampusMind AI logo"
              className="h-full w-full object-contain"
            />
          </div>
        </motion.div>

        {/* CampusMind Wordmark */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 animate-text-shimmer"
        >
          CampusMind AI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.92 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-3 text-sm sm:text-base italic text-slate-300 leading-relaxed"
        >
          Intelligent Academic Excellence Through Agentic AI
        </motion.p>

        {/* Theme Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-5 px-5 py-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 text-xs font-semibold tracking-wider text-sky-200 backdrop-blur-md"
        >
          Academic Copilot
        </motion.div>

        {/* CampusMind Gradient Progress Bar */}
        <div className="mt-10 w-72 sm:w-80">
          <div className="mb-2 flex items-center justify-between text-xs font-medium">
            <span className="text-slate-400">Initializing Workspace...</span>
            <span className="font-bold text-indigo-300">{safeProgress}%</span>
          </div>
          <div className="h-[4px] w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500 shadow-[0_0_16px_rgba(99,102,241,0.75)]"
              initial={{ width: 0 }}
              animate={{ width: `${safeProgress}%` }}
              transition={{ ease: 'linear', duration: 0.12 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AppPreloader;
