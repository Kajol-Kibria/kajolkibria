'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor({ theme }) {
  const [isMobile, setIsMobile] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Layered spring configs for organic trailing
  const mainSpring = { stiffness: 800, damping: 40 };
  const tail1Spring = { stiffness: 400, damping: 30 };
  const tail2Spring = { stiffness: 200, damping: 25 };
  const tail3Spring = { stiffness: 100, damping: 20 };

  const x = useSpring(mouseX, mainSpring);
  const y = useSpring(mouseY, mainSpring);
  
  const tx1 = useSpring(mouseX, tail1Spring);
  const ty1 = useSpring(mouseY, tail1Spring);
  
  const tx2 = useSpring(mouseX, tail2Spring);
  const ty2 = useSpring(mouseY, tail2Spring);
  
  const tx3 = useSpring(mouseX, tail3Spring);
  const ty3 = useSpring(mouseY, tail3Spring);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(pointer: coarse)').matches);
    };
    checkMobile();

    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseDown = () => setIsActive(true);
    const handleMouseUp = () => setIsActive(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('interactive');
      
      setIsHovering(isInteractive);
    };

    window.addEventListener('mousemove', moveMouse);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (isMobile) return null;

  const primaryColor = theme === 'light' ? '#10b981' : '#10b981'; // Emerald
  const hoverColor = theme === 'light' ? '#06b6d4' : '#22d3ee';  // Cyan

  return (
    <>
      {/* Trailing Cells (Organic Tail) */}
      {[
        { x: tx3, y: ty3, size: 4, opacity: 0.1, delay: 0.1 },
        { x: tx2, y: ty2, size: 6, opacity: 0.2, delay: 0.05 },
        { x: tx1, y: ty1, size: 8, opacity: 0.4, delay: 0 },
      ].map((tail, i) => (
        <motion.div
          key={i}
          className="fixed top-0 left-0 rounded-full pointer-events-none z-[9997]"
          style={{
            x: tail.x,
            y: tail.y,
            width: tail.size,
            height: tail.size,
            opacity: tail.opacity,
            translateX: '-50%',
            translateY: '-50%',
            backgroundColor: isHovering ? hoverColor : primaryColor,
            boxShadow: `0 0 10px ${isHovering ? hoverColor : primaryColor}`,
          }}
        />
      ))}

      {/* Microscopy Lens (Backdrop Filter) */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border border-white/10"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovering ? 80 : 40,
          height: isHovering ? 80 : 40,
          backdropFilter: 'brightness(1.2) saturate(1.5)',
          backgroundColor: isHovering ? `${hoverColor}11` : 'transparent',
        }}
        animate={{
          scale: isActive ? 0.9 : 1,
          borderColor: isHovering ? `${hoverColor}44` : 'rgba(255,255,255,0.1)',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      />

      {/* Main Bioluminescent Drop */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] mix-blend-screen"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: isHovering ? hoverColor : primaryColor,
          boxShadow: `0 0 20px ${isHovering ? hoverColor : primaryColor}, 0 0 40px ${isHovering ? hoverColor : primaryColor}44`,
        }}
        animate={{
          width: isHovering ? 12 : 8,
          height: isHovering ? 12 : 8,
          scale: isActive ? 0.8 : 1,
        }}
      />

      {/* Global CSS to hide the default cursor on desktop */}
      <style jsx global>{`
        @media (pointer: fine) {
          body, a, button, input, textarea, label {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  );
}
