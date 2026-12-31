import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Turnstile } from '@marsidev/react-turnstile';
import { Brain, Sparkles, BookOpen, GraduationCap, XCircle, ShieldCheck, MailCheck, UserCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { isAlumniFullyVerified, hasCompleteStudentProfile } from '../utils/accessControl';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isHuman, setIsHuman] = useState(false);

  const backgroundVariants = {
    animate: {
      scale: [1, 1.1, 1],
      rotate: [0, 5, -5, 0],
      transition: { duration: 15, repeat: Infinity, ease: 'easeInOut' }
    }
  };

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
  const studentDomainGuide = (import.meta.env.VITE_STUDENT_ALLOWED_DOMAINS || '.ac.in,.edu.in,.edu')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const alumniDomainGuide = (import.meta.env.VITE_ALUMNI_ALLOWED_DOMAINS || 'gmail.com')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const handleGoogleSuccess = async (response) => {
    setLoading(true);
    setError('');
    
    try {
      if (!response.credential) throw new Error('No credential received');

      const res = await axios.post(`${API_BASE_URL}/api/auth/google`, {
        token: response.credential
      });

      if (res.data.success) {
        const user = res.data.data.user;
        localStorage.setItem('token', res.data.data.token);
        localStorage.setItem('user', JSON.stringify(user));
        
        if (user.role === 'admin') {
             navigate('/admin', { replace: true });
        } else if (user.role === 'alumni') {
             if (!isAlumniFullyVerified(user)) {
                 navigate('/profile', { replace: true });
             } else {
                 navigate('/alumni', { replace: true });
             }
        } else {
             if (!hasCompleteStudentProfile(user)) {
                 navigate('/profile', { replace: true });
             } else {
                 const from = location.state?.from?.pathname || '/dashboard';
                 navigate(from, { replace: true });
             }
        }
      }
    } catch (err) {
      console.error('Login Failed:', err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Login failed. Please verify your college domain access.');
      }
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      <main className="flex-1 relative w-full overflow-hidden flex items-center justify-center p-4 pt-28 pb-20 transition-colors duration-300">
          {/* Background Ambience */}
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern mask-radial-fade opacity-60" />
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div 
              variants={backgroundVariants}
              animate="animate"
              className="absolute -top-1/4 -left-1/4 w-3/4 h-3/4 bg-blue-300/30 dark:bg-blue-600/20 rounded-full blur-[130px]" 
            />
            <motion.div 
              variants={backgroundVariants}
              animate="animate"
              className="absolute -bottom-1/4 -right-1/4 w-3/4 h-3/4 bg-purple-300/30 dark:bg-purple-600/20 rounded-full blur-[130px]" 
            />
          </div>

          {/* Main Grid */}
          <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full p-8 sm:p-10 text-center bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-white/[0.08] rounded-3xl shadow-2xl shadow-slate-900/10 dark:shadow-black/50 flex flex-col justify-center"
            >
              <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 ring-1 ring-slate-200/80 dark:ring-white/10 p-2 flex items-center justify-center animate-float shadow-lg">
                  <img src="/logo.png" alt="CampusMind Logo" className="w-full h-full object-contain" />
                </div>
              </div>

              <h1 className="font-display text-4xl font-extrabold mb-2 tracking-tight">
                <span className="text-slate-900 dark:text-white">Campus</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">Mind AI</span>
              </h1>
              
              <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-xs mx-auto text-sm">
                Your Intelligent Academic Copilot using GenAI & RAG.
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="bg-slate-50/90 dark:bg-white/[0.04] p-3.5 rounded-2xl border border-slate-200/70 dark:border-white/[0.06] flex flex-col items-center gap-2 hover:border-blue-500/30 transition-colors">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Smart Study</span>
                </div>
                <div className="bg-slate-50/90 dark:bg-white/[0.04] p-3.5 rounded-2xl border border-slate-200/70 dark:border-white/[0.06] flex flex-col items-center gap-2 hover:border-purple-500/30 transition-colors">
                  <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Exam Prep</span>
                </div>
                <div className="bg-slate-50/90 dark:bg-white/[0.04] p-3.5 rounded-2xl border border-slate-200/70 dark:border-white/[0.06] flex flex-col items-center gap-2 hover:border-amber-500/30 transition-colors">
                  <Sparkles className="w-5 h-5 text-amber-500 dark:text-amber-400" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">AI Tutor</span>
                </div>
                <div className="bg-slate-50/90 dark:bg-white/[0.04] p-3.5 rounded-2xl border border-slate-200/70 dark:border-white/[0.06] flex flex-col items-center gap-2 hover:border-emerald-500/30 transition-colors">
                  <Brain className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">RAG Search</span>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-200 text-sm flex items-center gap-3 text-left"
                >
                  <XCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}

              {/* Login Button Area */}
              <div className="flex flex-col gap-4 max-w-sm mx-auto w-full">
                <div className="flex justify-center w-full overflow-hidden mb-1">
                  <Turnstile
                    siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'} 
                    onSuccess={() => setIsHuman(true)}
                    onError={() => setIsHuman(false)}
                    onExpire={() => setIsHuman(false)}
                    options={{
                      theme: 'auto',
                      size: 'flexible',
                    }}
                  />
                </div>

                <div className="flex justify-center w-full transition-all duration-500 min-h-[44px]">
                  {isHuman ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full flex justify-center"
                    >
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() => {
                          console.log('Login Failed');
                          setError("Google Sign-In was unsuccessful.");
                        }}
                        theme="filled_black" 
                        shape="pill"
                        text="continue_with"
                        size="large"
                        width="100%"
                      />
                    </motion.div>
                  ) : (
                    <div className="w-full h-11 rounded-full bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm cursor-not-allowed">
                      Verification required
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="w-full rounded-3xl border border-slate-200/80 bg-white/90 p-7 sm:p-8 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/[0.08] dark:bg-slate-900/80 dark:shadow-black/50 flex flex-col justify-center"
            >
              <div className="mb-6 flex items-center gap-3.5">
                <div className="rounded-2xl bg-indigo-500/10 ring-1 ring-indigo-500/20 p-3 text-indigo-600 dark:text-indigo-400">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white md:text-2xl">Domain Access Guide</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 md:text-sm">Secure, role-aware sign-in for students and alumni across India</p>
                </div>
              </div>

              <div className="space-y-4 text-left">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="mb-2 flex items-center gap-2">
                    <MailCheck className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-bold text-slate-900 dark:text-white">Students</h3>
                  </div>
                  <p className="mb-3 mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400 md:text-sm">
                    Sign in with your official college or university email address.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {studentDomainGuide.map((domain) => (
                      <span key={domain} className="rounded-full border border-blue-200 bg-blue-100/90 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-500/25 dark:bg-blue-500/15 dark:text-blue-200">
                        *{domain}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-purple-200/80 bg-purple-50/70 p-5 dark:border-purple-500/20 dark:bg-purple-500/10">
                  <div className="mb-2 flex items-center gap-2">
                    <UserCheck className="h-4 w-4 shrink-0 text-purple-600 dark:text-purple-400" />
                    <h3 className="font-bold text-slate-900 dark:text-white">Alumni</h3>
                  </div>
                  <p className="mb-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300 md:text-sm">
                    Alumni may sign in with a <strong className="font-semibold text-purple-700 dark:text-purple-300">personal email address</strong> (Gmail, Outlook, Yahoo, and other approved providers). Your college email is not required after graduation.
                  </p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {alumniDomainGuide.map((domain) => (
                      <span key={domain} className="rounded-full border border-purple-200 bg-purple-100/90 px-3 py-1 text-xs font-semibold text-purple-700 dark:border-purple-500/25 dark:bg-purple-500/15 dark:text-purple-200">
                        {domain}
                      </span>
                    ))}
                  </div>
                  <div className="rounded-xl border border-purple-100 bg-white/85 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-purple-500/20 dark:bg-slate-950/50 dark:text-slate-300 md:text-sm">
                    <strong className="font-semibold text-purple-700 dark:text-purple-300">AI Alumni Verification</strong> — automated trust scoring using resume intelligence, profile consistency checks, and professional identity signals.
                    <ol className="mt-2 list-decimal space-y-1 pl-4 text-slate-500 dark:text-slate-400">
                      <li>Sign in with Google OAuth and complete your alumni onboarding form.</li>
                      <li>Upload your resume (mandatory) and add LinkedIn (recommended).</li>
                      <li>Click <strong className="font-semibold">Run AI Verification</strong> on your profile.</li>
                      <li>Trust Score ≥ 90 → Verified Alumni badge. Score 70–89 → additional proof. Below 70 → retry.</li>
                    </ol>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Login;
