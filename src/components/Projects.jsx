'use client';
import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight, Microscope, Cpu, Dna, FlaskConical } from 'lucide-react';
import { projects } from '../data/projects';

// Category → color + icon mapping
const CATEGORY_STYLE = {
  'CADD':            { color: 'emerald', icon: FlaskConical },
  'AI/ML':           { color: 'cyan',    icon: Cpu          },
  'Bioinformatics':  { color: 'violet',  icon: Dna          },
  'Molecular Biology': { color: 'rose',  icon: Microscope   },
  'default':         { color: 'emerald', icon: FlaskConical },
};

const COLOR = {
  emerald: { text: 'text-emerald-400', border: 'border-emerald-500/50', bg: 'bg-emerald-500/10', glow: 'rgba(16,185,129,0.25)', shadow: '0 0 40px rgba(16,185,129,0.2)' },
  cyan:    { text: 'text-cyan-400',    border: 'border-cyan-500/50',    bg: 'bg-cyan-500/10',    glow: 'rgba(6,182,212,0.25)',  shadow: '0 0 40px rgba(6,182,212,0.2)'  },
  violet:  { text: 'text-violet-400',  border: 'border-violet-500/50',  bg: 'bg-violet-500/10',  glow: 'rgba(139,92,246,0.25)', shadow: '0 0 40px rgba(139,92,246,0.2)' },
  rose:    { text: 'text-rose-400',    border: 'border-rose-500/50',    bg: 'bg-rose-500/10',    glow: 'rgba(244,63,94,0.25)',  shadow: '0 0 40px rgba(244,63,94,0.2)'  },
};

// ─── 3D PROJECT CARD ──────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const style = CATEGORY_STYLE[project.category] || CATEGORY_STYLE['default'];
  const c = COLOR[style.color];
  const CatIcon = style.icon;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 25 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.a
        href={`/projects/${project.slug}`}
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
        animate={{ boxShadow: hovered ? c.shadow : '0 0 0px transparent' }}
        className={`group flex flex-col rounded-[2rem] overflow-hidden bg-slate-900/60 backdrop-blur-md border ${hovered ? c.border : 'border-white/5'} transition-all duration-500 cursor-pointer`}
      >
        {/* Image area */}
        <div className="relative h-60 md:h-72 overflow-hidden">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent z-10 opacity-70 group-hover:opacity-40 transition-opacity duration-500" />

          {/* Dynamic color tint that appears on hover */}
          <div
            className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-color"
            style={{ background: `linear-gradient(135deg, ${c.glow}, transparent)` }}
          />

          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          {/* Category badge */}
          <div className={`absolute top-5 left-5 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border ${c.border} shadow-lg`}>
            <CatIcon className={`w-3 h-3 ${c.text}`} />
            <span className={`text-[10px] font-bold ${c.text} tracking-wider uppercase`}>
              {project.category}
            </span>
          </div>

          {/* Number badge */}
          <div className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 flex items-center justify-center">
            <span className="text-xs font-bold text-slate-400 font-mono">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Content area */}
        <div className="p-8 md:p-10 flex flex-col flex-grow relative" style={{ transform: 'translateZ(20px)' }}>
          {/* Animated arrow badge on hover */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`absolute top-0 right-10 -translate-y-1/2 w-11 h-11 ${c.bg} rounded-full flex items-center justify-center border ${c.border} shadow-[0_0_20px_rgba(16,185,129,0.4)]`}
              >
                <ArrowRight className={`w-5 h-5 ${c.text} -rotate-45`} />
              </motion.div>
            )}
          </AnimatePresence>

          <h4 className={`text-xl md:text-2xl font-bold text-white mb-3 transition-colors duration-300 group-hover:${c.text}`}>
            {project.title}
          </h4>
          <p className="text-slate-400 text-sm md:text-base mb-6 leading-relaxed flex-grow group-hover:text-slate-300 transition-colors">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide ${c.text} ${c.bg} border ${c.border} opacity-80 group-hover:opacity-100 transition-opacity`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA row */}
          <div className={`flex items-center gap-2 pt-5 border-t border-white/5 text-xs font-bold tracking-widest ${c.text} group-hover:gap-4 transition-all duration-300 uppercase`}>
            View Case Study <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </motion.a>
    </motion.div>
  );
}

// ─── EMPTY STATE ─────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center py-24 rounded-3xl bg-slate-900/30 border border-dashed border-slate-700 text-center"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-6"
      >
        <FlaskConical className="w-7 h-7" />
      </motion.div>
      <h4 className="text-2xl font-bold text-white mb-2">Portfolio Coming Soon</h4>
      <p className="text-slate-400 text-sm max-w-md px-6">
        I am currently finalizing the documentation for my latest computational studies and research projects.
      </p>
    </motion.div>
  );
}

// ─── SECTION HEADER ───────────────────────────────────────────────────────────
function SectionHeader() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-20">
      <div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-bold uppercase tracking-widest text-emerald-400 mb-2"
        >
          Research &amp; Portfolio
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-white max-w-2xl"
        >
          Featured Computational Studies
        </motion.h3>
      </div>
      <motion.a
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        href="/#contact"
        className="hidden md:inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium pb-2 border-b border-emerald-400/30 hover:border-emerald-400 transition-all mt-4 md:mt-0"
      >
        Discuss Collaboration <ExternalLink className="w-4 h-4" />
      </motion.a>
    </div>
  );
}

// ─── EXPORT ───────────────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-transparent relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader />

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </section>
  );
}
