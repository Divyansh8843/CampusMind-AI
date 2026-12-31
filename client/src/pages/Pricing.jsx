import React from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Check, Shield, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SupportBot from '../components/SupportBot';

const Pricing = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    
    const handleSubscribe = async (plan) => {
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
            const { data } = await axios.post(
                `${API_BASE_URL}/api/payment/checkout`, 
                { plan },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            
            window.location.href = data.url;
        } catch (error) {
            console.error("Subscription Error:", error);
            alert("Failed to initiate checkout. Please try again.");
        }
    };

    const features = [
        "Unlimited AI Resume Analysis",
        "Unlimited Mock Interviews",
        "Priority AI Response Time",
        "Exclusive 'Corporate' Aptitude Tests",
        "Verified Skill Badge"
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 relative overflow-x-clip">
            <Navbar />
            <div className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8">
                <div className="pointer-events-none absolute inset-0 bg-grid-pattern mask-radial-fade opacity-60" />
                <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[48rem] h-[24rem] bg-indigo-500/15 rounded-full blur-[120px]" />

                <div className="relative max-w-7xl mx-auto text-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
                    >
                        Invest in Your Career
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-16 max-w-2xl mx-auto"
                    >
                        Choose the plan that fits your ambition. Unlock the full potential of CampusMind AI logic.
                    </motion.p>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
                        {/* Free Plan */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white/90 dark:bg-slate-900/75 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/80 dark:border-white/[0.08] shadow-card-light dark:shadow-card-dark relative flex flex-col hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">Student Starter</h3>
                            <div className="font-display text-4xl font-extrabold text-slate-900 dark:text-white mb-6">Free</div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">Perfect for exploring the platform features.</p>

                            <div className="space-y-4 mb-8 flex-1 text-left text-sm">
                                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                    <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                    <span>3 AI Resume Scans</span>
                                </div>
                                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                    <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                    <span>3 Mock Interview Sessions</span>
                                </div>
                                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                    <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                    <span>Basic Dashboard Access</span>
                                </div>
                            </div>

                            <button 
                                className="w-full py-3.5 rounded-xl border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 font-bold bg-slate-50 dark:bg-white/[0.03] cursor-default"
                                disabled
                            >
                                Current Plan
                            </button>
                        </motion.div>

                        {/* Pro Plan (Monthly) */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="relative rounded-3xl p-[1.5px] bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-600 shadow-2xl shadow-indigo-500/25 transform md:-translate-y-4"
                        >
                            <div className="bg-slate-900 dark:bg-white rounded-[22.5px] p-8 h-full flex flex-col relative">
                                <div className="absolute top-0 right-0 left-0 -mt-3.5 flex justify-center">
                                    <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-lg">Most Popular</span>
                                </div>
                                <h3 className="font-display text-xl font-bold text-white dark:text-slate-900 mb-2 mt-2">Professional</h3>
                                <div className="font-display text-4xl font-extrabold text-white dark:text-slate-900 mb-1 flex items-baseline justify-center gap-1">
                                    $9<span className="text-base font-medium text-slate-400 dark:text-slate-500">/mo</span>
                                </div>
                                <p className="text-slate-400 dark:text-slate-500 text-sm mb-8">For serious students ready to get hired.</p>

                                <div className="space-y-4 mb-8 flex-1 text-left text-sm">
                                    {features.map((feature, i) => (
                                        <div key={i} className="flex items-start gap-3 text-slate-200 dark:text-slate-700">
                                            <Check className="w-5 h-5 text-blue-400 dark:text-indigo-600 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <button 
                                    onClick={() => handleSubscribe('monthly')}
                                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                                >
                                    <Zap size={18} /> Upgrade Now
                                </button>
                            </div>
                        </motion.div>

                        {/* Yearly Plan */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-white/90 dark:bg-slate-900/75 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/80 dark:border-white/[0.08] shadow-card-light dark:shadow-card-dark relative flex flex-col hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">Career Master</h3>
                            <div className="font-display text-4xl font-extrabold text-slate-900 dark:text-white mb-1 flex items-baseline justify-center gap-1">
                                $99<span className="text-base font-medium text-slate-500 dark:text-slate-400">/yr</span>
                            </div>
                            <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold mb-8">Save 15% with annual billing</p>

                            <div className="space-y-4 mb-8 flex-1 text-left text-sm">
                                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                    <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                    <span>Everything in Professional</span>
                                </div>
                                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                    <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                    <span>1-on-1 Mentor Session</span>
                                </div>
                                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                    <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                    <span>Lifetime Profile Hosting</span>
                                </div>
                            </div>

                            <button 
                                onClick={() => handleSubscribe('yearly')}
                                className="w-full py-3.5 rounded-xl border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 font-bold hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-all"
                            >
                                Go Annual
                            </button>
                        </motion.div>
                    </div>

                    <div className="mt-16 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-white/[0.08] shadow-card-light dark:shadow-card-dark flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
                        <div className="flex items-center gap-4 text-left">
                            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20">
                                <Shield className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">Secure Payments via Stripe</h4>
                                <p className="text-slate-500 dark:text-slate-400 text-sm">Your financial data is encrypted and handled by a world-class payment processor.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
            <SupportBot />
        </div>
    );
};

export default Pricing;
