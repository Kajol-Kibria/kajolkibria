'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Microscope, Dna, FlaskConical, BrainCircuit } from 'lucide-react';

// ─── TEXT SCRAMBLE HOOK ───────────────────────────────────────────────────────
const CHARS = 'ACGT01!@#$%αβγδ∂∑∏';

function useScramble(target, { duration = 1200, delay = 0 } = {}) {
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timer;
    const start = () => {
      const startTime = Date.now();
      const len = target.length;
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const revealed = Math.floor(progress * len);
        let result = '';
        for (let i = 0; i < len; i++) {
          if (i < revealed) {
            result += target[i];
          } else {
            result += target[i] === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }
        setText(result);
        if (progress < 1) requestAnimationFrame(animate);
        else { setText(target); setDone(true); }
      };
      requestAnimationFrame(animate);
    };

    timer = setTimeout(start, delay);
    return () => clearTimeout(timer);
  }, [target, duration, delay]);

  return { text, done };
}

// ─── FLOATING STAT CARD ───────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, color, delay }) {
  const [count, setCount] = useState(0);
  const numericTarget = parseInt(value, 10);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2000;
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * numericTarget));
      if (progress < 1) requestAnimationFrame(animate);
    };
    const timer = setTimeout(() => requestAnimationFrame(animate), delay + 800);
    return () => clearTimeout(timer);
  }, [numericTarget, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: delay / 1000 + 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col items-center gap-1.5 px-5 py-4 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-white/5 hover:border-emerald-500/40 transition-all duration-300 hover:bg-slate-900/80 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]"
    >
      <Icon className={`w-5 h-5 ${color}`} />
      <span className={`text-2xl font-bold ${color} tabular-nums`}>
        {count}{value.includes('+') ? '+' : ''}
      </span>
      <span className="text-[10px] uppercase tracking-widest text-slate-500">{label}</span>
    </motion.div>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.7], [1, 1, 0]);

  const line1 = useScramble('Pioneering the Future of', { duration: 1000, delay: 400 });
  const line2 = useScramble('Drug Discovery', { duration: 900, delay: 900 });

  const stats = [
    { icon: FlaskConical, label: 'Compounds Studied', value: '240+', color: 'text-emerald-400', delay: 0 },
    { icon: Dna,          label: 'Research Papers',   value: '18+',  color: 'text-cyan-400',    delay: 150 },
    { icon: BrainCircuit, label: 'AI Models Built',   value: '12+',  color: 'text-violet-400',  delay: 300 },
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-transparent pt-40 pb-40"
    >
      {/* Radial ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/10 via-slate-950/40 to-slate-950/80 z-0 pointer-events-none" />

      {/* Animated scan-line overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(16,185,129,0.015) 0px, rgba(16,185,129,0.015) 1px, transparent 1px, transparent 40px)',
      }} />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 backdrop-blur-md border border-emerald-500/30 text-emerald-300 text-sm font-semibold mb-8 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
        >
          <Microscope className="w-4 h-4 text-emerald-400" />
          <span className="tracking-wide">Pharmacy Student &amp; Researcher</span>
          {/* Blinking dot */}
          <span className="relative flex h-2 w-2 ml-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
        </motion.div>

        {/* Headline with scramble */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tighter mb-6 leading-[1.1] drop-shadow-lg font-mono"
        >
          {line1.text || '\u00A0'}
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-cyan-400 drop-shadow-[0_0_25px_rgba(16,185,129,0.4)] block font-mono">
            {line2.text || '\u00A0'}
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg sm:text-xl md:text-2xl text-slate-300/90 max-w-2xl mb-12 leading-relaxed font-light"
        >
          Based in Bangladesh. Blending biological sciences with computational power. Specializing in{' '}
          <strong className="text-emerald-300 font-medium">CADD, AI in Drug Discovery, CRISPR</strong>, and Bioinformatics to solve modern therapeutic challenges.
        </motion.p>

        {/* CTA Buttons with magnetic effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto items-center sm:items-start mb-16"
        >
          <MagneticButton href="/#projects" primary>
            Explore Projects <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton href="/#contact">
            Contact Me
          </MagneticButton>
        </motion.div>

        {/* Floating Stats */}
        <div className="flex flex-wrap gap-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60">
        <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-0.5 h-12 bg-gradient-to-b from-emerald-400 via-emerald-500/50 to-transparent rounded-full"
        />
      </div>
    </section>
  );
}

// ─── MAGNETIC BUTTON ──────────────────────────────────────────────────────────
function MagneticButton({ href, children, primary }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.35;
    const dy = (e.clientY - cy) * 0.35;
    ref.current.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const handleMouseLeave = () => {
    ref.current.style.transform = 'translate(0, 0)';
  };

  const base = primary
    ? 'group inline-flex justify-center items-center gap-3 px-8 py-4 rounded-full bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all duration-300 w-full sm:w-auto shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.6)]'
    : 'inline-flex justify-center items-center gap-2 px-8 py-4 rounded-full bg-slate-900/40 backdrop-blur-md border border-slate-700/80 text-slate-200 font-medium hover:bg-slate-800 hover:border-emerald-500/50 hover:text-emerald-300 transition-all duration-300 w-full sm:w-auto';

  return (
    <a
      ref={ref}
      href={href}
      className={base}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.15s ease, box-shadow 0.3s ease, background-color 0.3s ease' }}
    >
      {children}
    </a>
  );
}
