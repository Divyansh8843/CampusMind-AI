import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import App from './App';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import AppPreloader from './components/AppPreloader';
import { setupSessionInterceptor, syncSession } from './utils/sessionManager';

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const preloadMs = Number(import.meta.env.VITE_PRELOADER_MS || 2200);

setupSessionInterceptor();

// In development, clear any stale PWA service worker caches so UI updates show immediately.
if (import.meta.env.DEV && typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => registration.unregister());
  });
  if ('caches' in window) {
    caches.keys().then((keys) => {
      keys.forEach((key) => caches.delete(key));
    });
  }
}

const Root = () => {
  // Show preloader ONLY on the Home page ('/')
  const isHomePage = typeof window !== 'undefined' && window.location.pathname === '/';
  const [loading, setLoading] = React.useState(isHomePage);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    syncSession();

    // Silky smooth global inertia scrolling via Lenis
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    let interval;
    let timeoutId;
    if (isHomePage) {
      const duration = Math.min(preloadMs, 1500);
      const start = Date.now();
      interval = window.setInterval(() => {
        const pct = Math.min(100, ((Date.now() - start) / duration) * 100);
        setProgress(pct);
        if (pct >= 100) {
          window.clearInterval(interval);
          timeoutId = window.setTimeout(() => setLoading(false), 180);
        }
      }, 30);
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (interval) window.clearInterval(interval);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [isHomePage]);

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <ThemeProvider>
        <AnimatePresence>
          {loading && <AppPreloader key="preloader" progress={progress} />}
        </AnimatePresence>
        <BrowserRouter key="app">
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </GoogleOAuthProvider>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <Root />
);
