import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Heart, Clock, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const Footer = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const wordmarkRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: wordmarkRef,
        offset: ['start end', 'end end'],
    });
    const wordY = useTransform(scrollYProgress, [0, 1], [65, 0]);
    const wordScale = useTransform(scrollYProgress, [0, 1], [0.88, 1.03]);
    const wordOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [0.15, 0.9, 1]);

    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem('token'));
    }, []);

    const authPath = (protectedPath) => (isLoggedIn ? protectedPath : '/login');

    return (
        <React.Fragment>
            {/* Scroll-Animated Giant Gradient Brand Wordmark Above Footer */}
            <div
                ref={wordmarkRef}
                className="relative overflow-hidden bg-slate-50 dark:bg-[#030712] border-t border-slate-200/80 dark:border-white/5 pt-16 pb-4 select-none pointer-events-none"
            >
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-40 bg-gradient-to-r from-sky-500/20 via-indigo-500/30 to-purple-500/20 blur-[90px] rounded-full" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white dark:from-[#060b18] to-transparent z-10" />
                <motion.div
                    style={{ y: wordY, scale: wordScale, opacity: wordOpacity }}
                    className="max-w-7xl mx-auto px-4 text-center"
                >
                    <p
                        className="font-display font-black tracking-[-0.04em] leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-indigo-500 via-purple-500/60 to-transparent dark:from-indigo-400 dark:via-purple-500/45 dark:to-transparent animate-text-shimmer whitespace-nowrap"
                        style={{ fontSize: 'clamp(2.3rem, 9.2vw, 8.6rem)' }}
                    >
                        CampusMind AI
                    </p>
                </motion.div>
            </div>

            <footer className="pt-16 pb-8 border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#060b18] transition-colors duration-300 font-sans overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
                        <div className="lg:col-span-4 space-y-5 min-w-0 md:pr-8">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 ring-1 ring-slate-200/80 dark:ring-white/10 p-1.5 flex-shrink-0 flex items-center justify-center">
                                    <img src="/logo.png" alt="CampusMind Logo" className="w-full h-full object-contain" />
                                </div>
                                <span className="font-display font-black text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">
                                    CampusMind AI
                                </span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-sm">
                                India-wide intelligent academic copilot designed for students and verified alumni to bridge the gap between academia and industry.
                            </p>
                            <div className="flex items-center gap-3 pt-1">
                                <a href="https://github.com/Divyansh8843" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all" aria-label="GitHub">
                                    <Github size={18} />
                                </a>
                                <a href="https://www.linkedin.com/in/divyansh-agrawal-4556a0299" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 hover:text-[#0077b5] dark:hover:text-[#0077b5] hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all" aria-label="LinkedIn">
                                    <Linkedin size={18} />
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-2 min-w-0">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-5 uppercase tracking-wider text-xs">Platform</h3>
                            <ul className="space-y-3.5 text-sm text-slate-600 dark:text-slate-400 font-medium">
                                <li><Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link></li>
                                <li><Link to="/pricing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</Link></li>
                                <li><Link to="/developer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Developer</Link></li>
                                <li><Link to={authPath('/dashboard')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Dashboard</Link></li>
                                <li><Link to={authPath('/chat')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">AI Study Chat</Link></li>
                            </ul>
                        </div>

                        <div className="lg:col-span-2 min-w-0">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-5 uppercase tracking-wider text-xs">Support</h3>
                            <ul className="space-y-3.5 text-sm text-slate-600 dark:text-slate-400 font-medium">
                                <li><a href="/#faq" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Help Center</a></li>
                                <li><a href="/#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a></li>
                                <li><Link to="/login" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{isLoggedIn ? 'Account' : 'Sign In'}</Link></li>
                                <li><a href="mailto:campusmindofficial@gmail.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors break-words">Contact Us</a></li>
                            </ul>
                        </div>

                        <div className="lg:col-span-2 min-w-0">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-5 uppercase tracking-wider text-xs">Legal</h3>
                            <ul className="space-y-3.5 text-sm text-slate-600 dark:text-slate-400 font-medium">
                                <li><Link to="/privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
                                <li><Link to="/terms" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</Link></li>
                            </ul>
                        </div>

                        <div className="lg:col-span-2 min-w-0">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-5 uppercase tracking-wider text-xs">Reach Us</h3>
                            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                                <li className="flex items-start gap-3">
                                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                                        <Mail size={15} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-semibold text-slate-800 dark:text-slate-200 text-xs">Email Support</p>
                                        <a href="mailto:campusmindofficial@gmail.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors break-words text-xs mt-0.5 block">
                                            campusmindofficial@gmail.com
                                        </a>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                                        <Clock size={15} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-semibold text-slate-800 dark:text-slate-200 text-xs">Working Hours</p>
                                        <span className="break-words text-xs mt-0.5 block">Mon–Sat, 10 AM – 7 PM</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-slate-200/80 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                            &copy; {new Date().getFullYear()} CampusMind AI. All rights reserved.
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
                            Built with <Heart size={15} className="text-red-500 fill-red-500 animate-pulse mx-0.5" /> by{' '}
                            <Link to="/developer" className="text-slate-900 dark:text-white font-bold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                Divyansh
                            </Link>
                        </p>
                    </div>
                </div>
            </footer>
            <BackToTopButton />
        </React.Fragment>
    );
};

const BackToTopButton = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setVisible(window.pageYOffset > 300);
        };

        window.addEventListener('scroll', toggleVisibility, { passive: true });
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    onClick={scrollToTop}
                    className="fixed bottom-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto p-3 sm:p-3.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white shadow-xl shadow-slate-900/10 dark:shadow-black/40 z-50 hover:scale-110 hover:border-indigo-500/40 transition-all"
                    title="Back to Top"
                    aria-label="Back to Top"
                >
                    <ArrowUp size={20} />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default Footer;
