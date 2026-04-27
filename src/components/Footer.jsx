import { Dna, ExternalLink, Github, Linkedin, Mail, MapPin, Microscope, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const quickLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Web Dev Projects', href: '/web-projects' },
  { label: 'Contact', href: '/#contact' },
];

const focusAreas = [
  'Computer-Aided Drug Design',
  'AI in Drug Discovery',
  'CRISPR and Gene Editing',
  'Bioinformatics',
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com', icon: Github },
  { label: 'Email', href: 'mailto:researcher@pharmacy.edu.bd', icon: Mail },
];

export default function Footer() {
  return (
    <footer className="relative bg-transparent overflow-hidden pt-20">


      <div className="absolute inset-0 bg-slate-950 -z-20 mt-[40px] md:mt-[70px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(16,185,129,0.1),transparent_70%)] pointer-events-none -z-10" />

      {/* Massive Background Typography */}
      <div className="absolute bottom-0 left-0 w-full flex justify-center overflow-hidden pointer-events-none select-none opacity-[0.03] -z-10">
        <span className="text-[15vw] font-black text-white leading-none tracking-tighter mix-blend-overlay">RESEARCH</span>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-12 gap-12 md:gap-16">

          <div className="xl:col-span-4">
            <div className="flex items-center gap-2 text-emerald-400 mb-6 group cursor-pointer w-fit">
              <Dna className="w-8 h-8 group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
              <span className="text-2xl font-bold text-white tracking-widest uppercase">
                Kibria<span className="text-emerald-400">.</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-sm font-medium">
              Bridging the gap between code and biology. Dedicated to advancing computational drug innovation and modern biomedical research.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="relative group inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-emerald-400 transition-all overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/0 via-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/20 group-hover:to-cyan-500/20 transition-all duration-300" />
                    <Icon className="h-5 w-5 relative z-10 group-hover:scale-110 transition-transform" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="xl:col-span-2">
            <h4 className="text-white font-mono text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" /> Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="group flex items-center gap-2 text-slate-400 text-sm font-medium hover:text-white transition-colors py-1">
                    <span className="w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:col-span-3">
            <h4 className="text-white font-mono text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-[pulse_2s_ease-in-out_infinite]" /> Disciplines
            </h4>
            <ul className="space-y-4">
              {focusAreas.map((area) => (
                <li key={area} className="group p-3 rounded-xl bg-slate-900/50 border border-transparent hover:border-slate-700 transition-colors flex items-start gap-3 text-slate-400 hover:text-emerald-300 text-sm md:text-base cursor-default">
                  <Microscope className="mt-0.5 h-4 w-4 text-emerald-400/50 group-hover:text-emerald-400 transition-colors flex-shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:col-span-3">
            <h4 className="text-white font-mono text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-[pulse_1.5s_ease-in-out_infinite]" /> Coordinates
            </h4>
            <div className="space-y-4 text-slate-400 text-sm md:text-base">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                <Mail className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                <span className="truncate">researcher@pharmacy.edu.bd</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                <MapPin className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </div>
              <a
                href="https://scholar.google.com"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 text-emerald-300 hover:text-white transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]"
              >
                <span className="font-semibold tracking-wide">Scholar Profile</span>
                <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} BIOTECH_PORTFOLIO. SEQUENCE_TERMINATED.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]"></span>
            <span className="text-xs text-slate-500 font-mono tracking-widest">SYSTEM_ONLINE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}