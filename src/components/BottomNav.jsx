'use client';

import { Home, User, Brain, Briefcase, Mail } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/#home', icon: Home },
  { name: 'About', href: '/#about', icon: User },
  { name: 'Skills', href: '/#skills', icon: Brain },
  { name: 'Projects', href: '/#projects', icon: Briefcase },
  { name: 'Contact', href: '/#contact', icon: Mail },
];

export default function BottomNav() {
  const handleNavClick = (event, href) => {
    if (href.startsWith('/#')) {
      if (typeof window !== 'undefined' && window.location.pathname === '/') {
        event.preventDefault();
        const target = document.querySelector(href.substring(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-full">
      <div className="p-2.5 bg-primary-400 flex items-center justify-between">
        {navLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="flex flex-col items-center gap-1 text-slate-900 hover:text-emerald-400 transition-colors"
            >
              <Icon className="w-6 h-6" />
              <span className="text-[10px] uppercase font-bold tracking-widest">{link.name}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
