import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Send, Terminal } from 'lucide-react';

const ElementCard = ({ number, symbol, name, value, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5, type: 'spring' }}
    className="relative p-4 md:p-5 rounded-2xl bg-slate-900/40 backdrop-blur-md border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800/50 transition-all group overflow-hidden"
  >
    <div className="absolute top-3 right-4 text-[10px] text-slate-500 font-mono group-hover:text-emerald-500/50 transition-colors">{number}</div>
    <div className="text-3xl lg:text-4xl font-bold text-emerald-400 font-mono mb-1 group-hover:scale-110 transition-transform origin-left">{symbol}</div>
    <div className="text-[10px] lg:text-xs text-slate-400 font-medium tracking-widest uppercase mb-2">{name}</div>
    <div className="text-xs lg:text-sm text-slate-200 truncate">{value}</div>
    <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 w-0 group-hover:w-full transition-all duration-300" />
  </motion.div>
);

export default function Contact() {
  const formRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    if (!formRef.current) return;
    const rect = formRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="contact" className="py-32 bg-transparent relative border-t border-slate-800/50 overflow-hidden">
      {/* Background EKG Pulse Line */}
      <div className="absolute top-0 left-0 w-full overflow-hidden opacity-20 pointer-events-none">
        <svg className="w-full h-24" viewBox="0 0 1000 100" preserveAspectRatio="none">
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
            d="M0,50 L300,50 L320,10 L340,90 L360,50 L1000,50"
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs md:text-sm font-mono tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          >
            <Terminal className="w-4 h-4" /> Initialize Connection
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Establishing <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Protocol</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center lg:items-stretch">

          {/* Periodic Table Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 h-full content-center">
            <ElementCard number="01" symbol="Em" name="Email" value="researcher@pharmacy.edu.bd" delay={0.1} />
            <ElementCard number="02" symbol="Li" name="LinkedIn" value="/in/research-pharmacist" delay={0.2} />
            <ElementCard number="03" symbol="Gt" name="GitHub" value="@biotech-dev" delay={0.3} />
            <ElementCard number="04" symbol="Lo" name="Location" value="Dhaka, BD" delay={0.4} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="col-span-2 mt-4 p-5 md:p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50 backdrop-blur-sm"
            >
              <div className="text-slate-400 font-mono text-xs md:text-sm leading-relaxed">
                <span className="text-emerald-400">const</span> <span className="text-cyan-400">status</span> = <span className="text-emerald-200 shadow-emerald-500/20 drop-shadow-md">"Actively seeking academic collaborations and computational biology research positions."</span>;
              </div>
            </motion.div>
          </div>

          {/* 3D Holographic Form */}
          <div className="lg:col-span-7 perspective-[2000px] flex items-center">
            <motion.div
              ref={formRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative p-px rounded-3xl bg-gradient-to-br from-emerald-500/40 via-slate-800/50 to-cyan-500/40 backdrop-blur-md shadow-2xl w-full"
            >
              <div className="absolute inset-0 rounded-3xl bg-slate-950/90 -z-10" />
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,1)_0%,transparent_70%)] pointer-events-none rounded-3xl mix-blend-screen" />

              <form className="p-8 md:p-12 flex flex-col gap-10 relative" style={{ transform: "translateZ(30px)" }}>
                {/* Decorative border brackets */}
                <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-emerald-500/70 rounded-tl-lg" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-cyan-500/70 rounded-br-lg" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <input type="text" id="name" required className="w-full bg-transparent border-b border-slate-700/60 py-2 text-white placeholder-transparent peer focus:outline-none focus:border-transparent font-mono text-sm" placeholder="Name" />
                    <label htmlFor="name" className="absolute left-0 -top-5 text-[10px] font-mono text-emerald-400/50 transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500/0 peer-placeholder-shown:top-2 peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-emerald-400">SUBJECT_IDENTIFIER</label>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300 peer-focus:w-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  </div>

                  <div className="relative group">
                    <input type="email" id="email" required className="w-full bg-transparent border-b border-slate-700/60 py-2 text-white placeholder-transparent peer focus:outline-none focus:border-transparent font-mono text-sm" placeholder="Email" />
                    <label htmlFor="email" className="absolute left-0 -top-5 text-[10px] font-mono text-cyan-400/50 transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500/0 peer-placeholder-shown:top-2 peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-cyan-400">RETURN_ADDRESS</label>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300 peer-focus:w-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                  </div>
                </div>

                <div className="relative group">
                  <input type="text" id="subject" required className="w-full bg-transparent border-b border-slate-700/60 py-2 text-white placeholder-transparent peer focus:outline-none focus:border-transparent font-mono text-sm" placeholder="Topic" />
                  <label htmlFor="subject" className="absolute left-0 -top-5 text-[10px] font-mono text-emerald-400/50 transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500/0 peer-placeholder-shown:top-2 peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-emerald-400">RESEARCH_TOPIC</label>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300 peer-focus:w-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                </div>

                <div className="relative group h-32">
                  <textarea id="message" required className="w-full h-full bg-transparent border-b border-slate-700/60 py-2 text-white placeholder-transparent peer focus:outline-none focus:border-transparent font-mono text-sm resize-none" placeholder="Message"></textarea>
                  <label htmlFor="message" className="absolute left-0 -top-5 text-[10px] font-mono text-cyan-400/50 transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500/0 peer-placeholder-shown:top-2 peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-cyan-400">TRANSMISSION_PAYLOAD</label>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300 peer-focus:w-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                </div>

                <button
                  type="submit"
                  style={{ transform: "translateZ(10px)" }}
                  className="relative mt-2 group overflow-hidden rounded-xl bg-slate-900 border border-slate-700 filter backdrop-blur-md hover:border-emerald-500/50 transition-colors shadow-lg"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <div className="relative px-8 py-4 flex items-center justify-center gap-3 text-white font-mono text-xs md:text-sm tracking-widest uppercase">
                    <span>Transmit_Data</span>
                    <Send className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
