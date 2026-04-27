'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import BackToTop from '../src/components/BackToTop';
import BottomNav from '../src/components/BottomNav';
import WelcomeScreen from '../src/components/WelcomeScreen';
import ParticleBackground from '../src/components/ParticleBackground';
import ScrollProgressBar from '../src/components/ScrollProgressBar';
import { LoadingProvider, useLoading } from '../src/context/LoadingContext';
import CustomCursor from '../src/components/CustomCursor';

function ClientContent({ children, theme, setTheme }) {
  const { isLoading } = useLoading();
  return (
    <div className="min-h-screen text-slate-100 font-sans transition-colors selection:bg-emerald-500/30 selection:text-emerald-200 pb-20 md:pb-0 relative z-0">
      <CustomCursor theme={theme} />
      <ScrollProgressBar />
      <ParticleBackground theme={theme} />
      <AnimatePresence>
        {isLoading && <WelcomeScreen />}
      </AnimatePresence>
      <Navbar theme={theme} onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))} />
      <main className="relative z-10">{children}</main>
      <Footer />
      <BackToTop />
      <BottomNav />
    </div>
  );
}

export default function ClientWrapper({ children }) {
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme-mode');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
      return;
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme-mode', theme);
  }, [theme, mounted]);

  return (
    <LoadingProvider>
      <ClientContent theme={theme} setTheme={setTheme}>
        {children}
      </ClientContent>
    </LoadingProvider>
  );
}
