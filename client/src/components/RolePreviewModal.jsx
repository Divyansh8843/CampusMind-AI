import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  X,
  ArrowRight,
  GraduationCap,
  UserCheck,
  Shield,
  MessageSquare,
  FileText,
  Calendar,
  Briefcase,
  Code2,
  Users,
  Database,
  Activity,
  Award,
  CheckCircle,
  BookOpen,
} from 'lucide-react';

const roleConfigs = {
  student: {
    title: 'Student Dashboard Preview',
    subtitle: 'Full access to AI Study Tutor, Resume AI, Mock Interviews, Syllabus & Jobs.',
    icon: GraduationCap,
    accent: 'from-indigo-500 via-violet-600 to-purple-600',
    badge: 'College Email Access',
    ctaLabel: 'Get Started as Student',
    metrics: [
      { label: 'Knowledge Base', value: 'RAG Vault', icon: FileText },
      { label: 'AI Interviews', value: 'FAANG Mode', icon: MessageSquare },
      { label: 'Opportunities', value: 'Live Feed', icon: Briefcase },
    ],
    modules: [
      { label: 'AI Study Tutor', icon: MessageSquare, desc: 'Document-grounded chat using ChromaDB' },
      { label: 'Resume AI', icon: FileText, desc: 'ATS score & skill-gap feedback' },
      { label: 'Study Planner', icon: Calendar, desc: 'Weekly exam roadmap generator' },
      { label: 'Hackathons', icon: Code2, desc: 'Live build challenges & teams' },
      { label: 'Syllabus Tracker', icon: BookOpen, desc: 'Subject-wise live completion' },
      { label: 'Community Q&A', icon: Users, desc: 'Ask peers & earn XP' },
    ],
  },
  alumni: {
    title: 'Verified Alumni Dashboard Preview',
    subtitle: 'AI-verified mentorship hub connecting graduates with current students.',
    icon: UserCheck,
    accent: 'from-purple-500 via-fuchsia-600 to-indigo-600',
    badge: 'AI Trust Verification',
    ctaLabel: 'Get Started as Alumni',
    metrics: [
      { label: 'Verification', value: 'Score ≥ 90', icon: CheckCircle },
      { label: 'Mentorship', value: 'Network Map', icon: Users },
      { label: 'Badge Status', value: 'Verified Pro', icon: Award },
    ],
    modules: [
      { label: 'Alumni Profile', icon: UserCheck, desc: 'Resume & LinkedIn trust verification' },
      { label: 'Network Map', icon: Users, desc: 'Discover peers across companies & cities' },
      { label: 'Mentorship Hub', icon: MessageSquare, desc: 'Guide students on careers & prep' },
      { label: 'Community Q&A', icon: Award, desc: 'Answer technical questions & earn rep' },
    ],
  },
  admin: {
    title: 'Admin Console Preview',
    subtitle: 'Governance dashboard for document vault management, audits, and moderation.',
    icon: Shield,
    accent: 'from-emerald-500 via-teal-600 to-cyan-600',
    badge: 'Governance Console',
    ctaLabel: 'Get Started as Admin',
    metrics: [
      { label: 'System Health', value: 'Live Status', icon: Activity },
      { label: 'Storage', value: 'Doc Vault', icon: Database },
      { label: 'Security', value: 'Audit Logs', icon: Shield },
    ],
    modules: [
      { label: 'Admin Console', icon: Activity, desc: 'Monitor students, alumni & platform stats' },
      { label: 'Document Vault', icon: Database, desc: 'Approve, organize & index shared files' },
      { label: 'Security Audit', icon: Shield, desc: 'Track system logs & access events' },
      { label: 'Role Moderation', icon: Users, desc: 'Review verification requests safely' },
    ],
  },
};

const RolePreviewModal = ({ role, onClose }) => {
  const config = role ? roleConfigs[role] : null;

  useEffect(() => {
    if (!role) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [role, onClose]);

  return (
    <AnimatePresence>
      {config && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl overflow-hidden border border-white/15 bg-[#070d1f] text-white shadow-2xl shadow-black/70"
          >
            {/* Top Preview Chrome */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950/80 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/85" />
                <span className="ml-3 text-xs font-medium text-slate-400 truncate">
                  campusmind.ai / {role}-preview
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Preview"
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Preview Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[78vh] overflow-y-auto">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${config.accent} flex items-center justify-center shadow-lg shrink-0`}>
                    <config.icon size={26} />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-sky-300 border border-white/15 mb-1.5">
                      {config.badge}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold">
                      {config.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                      {config.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* KPI Strip */}
              <div className="grid sm:grid-cols-3 gap-3">
                {config.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-sky-300 shrink-0">
                      <m.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{m.value}</p>
                      <p className="text-[11px] text-slate-400">{m.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modules Grid */}
              <div className="grid sm:grid-cols-2 gap-3">
                {config.modules.map((mod) => (
                  <div key={mod.label} className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:border-indigo-400/40 transition-colors flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                      <mod.icon size={17} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-white">{mod.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{mod.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Action */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  Close Preview
                </button>
                <Link
                  to="/login"
                  onClick={onClose}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r ${config.accent} text-white font-bold text-sm hover:shadow-lg transition-all`}
                >
                  {config.ctaLabel} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RolePreviewModal;
