'use client';
import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Globe, Code2, Cpu, LayoutPanelTop, Terminal } from 'lucide-react';

export default function WebProjectCard({ project, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative group p-px rounded-3xl bg-gradient-to-br from-cyan-500/30 via-slate-700/20 to-violet-500/30 transition-all duration-500"
      >
        <div className="relative bg-slate-950/90 backdrop-blur-xl rounded-[23px] p-6 md:p-8 h-full overflow-hidden">
          {/* Animated corner bracket */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-3xl rounded-full -mr-12 -mt-12 transition-opacity duration-500 group-hover:opacity-100 opacity-50" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300`}>
                <Code2 className="w-6 h-6" />
              </div>
              <div className="flex gap-2">
                {project.github && (
                  <a href={project.github} className="p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                <a href={project.link || '#'} className="p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {project.type || 'Web App'}
                </span>
                <span className="text-[10px] font-mono text-slate-500">BUILD_VERSION: 1.0.4</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>
            </div>

            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8 flex-grow">
              {project.description}
            </p>

            <div className="mt-auto space-y-4">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/5 text-[10px] font-medium text-slate-300 group-hover:border-cyan-500/10 transition-colors">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between group-hover:border-cyan-500/20 transition-colors">
                <div className="flex items-center gap-2 text-slate-500 font-mono text-[10px]">
                  <Terminal className="w-3 h-3" />
                  <span>STATUS: <span className="text-cyan-500">DEPLOYED</span></span>
                </div>
                <motion.div
                  animate={hovered ? { x: 5 } : { x: 0 }}
                  className="text-cyan-400 font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  DETAILS <Globe className="w-3 h-3" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
