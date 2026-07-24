'use client';
import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { BookOpen, MapPin, Award, Atom, Beaker, BrainCircuit } from 'lucide-react';

// Floating orb background
function FloatingOrb({ x, y, size, color, delay }) {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color }}
      animate={{ y: [0, -20, 0], x: [0, 10, 0], scale: [1, 1.08, 1] }}
      transition={{ duration: 6 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

// Animated counter
function Counter({ target, suffix = '', duration = 2000 }) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, target, duration]);

  return <span ref={ref}>{value}{suffix}</span>;
}

const TIMELINE = [
  { icon: Atom, label: 'B.Pharm Student', sub: 'University — 2022–Present', color: 'text-emerald-400' },
  { icon: Beaker, label: 'CADD Research', sub: 'Computational drug design & docking', color: 'text-cyan-400' },
  { icon: BrainCircuit, label: 'AI Drug Discovery', sub: 'GNN-based molecular models', color: 'text-violet-400' },
];

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const imgY = useSpring(useTransform(scrollYProgress, [0, 1], [30, -30]), { stiffness: 80, damping: 30 });

  return (
    <section id="about" ref={containerRef} className="py-32 bg-transparent relative overflow-hidden">

      {/* Floating ambient orbs */}
      <FloatingOrb x={85} y={10}  size={320} color="rgba(16,185,129,0.06)"  delay={0} />
      <FloatingOrb x={-5} y={70} size={280} color="rgba(6,182,212,0.05)"   delay={2} />
      <FloatingOrb x={50} y={50} size={200} color="rgba(139,92,246,0.04)"  delay={4} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* ── TEXT COLUMN ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-400 mb-2">About Me</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Bridging Biology &amp; Computing
            </h3>

            <p className="text-slate-400 text-base md:text-lg mb-6 leading-relaxed">
              As a pharmacy student in Bangladesh, I've developed a profound passion for the intersection of modern biological fields and computational sciences. My journey is driven by a fascination with how code can unravel the mysteries of biology and accelerate the discovery of life-saving therapeutics.
            </p>
            <p className="text-slate-400 text-base md:text-lg mb-10 leading-relaxed">
              I am deeply interested in Biology, Chemistry, and the application of cutting-edge computational tools. My goal is to leverage <strong className="text-emerald-400 font-medium">CADD, AI, and Bioinformatics</strong> to contribute significantly to modern therapeutic research.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: 40, suffix: '+', label: 'Compounds Studied', color: 'text-emerald-400' },
                { value: 2,  suffix: '+', label: 'Research Papers',   color: 'text-cyan-400'    },
                // { value: 3,   suffix: '+', label: 'Years Experience',  color: 'text-violet-400'  },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className={`text-3xl font-bold ${s.color} tabular-nums`}>
                    <Counter target={s.value} suffix={s.suffix} />
                  </span>
                  <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: MapPin,   color: 'text-emerald-400', label: 'Location', value: 'Bangladesh' },
                { icon: BookOpen, color: 'text-cyan-400',    label: 'Education', value: 'B.Pharm Student' },
                { icon: Award,    color: 'text-violet-400',  label: 'Focus', value: 'CADD & AI' },
              ].map(({ icon: Icon, color, label, value }) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.04, y: -4 }}
                  className="flex flex-col gap-2 p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/30 transition-all duration-300 backdrop-blur-md"
                >
                  <Icon className={`${color} w-5 h-5`} />
                  <span className="font-semibold text-white text-sm">{label}</span>
                  <span className="text-xs text-slate-500">{value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── IMAGE COLUMN ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Parallax image */}
            <motion.div style={{ y: imgY }} className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 p-2 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 mix-blend-overlay" />
              <img
                src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800"
                alt="Laboratory setup showing chemistry and biology research"
                className="w-full h-auto rounded-2xl opacity-80"
              />
              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-4 sm:p-6 rounded-2xl bg-slate-950/80 backdrop-blur border border-slate-800">
                <p className="text-white font-medium text-base sm:text-lg mb-1">Passionate about Research</p>
                <p className="text-slate-400 text-xs sm:text-sm">Targeting global healthcare challenges through modern technologies.</p>
              </div>
            </motion.div>

            {/* Timeline sidebar */}
            <div className="mt-6 flex flex-col gap-3">
              {TIMELINE.map(({ icon: Icon, label, sub, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 backdrop-blur-md transition-colors"
                >
                  <div className={`p-2 rounded-xl bg-slate-800 ${color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{label}</p>
                    <p className="text-slate-500 text-xs">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
