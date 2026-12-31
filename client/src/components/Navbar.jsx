import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sun,
    Moon,
    LogOut,
    User,
    Menu,
    X,
    ChevronDown
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));
    const isLoggedIn = !!localStorage.getItem('token');

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleUserUpdate = () => {
            setUser(JSON.parse(localStorage.getItem('user') || 'null'));
        };
        window.addEventListener('user-updated', handleUserUpdate);
        window.addEventListener('storage', handleUserUpdate);
        return () => {
            window.removeEventListener('user-updated', handleUserUpdate);
            window.removeEventListener('storage', handleUserUpdate);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.dispatchEvent(new Event('user-updated'));
        navigate('/login');
    };

    const isLanding = location.pathname === '/';

    // Helper for anchor and router links
    const LinkItem = ({ to, children, mobile, isRouterLink, className = "" }) => {
        const baseClass = mobile
            ? `block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors ${className}`
            : `px-3.5 py-1.5 rounded-full text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/10 transition-all duration-200 ${className}`;

        const activeClass = "text-indigo-600 dark:text-indigo-400 bg-indigo-50/90 dark:bg-indigo-500/15 font-semibold";

        if (isRouterLink) {
            return (
                <NavLink
                    to={to}
                    className={({ isActive }) =>
                        `${baseClass} ${isActive ? activeClass : ''}`
                    }
                    onClick={() => mobile && setIsMobileMenuOpen(false)}
                >
                    {children}
                </NavLink>
            );
        }

        if (to.startsWith('#')) {
            return (
                <a
                    href={isLanding ? to : `/${to}`}
                    className={baseClass}
                    onClick={() => mobile && setIsMobileMenuOpen(false)}
                >
                    {children}
                </a>
            );
        }

        return (
            <NavLink
                to={to}
                className={baseClass}
                onClick={() => mobile && setIsMobileMenuOpen(false)}
            >
                {children}
            </NavLink>
        );
    };

    return (
        <nav
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 shadow-sm shadow-slate-900/5 dark:shadow-black/30'
                    : 'bg-white/80 dark:bg-slate-950/75 backdrop-blur-md border-b border-slate-200/60 dark:border-white/10'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center h-16 relative">
                    {/* LEFT: Logo */}
                    <div className="flex-shrink-0 flex items-center justify-start gap-2 mr-auto">
                        <NavLink
                            to={!isLoggedIn ? "/" : (user?.role === 'admin' ? "/admin" : user?.role === 'alumni' ? "/alumni" : "/dashboard")}
                            className="flex items-center gap-2.5 group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/15 dark:to-purple-500/15 ring-1 ring-slate-200/80 dark:ring-white/10 p-1 flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shadow-sm">
                                <img src="/logo.png" alt="CampusMind Logo" className="w-full h-full object-contain" />
                            </div>
                            <span className="font-display font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-700 dark:from-white dark:via-blue-100 dark:to-slate-300">
                                CampusMind AI
                            </span>
                        </NavLink>
                    </div>

                    {/* CENTER: Pill Navigation Container */}
                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 rounded-full bg-slate-100/80 dark:bg-white/5 p-1 border border-slate-200/80 dark:border-white/10 backdrop-blur-md">
                        <LinkItem to="/" isRouterLink>Home</LinkItem>

                        {isLoggedIn && (
                            <>
                                {user?.role === 'admin' ? (
                                    <>
                                        <LinkItem to="/admin" isRouterLink>Console</LinkItem>
                                        <LinkItem to="/admin/documents" isRouterLink>Vault</LinkItem>
                                        <LinkItem to="/admin/audit" isRouterLink>Audit Logs</LinkItem>
                                    </>
                                ) : user?.role === 'alumni' ? (
                                    <>
                                        <LinkItem to="/alumni" isRouterLink>Dashboard</LinkItem>
                                    </>
                                ) : (
                                    <>
                                        <LinkItem to="/dashboard" isRouterLink>Dashboard</LinkItem>
                                        <LinkItem to="/chat" isRouterLink>Chat</LinkItem>
                                        <LinkItem to="/jobs" isRouterLink>Jobs</LinkItem>
                                        <LinkItem to="/community" isRouterLink>Community</LinkItem>
                                        <LinkItem to="/syllabus" isRouterLink>Syllabus</LinkItem>
                                        <LinkItem to="/alumni" isRouterLink>Alumni</LinkItem>
                                    </>
                                )}
                            </>
                        )}
                        {!isLoggedIn && (
                            <>
                                <LinkItem to="/about" isRouterLink>About</LinkItem>
                                <LinkItem to="/preview" isRouterLink>Preview</LinkItem>
                                <LinkItem to="/developer" isRouterLink>Developer</LinkItem>
                            </>
                        )}
                    </div>

                    {/* RIGHT: Actions */}
                    <div className="hidden lg:flex items-center justify-end gap-3 ml-auto">
                        {/* Theme Toggle Switch */}
                        <button
                            onClick={toggleTheme}
                            role="switch"
                            aria-checked={theme === 'dark'}
                            aria-label="Toggle Theme"
                            className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border transition-colors duration-300 ${
                                theme === 'dark'
                                    ? 'bg-indigo-600/30 border-indigo-400/40'
                                    : 'bg-slate-200 border-slate-300'
                            }`}
                        >
                            <span
                                className={`flex h-6 w-6 transform items-center justify-center rounded-full shadow-md transition-all duration-300 ${
                                    theme === 'dark'
                                        ? 'translate-x-7 bg-slate-950 text-sky-300'
                                        : 'translate-x-1 bg-white text-amber-500'
                                }`}
                            >
                                {theme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}
                            </span>
                        </button>

                        {isLoggedIn ? (
                            <div className="relative group">
                                <button aria-label="User Profile Menu" className="flex items-center gap-2 p-1 pr-3 rounded-full border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/10 transition-all">
                                    <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-indigo-500/20 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                        {user?.picture ? (
                                            <img src={user.picture} alt="User" className="w-full h-full object-cover" />
                                        ) : (
                                            <User size={16} className="text-slate-500" />
                                        )}
                                    </div>
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 max-w-[100px] truncate">
                                        {user?.name?.split(' ')[0] || 'User'}
                                    </span>
                                    <ChevronDown size={14} className="text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
                                </button>

                                {/* Dropdown Menu */}
                                <div className="absolute right-0 mt-2 w-60 py-2 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200/80 dark:border-white/10 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 origin-top-right backdrop-blur-xl">
                                    <div className="px-4 py-3 border-b border-slate-100 dark:border-white/10">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user?.name}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
                                    </div>
                                    <div className="py-1.5 px-1.5 space-y-0.5">
                                        {user?.role === 'student' ? (
                                            <NavLink to="/dashboard" className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                Dashboard
                                            </NavLink>
                                        ) : user?.role === 'alumni' ? (
                                            <NavLink to="/alumni" className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                Alumni Dashboard
                                            </NavLink>
                                        ) : (
                                            <NavLink to="/admin" className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                Admin Dashboard
                                            </NavLink>
                                        )}
                                        <NavLink to="/profile" className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                            My Profile
                                        </NavLink>
                                        {user?.role === 'student' && (
                                            <>
                                                <NavLink to="/syllabus" className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                    Syllabus Tracker
                                                </NavLink>
                                                <NavLink to="/alumni" className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                    Alumni Network
                                                </NavLink>
                                            </>
                                        )}
                                    </div>
                                    <div className="pt-1.5 mt-1 px-1.5 border-t border-slate-100 dark:border-white/10">
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 transition-colors"
                                        >
                                            <LogOut size={16} /> Sign Out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <NavLink
                                to="/login"
                                className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.03] transition-all duration-200"
                            >
                                Login
                            </NavLink>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center gap-2.5 ml-auto">
                        <button
                            onClick={toggleTheme}
                            role="switch"
                            aria-checked={theme === 'dark'}
                            aria-label="Toggle Theme"
                            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors duration-300 ${
                                theme === 'dark'
                                    ? 'bg-indigo-600/30 border-indigo-400/40'
                                    : 'bg-slate-200 border-slate-300'
                            }`}
                        >
                            <span
                                className={`flex h-5 w-5 transform items-center justify-center rounded-full shadow-md transition-all duration-300 ${
                                    theme === 'dark'
                                        ? 'translate-x-6 bg-slate-950 text-sky-300'
                                        : 'translate-x-1 bg-white text-amber-500'
                                }`}
                            >
                                {theme === 'dark' ? <Moon size={11} /> : <Sun size={11} />}
                            </span>
                        </button>
                        <button
                            aria-label="Toggle Mobile Menu"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] text-slate-700 dark:text-white"
                        >
                            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="lg:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 overflow-hidden shadow-xl"
                    >
                        <div className="px-4 py-5 space-y-1.5">
                            <LinkItem to="/" isRouterLink mobile>Home</LinkItem>

                            {isLoggedIn ? (
                                user?.role === 'admin' ? (
                                    <>
                                        <LinkItem to="/admin" isRouterLink mobile>Console Dashboard</LinkItem>
                                        <LinkItem to="/admin/documents" isRouterLink mobile>Document Vault</LinkItem>
                                        <LinkItem to="/admin/audit" isRouterLink mobile>Security Audit</LinkItem>
                                        <LinkItem to="/profile" isRouterLink mobile>Admin Profile</LinkItem>
                                    </>
                                ) : user?.role === 'alumni' ? (
                                    <>
                                        <LinkItem to="/alumni" isRouterLink mobile>Dashboard</LinkItem>
                                        <LinkItem to="/profile" isRouterLink mobile>My Profile</LinkItem>
                                    </>
                                ) : (
                                    <>
                                        <LinkItem to="/dashboard" isRouterLink mobile>Dashboard</LinkItem>
                                        <LinkItem to="/chat" isRouterLink mobile>CampusMind AI</LinkItem>
                                        <LinkItem to="/profile" isRouterLink mobile>My Profile</LinkItem>
                                        <LinkItem to="/jobs" isRouterLink mobile>Jobs</LinkItem>
                                        <LinkItem to="/community" isRouterLink mobile>Community</LinkItem>
                                        <LinkItem to="/syllabus" isRouterLink mobile>Syllabus Tracker</LinkItem>
                                        <LinkItem to="/alumni" isRouterLink mobile>Alumni Network</LinkItem>
                                    </>
                                )
                            ) : (
                                <>
                                    <LinkItem to="/about" isRouterLink mobile>About</LinkItem>
                                    <LinkItem to="/preview" isRouterLink mobile>Preview</LinkItem>
                                    <LinkItem to="/developer" isRouterLink mobile>Developer</LinkItem>
                                    <div className="pt-3 mt-3 border-t border-slate-200 dark:border-white/10">
                                        <NavLink
                                            to="/login"
                                            className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold shadow-lg shadow-indigo-500/25"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Login
                                        </NavLink>
                                    </div>
                                </>
                            )}

                            {isLoggedIn && (
                                <>
                                    <div className="border-t border-slate-200 dark:border-white/10 my-3 pt-3"></div>
                                    <div className="flex items-center gap-3 px-3 pb-3">
                                        <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 ring-2 ring-indigo-500/20 flex items-center justify-center">
                                            {user?.picture ? (
                                                <img src={user.picture} alt="User" className="w-full h-full object-cover" />
                                            ) : (
                                                <User size={20} className="text-slate-500" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-slate-900 dark:text-white">{user?.name}</p>
                                            <p className="text-xs text-slate-500 truncate max-w-[200px]">{user?.email}</p>
                                        </div>
                                    </div>
                                    <button onClick={handleLogout} className="w-full text-left px-3 py-2.5 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium flex items-center gap-2 transition-colors">
                                        <LogOut size={18} /> Sign Out
                                    </button>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
