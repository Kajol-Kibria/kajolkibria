'use client';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin emerald scroll-progress bar pinned to the very top of the viewport.
 * Sits above everything else (z-[200]).
 */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[200] will-change-transform"
      data-scroll-progress
    >
      {/* Multi-stop gradient bar */}
      <div className="w-full h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-violet-500" />
      {/* Glowing leading edge */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_8px_3px_rgba(16,185,129,0.8)]"
        style={{ scaleX: 0 }} /* always circular, not scaled */
      />
    </motion.div>
  );
}
