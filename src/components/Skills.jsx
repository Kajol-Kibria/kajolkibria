'use client';
import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Dna, Database, Microscope, Cpu, Layers, Activity } from 'lucide-react';

const skills = [
  {
    title: 'Computer-Aided Drug Design',
    description: 'Utilizing computational methods to design and simulate novel therapeutic compounds.',
    icon: Layers,
    color: 'emerald',
    level: 88,
    tags: ['Docking', 'QSAR', 'Virtual Screening'],
  },
  {
    title: 'AI in Drug Discovery',
    description: 'Leveraging machine learning models to predict drug-target interactions and optimize lead compounds.',
    icon: Cpu,
    color: 'cyan',
    level: 82,
    tags: ['GNNs', 'Transformers', 'SMILES'],
  },
  {
    title: 'Bioinformatics',
    description: 'Analyzing biological data, genomic sequences, and protein structures using computational algorithms.',
    icon: Database,
    color: 'violet',
    level: 85,
    tags: ['seq-analysis', 'BLAST', 'Pathway'],
  },
  {
    title: 'CRISPR Technology',
    description: 'Researching targeted gene editing mechanisms and their potential therapeutic applications.',
    icon: Dna,
    color: 'rose',
    level: 75,
    tags: ['Gene Editing', 'Cas9', 'Off-target'],
  },
  {
    title: 'Molecular Biology',
    description: 'Deep understanding of cellular processes, genetics, and molecular interactions.',
    icon: Activity,
    color: 'amber',
    level: 90,
    tags: ['PCR', 'Electrophoresis', 'Cloning'],
  },
  {
    title: 'Computational Chemistry',
    description: 'Applying chemical principles and computational simulations to understand molecular behavior.',
    icon: Microscope,
    color: 'blue',
    level: 80,
    tags: ['MD Simulation', 'DFT', 'Force Fields'],
  },
];

const COLOR_MAP = {
  emerald: {
    glow: 'rgba(16,185,129,0.4)',
    border: 'border-emerald-500/50',
    text: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    bar: 'from-emerald-500 to-emerald-300',
    ring: 'rgba(16,185,129,0.15)',
    shadow: '0 0 30px rgba(16,185,129,0.25)',
  },
  cyan: {
    glow: 'rgba(6,182,212,0.4)',
    border: 'border-cyan-500/50',
    text: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    bar: 'from-cyan-500 to-cyan-300',
    ring: 'rgba(6,182,212,0.15)',
    shadow: '0 0 30px rgba(6,182,212,0.25)',
  },
  violet: {
    glow: 'rgba(139,92,246,0.4)',
    border: 'border-violet-500/50',
    text: 'text-violet-400',
    bg: 'bg-violet-500/10',
    bar: 'from-violet-500 to-violet-300',
    ring: 'rgba(139,92,246,0.15)',
    shadow: '0 0 30px rgba(139,92,246,0.25)',
  },
  rose: {
    glow: 'rgba(244,63,94,0.4)',
    border: 'border-rose-500/50',
    text: 'text-rose-400',
    bg: 'bg-rose-500/10',
    bar: 'from-rose-500 to-rose-300',
    ring: 'rgba(244,63,94,0.15)',
    shadow: '0 0 30px rgba(244,63,94,0.25)',
  },
  amber: {
    glow: 'rgba(245,158,11,0.4)',
    border: 'border-amber-500/50',
    text: 'text-amber-400',
    bg: 'bg-amber-500/10',
    bar: 'from-amber-500 to-amber-300',
    ring: 'rgba(245,158,11,0.15)',
    shadow: '0 0 30px rgba(245,158,11,0.25)',
  },
  blue: {
    glow: 'rgba(59,130,246,0.4)',
    border: 'border-blue-500/50',
    text: 'text-blue-400',
    bg: 'bg-blue-500/10',
    bar: 'from-blue-500 to-blue-300',
    ring: 'rgba(59,130,246,0.15)',
    shadow: '0 0 30px rgba(59,130,246,0.25)',
  },
};

const TOOLS = ['AutoDock Vina', 'PyMOL', 'GROMACS', 'Python', 'R', 'Schrödinger', 'AlphaFold', 'Rosetta', 'RDKit', 'DeepChem'];

// ─── 3D TILT CARD ─────────────────────────────────────────────────────────────
function SkillCard({ skill, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const c = COLOR_MAP[skill.color];

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0); y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onViewportEnter={() => setTimeout(() => setRevealed(true), index * 100)}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        className={`relative p-7 rounded-3xl bg-slate-900/70 backdrop-blur-md border ${c.border} transition-shadow duration-500 cursor-default overflow-hidden`}
        animate={{
          boxShadow: hovered ? c.shadow : '0 0 0px transparent',
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Ambient spotlight on hover */}
        <div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
          style={{
            background: hovered
              ? `radial-gradient(circle at 50% 0%, ${c.ring} 0%, transparent 70%)`
              : 'none',
          }}
        />

        {/* Top: Icon + Level Ring */}
        <div className="flex items-start justify-between mb-5">
          <div className={`p-4 rounded-2xl ${c.bg} border ${c.border}`}>
            <skill.icon className={`w-7 h-7 ${c.text}`} />
          </div>
          {/* Circular progress */}
          <div className="relative w-12 h-12">
            <svg viewBox="0 0 36 36" className="w-12 h-12 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
              <motion.circle
                cx="18" cy="18" r="15"
                fill="none"
                stroke={c.glow}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 15}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                animate={{ strokeDashoffset: revealed ? 2 * Math.PI * 15 * (1 - skill.level / 100) : 2 * Math.PI * 15 }}
                transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
              />
            </svg>
            <span className={`absolute inset-0 flex items-center justify-center text-[10px] font-bold ${c.text}`}>
              {skill.level}%
            </span>
          </div>
        </div>

        <h4 className="text-lg font-bold text-white mb-2">{skill.title}</h4>
        <p className="text-slate-400 text-sm leading-relaxed mb-5">{skill.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {skill.tags.map((tag) => (
            <span key={tag} className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide ${c.text} ${c.bg} border ${c.border}`}>
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── TOOLS MARQUEE ────────────────────────────────────────────────────────────
function ToolsMarquee() {
  const doubled = [...TOOLS, ...TOOLS];
  return (
    <div className="mt-20 md:mt-24 pt-10 md:pt-12 border-t border-slate-800 overflow-hidden">
      <p className="text-center text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-8">
        Computational Tools &amp; Technologies
      </p>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10" />
        <div className="flex gap-4 overflow-hidden">
          <motion.div
            className="flex gap-4 flex-shrink-0"
            animate={{ x: [0, -(TOOLS.length * 160)] }}
            transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          >
            {doubled.map((tool, i) => (
              <span
                key={i}
                className="px-5 py-2.5 rounded-full border border-slate-700 text-slate-300 bg-slate-900/60 text-xs font-semibold whitespace-nowrap hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-slate-900 transition-colors cursor-default"
              >
                {tool}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ─── EXPORT ───────────────────────────────────────────────────────────────────
export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-transparent relative overflow-hidden">
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 -left-40 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-widest text-emerald-400 mb-2"
          >
            Technical Arsenal
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Skills &amp; Expertise
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg"
          >
            Combining a strong foundation in pharmacy with advanced computational tools to drive modern biological research.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} index={index} />
          ))}
        </div>

        <ToolsMarquee />
      </div>
    </section>
  );
}
