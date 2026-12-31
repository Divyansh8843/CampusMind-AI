import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { 
  MessageSquare, 
  Clock, 
  FileText, 
  ArrowRight,
  Server,
  Database,
  Shield,
  Star,
  CheckCircle,
  Users,
  Briefcase,
  Calendar,
  Code,
  BookOpen
} from 'lucide-react';

import { motion } from 'framer-motion';

const Dashboard = () => {
    const [user, setUser] = useState({});
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [finalizingPayment, setFinalizingPayment] = useState(false);
    const [searchParams] = useSearchParams();
    const paymentHandledRef = useRef(false);

    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

    const refreshUser = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`${API_BASE_URL}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
            if (res.data.success) {
                const u = res.data.user;
                setUser(u);
                localStorage.setItem('user', JSON.stringify(u));
            }
        } catch (e) {
            console.error("Refresh user error:", e);
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) setUser(JSON.parse(storedUser));
        fetchDocuments();
    }, []);

    useEffect(() => {
        const paymentSuccess = searchParams.get('payment') === 'success';
        if (!paymentSuccess) return;
        if (paymentHandledRef.current) return;

        paymentHandledRef.current = true;

        const sessionId = searchParams.get('session_id');

        const finalize = async () => {
            const token = localStorage.getItem('token');
            try {
                // Verify payment immediately so the UI updates without waiting for webhook timing.
                if (sessionId && token) {
                    setFinalizingPayment(true);
                    // Stripe status can be slightly delayed; retry a few times.
                    for (let attempt = 0; attempt < 8; attempt++) {
                        try {
                            await axios.post(
                                `${API_BASE_URL}/api/payment/verify`,
                                { session_id: sessionId },
                                { headers: { Authorization: `Bearer ${token}` } }
                            );
                            break;
                        } catch (e) {
                            const status = e?.response?.status;
                            const isNotPaidYet = status === 400;
                            if (!isNotPaidYet || attempt === 7) throw e;
                            await new Promise((resolve) => setTimeout(resolve, 2000));
                        }
                    }
                }
            } catch (e) {
                console.error("Payment verify error:", e);
                // Fall back to normal user refresh (webhook may have already updated MongoDB).
            } finally {
                await refreshUser();
                window.history.replaceState({}, '', '/dashboard');
                setFinalizingPayment(false);
            }
        };

        finalize();
    }, [searchParams]);

    const fetchDocuments = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`${API_BASE_URL}/api/upload`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setDocuments(res.data.documents);
            }
        } catch (error) {
            console.error("Error fetching docs:", error);
        } finally {
            setLoading(false);
        }
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
             opacity: 1,
             transition: {
                 staggerChildren: 0.06
             }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0 }
    };

    const modules = [
        {
            to: "/chat",
            title: "AI Tutor",
            desc: "Study, Lecture Notes & Peer Match.",
            icon: MessageSquare,
            primary: true,
        },
        {
            to: "/community",
            title: "Community",
            desc: "Ask, Answer & Earn XP.",
            icon: Users,
            iconClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20",
            hoverBorder: "hover:border-indigo-400/50",
            accentBar: "from-indigo-500 to-blue-400",
        },
        {
            to: "/jobs",
            title: "Jobs & Internships",
            desc: "Launch your career.",
            icon: Briefcase,
            iconClass: "bg-pink-500/10 text-pink-600 dark:text-pink-400 ring-1 ring-pink-500/20",
            hoverBorder: "hover:border-pink-400/50",
            accentBar: "from-pink-500 to-rose-400",
        },
        {
            to: "/hackathons",
            title: "Hackathons",
            desc: "Build & Win Prizes.",
            icon: Code,
            iconClass: "bg-purple-500/10 text-purple-600 dark:text-purple-400 ring-1 ring-purple-500/20",
            hoverBorder: "hover:border-purple-400/50",
            accentBar: "from-purple-500 to-violet-400",
        },
        {
            to: "/planner",
            title: "Study Planner",
            desc: "Organize your exams.",
            icon: Calendar,
            iconClass: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 ring-1 ring-cyan-500/20",
            hoverBorder: "hover:border-cyan-400/50",
            accentBar: "from-cyan-500 to-teal-400",
        },
        {
            to: "/resume",
            title: "Resume AI",
            desc: "Beat the ATS.",
            icon: FileText,
            iconClass: "bg-orange-500/10 text-orange-600 dark:text-orange-400 ring-1 ring-orange-500/20",
            hoverBorder: "hover:border-orange-400/50",
            accentBar: "from-orange-500 to-amber-400",
        },
        {
            to: "/alumni",
            title: "Alumni Network",
            desc: "Connect & get mentored.",
            icon: Users,
            iconClass: "bg-violet-500/10 text-violet-600 dark:text-violet-400 ring-1 ring-violet-500/20",
            hoverBorder: "hover:border-violet-400/50",
            accentBar: "from-violet-500 to-indigo-400",
        },
        {
            to: "/syllabus",
            title: "Syllabus Tracker",
            desc: "Live academic progress.",
            icon: BookOpen,
            iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20",
            hoverBorder: "hover:border-emerald-400/50",
            accentBar: "from-emerald-500 to-teal-400",
        },
    ];

    return (
        <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8 relative"
        >
            {finalizingPayment && (
                <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl p-6 shadow-2xl max-w-md w-full">
                        <div className="text-lg font-display font-bold text-slate-900 dark:text-white">Finalizing your Premium...</div>
                        <div className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                            Please wait a moment while we confirm your payment.
                        </div>
                    </div>
                </div>
            )}

            {/* Header / Welcome */}
            <motion.div
                variants={item}
                className="relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/[0.08] bg-white/85 dark:bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 shadow-card-light dark:shadow-card-dark flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
                <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
                <div className="relative z-10">
                    <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-900 dark:text-white">
                        Welcome back, <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">{user.name?.split(' ')[0]}</span>!
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • Your complete academic & career dashboard.
                    </p>
                </div>
                {/* Upgrade Button */}
                <div className="relative z-10 shrink-0">
                    {!user.subscription?.plan || user.subscription?.plan === 'free' ? (
                        <NavLink to="/pricing" className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold rounded-full shadow-lg shadow-orange-500/20 hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2 text-sm">
                            <Star size={17} className="fill-white" /> Upgrade to Premium
                        </NavLink>
                    ) : (
                        <div className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-full shadow-lg shadow-emerald-500/20 flex items-center gap-2 text-sm">
                            <CheckCircle size={17} /> Premium Member
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                    { label: "Knowledge Base", value: documents.length, icon: FileText, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10 ring-1 ring-blue-500/20", bar: "from-blue-500 to-cyan-400" },
                    { label: "Community Rep", value: `${user.xp || 0} XP`, icon: Star, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10 ring-1 ring-amber-500/20", bar: "from-amber-500 to-orange-400" },
                    { label: "Account Status", value: user.subscription?.plan === 'monthly' || user.subscription?.plan === 'yearly' ? "Premium" : "Free", icon: Shield, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10 ring-1 ring-emerald-500/20", bar: "from-emerald-500 to-teal-400" }
                ].map((stat, idx) => (
                    <motion.div
                        variants={item}
                        key={idx}
                        className="group relative overflow-hidden bg-white/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/[0.08] p-6 rounded-2xl flex items-center gap-4 hover:border-indigo-500/35 hover:-translate-y-0.5 transition-all shadow-card-light dark:shadow-card-dark"
                    >
                        <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${stat.bar} opacity-0 group-hover:opacity-100 transition-opacity`} />
                        <div className={`p-3.5 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">{stat.value}</div>
                            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5">{stat.label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Core Features — Bento Command Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {modules.map((mod) =>
                            mod.primary ? (
                                <NavLink
                                    key={mod.to}
                                    to={mod.to}
                                    className="sm:col-span-2 group bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white rounded-3xl p-7 shadow-xl shadow-indigo-600/25 hover:shadow-2xl hover:shadow-indigo-600/35 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[168px]"
                                >
                                    <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/15 rounded-full blur-3xl" />
                                    <div className="flex justify-between items-start relative z-10">
                                        <div className="p-3.5 bg-white/20 rounded-2xl backdrop-blur-sm ring-1 ring-white/25">
                                            <mod.icon size={24} />
                                        </div>
                                        <ArrowRight size={20} className="opacity-80 group-hover:opacity-100 transition-all group-hover:translate-x-1.5" />
                                    </div>
                                    <div className="relative z-10 mt-6">
                                        <h3 className="font-display text-2xl font-extrabold mb-1">{mod.title}</h3>
                                        <p className="text-blue-100 text-sm">{mod.desc}</p>
                                    </div>
                                </NavLink>
                            ) : (
                                <NavLink
                                    key={mod.to}
                                    to={mod.to}
                                    className={`group bg-white/95 dark:bg-[#070d1f] border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white rounded-3xl p-6 hover:-translate-y-1 hover:shadow-xl ${mod.hoverBorder} transition-all duration-300 relative overflow-hidden shadow-card-light dark:shadow-card-dark flex flex-col justify-between min-h-[168px]`}
                                >
                                    <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${mod.accentBar} opacity-0 group-hover:opacity-100 transition-opacity`} />
                                    <div className="flex justify-between items-start relative z-10">
                                        <div className={`p-3 rounded-2xl transition-transform duration-300 group-hover:scale-110 ${mod.iconClass}`}>
                                            <mod.icon size={22} />
                                        </div>
                                        <ArrowRight size={18} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
                                    </div>
                                    <div className="relative z-10 mt-6">
                                        <h3 className="font-display text-lg font-bold mb-1">{mod.title}</h3>
                                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">{mod.desc}</p>
                                    </div>
                                </NavLink>
                            )
                        )}
                    </div>

                    {/* Recent Uploads */}
                    <motion.div
                        variants={item}
                        className="bg-white/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 shadow-card-light dark:shadow-card-dark"
                    >
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="font-display text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                                <Clock size={20} className="text-indigo-500" />
                                Recent Files
                            </h2>
                            <NavLink to="/resources" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">View All</NavLink>
                        </div>
                        
                        <div className="space-y-3">
                            {loading ? (
                                <div className="text-center py-8 text-slate-500">Loading...</div>
                            ) : documents.length > 0 ? (
                                documents.slice(0, 3).map((doc) => (
                                    <div key={doc._id} className="bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/[0.06] p-4 rounded-2xl flex items-center justify-between group hover:border-indigo-500/35 hover:bg-white dark:hover:bg-white/[0.06] transition-all">
                                        <div className="flex items-center gap-4 min-w-0">
                                            <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500/20 flex items-center justify-center">
                                                <FileText size={19} />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{doc.originalName}</h4>
                                                <p className="text-xs text-slate-500">
                                                    {(doc.size / 1024 / 1024).toFixed(2)} MB • {new Date(doc.uploadDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-10 bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-2xl border-dashed">
                                    <p className="text-slate-500 dark:text-slate-400 mb-2 text-sm">No documents found.</p>
                                    <NavLink to="/resources" className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold hover:underline">Get Started</NavLink>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Sidebar Widgets (Desktop) */}
                <div className="space-y-5">
                    {/* System Status Widget */}
                    <motion.div variants={item} className="bg-white/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 shadow-card-light dark:shadow-card-dark">
                        <div className="flex items-center gap-2.5 mb-4">
                            <Server size={19} className="text-indigo-500" />
                            <h3 className="font-display font-bold text-slate-900 dark:text-white">System Status</h3>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-500/10 border border-emerald-200/60 dark:border-emerald-500/20">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">AI Engine</span>
                                </div>
                                <span className="text-[11px] font-bold tracking-wider text-emerald-600 dark:text-emerald-400">ONLINE</span>
                            </div>
                            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-blue-50/80 dark:bg-blue-500/10 border border-blue-200/60 dark:border-blue-500/20">
                                <div className="flex items-center gap-2.5">
                                    <Database size={14} className="text-blue-500" />
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Database</span>
                                </div>
                                <span className="text-[11px] font-bold tracking-wider text-blue-600 dark:text-blue-400">CONNECTED</span>
                            </div>
                        </div>
                    </motion.div>
                    
                    {/* Usage Limits (Free Tier) */}
                    {(!user.subscription?.plan || user.subscription?.plan === 'free') && (
                        <motion.div variants={item} className="bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-500/25 rounded-3xl p-6 shadow-card-light dark:shadow-none">
                            <h3 className="font-display font-bold mb-2 text-slate-900 dark:text-white">Free Tier Limits</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                                Resume: {3 - (user.usage?.resumeAnalysis || 0)} left • Interview: {3 - (user.usage?.mockInterviews || 0)} left
                            </p>
                            <NavLink to="/pricing" className="block w-full text-center py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:shadow-lg text-white rounded-xl text-sm font-bold transition-all">
                                Upgrade for Unlimited
                            </NavLink>
                        </motion.div>
                    )}

                    {/* Interview Promo */}
                    <motion.div variants={item} className="bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 dark:from-indigo-950/50 dark:via-purple-950/40 dark:to-slate-900/70 border border-indigo-200/70 dark:border-indigo-400/20 rounded-3xl p-6 shadow-card-light dark:shadow-card-dark">
                        <h3 className="font-display font-bold mb-2 text-slate-900 dark:text-white">Interview Prep</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                            Practice with our AI interviewer to ace your next job.
                        </p>
                        <NavLink to="/interview" className="block w-full text-center py-2.5 bg-white dark:bg-white/10 hover:bg-indigo-600 dark:hover:bg-indigo-600 hover:text-white rounded-xl text-sm font-semibold transition-all border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white shadow-sm">
                            Start Mock Interview
                        </NavLink>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
