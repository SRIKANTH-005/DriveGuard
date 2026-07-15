import React, { useState, useEffect } from 'react';
import { Eye, Shield, Cpu, Activity, LogIn, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Basic scroll spy for active section highlight
      const sections = ['hero', 'problem', 'features', 'pipeline', 'demo', 'report', 'tech'];
      const scrollPos = window.scrollY + 100;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'hero', label: 'Overview', icon: Shield },
    { id: 'features', label: 'Features', icon: Eye },
    { id: 'pipeline', label: 'How it Works', icon: Cpu },
    { id: 'demo', label: 'Live Demo', icon: Activity },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#05070D]/80 backdrop-blur-md border-b border-white/5 py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo and Brand */}
        <div 
          onClick={() => scrollTo('hero')} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center transition-all duration-300 group-hover:bg-primary/25 group-hover:scale-105">
              <Eye className="w-5 h-5 text-primary glow-primary" />
            </div>
            {/* Pulsing overlay */}
            <div className="absolute inset-0 rounded-lg bg-primary/20 blur-sm scale-75 animate-ping opacity-50" />
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight text-white">
            DRIVE<span className="text-primary glow-primary">GUARD</span>
          </span>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`font-sans text-sm font-medium transition-colors cursor-pointer relative py-1.5 ${
                activeSection === item.id 
                  ? 'text-primary' 
                  : 'text-[#9AA5B8] hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary glow-primary rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Actions & Diagnostics */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 rounded-full px-4 py-1.5 text-xs font-semibold text-success backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-success warning-pulse" />
            SYSTEM ONLINE (v2.4)
          </div>
          <button 
            onClick={() => scrollTo('demo')}
            className="cursor-pointer bg-primary hover:bg-primary/90 text-[#05070D] font-display font-bold text-xs uppercase px-5 py-2.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.25)] hover:shadow-[0_0_25px_rgba(0,229,255,0.45)] hover:-translate-y-0.5"
          >
            Launch Demo
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/5 rounded-full px-3 py-1 text-[10px] font-semibold text-success backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-success warning-pulse" />
            ONLINE
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-[#9AA5B8] hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#05070D] border-b border-white/10 backdrop-blur-lg px-6 py-6 flex flex-col gap-5 animate-in fade-in slide-in-from-top-4 duration-250">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="flex items-center gap-3 text-left font-sans text-base font-semibold py-2 text-[#9AA5B8] hover:text-white cursor-pointer"
            >
              <item.icon className="w-5 h-5 text-primary" />
              {item.label}
            </button>
          ))}
          <div className="h-px bg-white/5 my-2" />
          <button 
            onClick={() => scrollTo('demo')}
            className="w-full text-center bg-primary text-[#05070D] font-display font-bold py-3 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.25)]"
          >
            Launch Demo
          </button>
        </div>
      )}
    </nav>
  );
}
