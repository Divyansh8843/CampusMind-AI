import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, FileText, GraduationCap, Mic } from 'lucide-react';

const formatStat = (value) => {
  const num = Number(value) || 0;
  return `${num.toLocaleString('en-IN')}${num > 0 ? '+' : ''}`;
};

const itemsMeta = [
  { key: 'students', label: 'Students', icon: Users, color: 'text-blue-600 dark:text-sky-400', bg: 'bg-blue-500/10 ring-blue-500/20' },
  { key: 'documents', label: 'Documents', icon: FileText, color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-500/10 ring-violet-500/20' },
  { key: 'alumni', label: 'Verified Alumni', icon: GraduationCap, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10 ring-emerald-500/20' },
  { key: 'interviews', label: 'Mock Interviews', icon: Mic, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10 ring-amber-500/20' },
];

const HeroLiveStats = () => {
  const [stats, setStats] = useState({
    students: 0,
    documents: 0,
    alumni: 0,
    interviews: 0
  });
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/meta/public-stats`);
      if (res.data.success && res.data.stats) {
        setStats(res.data.stats);
      }
    } catch (err) {
      console.error('Live stats fetch failed', err);
    }
  };

  useEffect(() => {
    fetchStats();
    const intervalId = window.setInterval(fetchStats, 30000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-3xl rounded-full p-[1px] bg-gradient-to-r from-sky-400/40 via-indigo-400/35 to-amber-300/40 shadow-2xl shadow-slate-900/20 dark:shadow-black/60"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-slate-200/70 dark:divide-white/10 rounded-full bg-white/85 dark:bg-[#0b132b]/85 backdrop-blur-2xl overflow-hidden px-2 py-2.5">
        {itemsMeta.map(({ key, label, icon: Icon, color, bg }) => (
          <div
            key={key}
            className="group flex items-center justify-center gap-2.5 px-3 py-1.5 hover:bg-white/60 dark:hover:bg-white/5 rounded-full transition-colors"
          >
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 transition-transform duration-300 group-hover:scale-110 ${bg} ${color}`}>
              <Icon size={16} strokeWidth={2.2} />
            </div>
            <div className="text-left min-w-0">
              <p className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                {formatStat(stats[key])}
              </p>
              <p className="mt-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default HeroLiveStats;
