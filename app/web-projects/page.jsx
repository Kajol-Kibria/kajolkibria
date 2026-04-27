'use client';
import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Code2, Globe, LayoutPanelTop, Rocket, Terminal, Cpu, Zap, Microscope } from 'lucide-react';
import WebProjectCard from '../../src/components/WebProjectCard';
import BinaryBackground from '../../src/components/BinaryBackground';

// ─── TEXT SCRAMBLE HOOK (REUSED) ─────────────────────────────────────────────
const CHARS = 'ACGT01!@#$%αβγδ∂∑∏';
function useScramble(target, { duration = 1200, delay = 0 } = {}) {
  const [text, setText] = useState('');
  useEffect(() => {
    let timer = setTimeout(() => {
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const revealed = Math.floor(progress * target.length);
        let result = '';
        for (let i = 0; i < target.length; i++) {
          if (i < revealed) result += target[i];
          else result += target[i] === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        setText(result);
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, delay);
    return () => clearTimeout(timer);
  }, [target, duration, delay]);
  return text;
}

const webProjects = [
  {
    title: 'Bioinformatics Portfolio Platform',
    type: 'Branding Architecture',
    stack: ['Next.js', 'Tailwind', 'Framermotion'],
    description: 'A high-performance cinematic portfolio system optimized for research storytelling and technical scholarship applications.',
    github: 'https://github.com/biotech-dev/portfolio-main',
  },
  {
    title: 'Drug Discovery Dashboard UI',
    type: 'Data Visualization',
    stack: ['React', 'D3.js', 'PostgreSQL'],
    description: 'Real-time experimental monitoring interface for tracking molecular candidate affinity and compound variability across lab cycles.',
    github: 'https://github.com/biotech-dev/molecular-dash',
  },
  {
    title: 'Lab Resource Directory',
    type: 'Knowledge Engine',
    stack: ['TypeScript', 'Supabase', 'Algolia'],
    description: 'Integrated database for genomic pathways and protein sequences, featuring blazing fast search and collaborative documentation.',
  },
  {
    title: 'Scientific Landing Pages',
    type: 'UX Engineering',
    stack: ['GSAP', 'WebGL', 'Three.js'],
    description: 'Immersive storytelling experiences for research labs, utilizing WebGL for molecular visualization and clean typography.',
  },
];

const technicalSpecs = [
  { label: 'Responsive Architecture', icon: LayoutPanelTop, spec: 'MOBILE_READY' },
  { label: 'V8 Engine Optimization', icon: Rocket, spec: 'PERF_SCORES: 98+' },
  { label: 'Modern UX Workflows', icon: Code2, spec: 'COMPONENT_DRIVEN' },
  { label: 'Cloud Distribution', icon: Globe, spec: 'EDGE_READY' },
];

export default function WebProjectsPage() {
  const title = useScramble('Frontend Engineering', { duration: 1000, delay: 300 });
  const subtitle = useScramble('Archive of modern web interfaces built for scientific communication and data visualization.', { duration: 1500, delay: 800 });

  return (
    <div className="min-h-screen text-slate-100 overflow-hidden relative">
      <BinaryBackground />
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.1),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] opacity-30" />

      {/* Hero */}
      <section className="relative pt-40 pb-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-12"
          >
            <MagneticBackButton />
          </motion.div>

          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-6 w-fit"
            >
              <Cpu className="w-3 h-3" /> System_Module: Web_Design
            </motion.div>
            <h1 className="text-4xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tighter">
              {title || '\u00A0'}
            </h1>
            <p className="text-lg md:text-xl text-slate-400 font-mono leading-relaxed max-w-2xl min-h-[3em]">
              {subtitle || '\u00A0'}
            </p>
          </div>
        </div>
      </section>

      {/* Diagnostic Specs */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {technicalSpecs.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/30 transition-all cursor-default"
            >
              <item.icon className="w-5 h-5 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">{item.label}</p>
              <p className="text-[10px] font-mono text-slate-500 group-hover:text-cyan-500/70">{item.spec}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-40">
        <div className="flex flex-col gap-6 mb-16">
          <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-[0.3em] flex items-center gap-2">
            <span className="w-8 h-px bg-cyan-400/30" /> Engineering_Portfolio
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {webProjects.map((project, index) => (
            <WebProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* Decorative Bottom Glow */}
      <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none" />
    </div>
  );
}

function MagneticBackButton() {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.3;
    const dy = (e.clientY - cy) * 0.3;
    ref.current.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  return (
    <a
      href="/"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { ref.current.style.transform = 'translate(0, 0)'; setHovered(false); }}
      onMouseEnter={() => setHovered(true)}
      className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-slate-900/50 backdrop-blur-md border border-white/10 text-slate-300 transition-all hover:bg-slate-800 hover:text-cyan-400 hover:border-cyan-500/40 relative group"
      style={{ transition: 'transform 0.15s ease' }}
    >
      <ArrowLeft className={`w-4 h-4 transition-transform ${hovered ? '-translate-x-1' : ''}`} />
      <span className="text-sm font-semibold tracking-wide">Back to Research Hub</span>
      {hovered && (
        <motion.div
          layoutId="back-glow"
          className="absolute inset-0 rounded-full bg-cyan-500/5 blur-lg -z-10"
        />
      )}
    </a>
  );
}