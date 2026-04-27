'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// Animated DNA helix drawn on canvas
function DNACanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frame;
    let t = 0;

    const draw = () => {
      const W = canvas.width = canvas.offsetWidth;
      const H = canvas.height = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const amplitude = 60;
      const frequency = 0.035;
      const points = 80;
      const spacing = H / points;

      for (let i = 0; i < points; i++) {
        const y = i * spacing;
        const phase = i * frequency * Math.PI + t;

        // Strand 1
        const x1 = cx + amplitude * Math.sin(phase);
        // Strand 2
        const x2 = cx + amplitude * Math.sin(phase + Math.PI);

        const depthFactor = (Math.sin(phase) + 1) / 2;

        // Draw connecting rung every 5 points
        if (i % 5 === 0) {
          const grad = ctx.createLinearGradient(x1, y, x2, y);
          grad.addColorStop(0, `rgba(16,185,129,${0.2 + depthFactor * 0.3})`);
          grad.addColorStop(0.5, `rgba(6,182,212,${0.3 + depthFactor * 0.4})`);
          grad.addColorStop(1, `rgba(16,185,129,${0.2 + depthFactor * 0.3})`);
          ctx.beginPath();
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.stroke();
        }

        // Strand 1 dot
        const r1 = 2.5 + depthFactor * 2;
        const g1 = ctx.createRadialGradient(x1, y, 0, x1, y, r1 * 2);
        g1.addColorStop(0, `rgba(52,211,153,${0.9})`);
        g1.addColorStop(1, 'rgba(16,185,129,0)');
        ctx.beginPath();
        ctx.fillStyle = g1;
        ctx.arc(x1, y, r1, 0, Math.PI * 2);
        ctx.fill();

        // Strand 2 dot
        const r2 = 2.5 + (1 - depthFactor) * 2;
        const g2 = ctx.createRadialGradient(x2, y, 0, x2, y, r2 * 2);
        g2.addColorStop(0, `rgba(34,211,238,${0.9})`);
        g2.addColorStop(1, 'rgba(6,182,212,0)');
        ctx.beginPath();
        ctx.fillStyle = g2;
        ctx.arc(x2, y, r2, 0, Math.PI * 2);
        ctx.fill();
      }

      t += 0.04;
      frame = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

// Scanning loading bar
function ScanBar({ delay }) {
  return (
    <motion.div
      className="w-full h-px bg-slate-800 rounded-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '200%' }}
        transition={{ delay, duration: 1.2, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}

// Terminal-style boot text
const BOOT_LINES = [
  { text: '> Initializing research environment...', delay: 0.3 },
  { text: '> Loading bio-computational modules...', delay: 0.6 },
  { text: '> Calibrating particle field...', delay: 0.9 },
  { text: '> SYSTEM READY', delay: 1.1, highlight: true },
];

export default function WelcomeScreen() {
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => setLineIndex(i + 1), line.delay * 1000 + 200);
    });
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(16,185,129,1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(16,185,129,1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Corner brackets */}
      {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos) => (
        <div key={pos} className={`absolute ${pos} w-8 h-8 border-emerald-500/40 opacity-60`}
          style={{
            borderTop: pos.includes('top') ? '2px solid' : 'none',
            borderBottom: pos.includes('bottom') ? '2px solid' : 'none',
            borderLeft: pos.includes('left') ? '2px solid' : 'none',
            borderRight: pos.includes('right') ? '2px solid' : 'none',
          }}
        />
      ))}

      <div className="relative flex flex-col lg:flex-row items-center gap-12 px-8 max-w-4xl w-full">
        {/* DNA helix */}
        <motion.div
          className="relative w-32 h-64 lg:w-48 lg:h-80 flex-shrink-0"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <DNACanvas />
        </motion.div>

        {/* Text content */}
        <div className="flex flex-col gap-5 flex-1">
          <motion.div
            layoutId="site-logo"
            className="flex items-baseline gap-3"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-bold text-5xl md:text-7xl tracking-tight text-white drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              Kibria<span className="text-emerald-400">.</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.3 }}
            className="text-xs font-light text-slate-400 tracking-[0.25em] uppercase"
          >
            Research Portfolio
          </motion.p>

          {/* Scan bars */}
          <div className="flex flex-col gap-2 mt-2">
            <ScanBar delay={0.2} />
            <ScanBar delay={0.4} />
          </div>

          {/* Terminal lines */}
          <div className="font-mono text-xs space-y-1.5 mt-2">
            {BOOT_LINES.slice(0, lineIndex).map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className={line.highlight ? 'text-emerald-400 font-bold' : 'text-slate-500'}
              >
                {line.text}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}