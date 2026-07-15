import React from 'react';
import { Eye, Heart, Mail } from 'lucide-react';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070D] border-t border-white/5 py-16 relative overflow-hidden">
      
      {/* Background radial soft light */}
      <div className="absolute bottom-0 right-10 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-start z-10 relative">
        
        {/* Brand column (5 cols) */}
        <div className="md:col-span-5 flex flex-col items-start gap-4">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => scrollTo('hero')}>
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Eye className="w-4.5 h-4.5 text-primary glow-primary" />
            </div>
            <span className="font-display font-extrabold text-lg tracking-tight text-white">
              DRIVE<span className="text-primary">GUARD</span>
            </span>
          </div>
          <p className="font-sans text-xs text-[#9AA5B8] leading-relaxed max-w-sm">
            Intelligent edge-based driver alertness tracking systems. Empowering road safety using modern browser-based AI vision technology.
          </p>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#9AA5B8] mt-2">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-danger fill-current" />
            <span>by Google DeepMind pair-pilot</span>
          </div>
        </div>

        {/* Quick Sitemap Links (3 cols) */}
        <div className="md:col-span-3 flex flex-col items-start gap-3">
          <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-2">
            Sitemap Navigation
          </h4>
          {['hero', 'features', 'pipeline', 'demo'].map((id) => {
            const label = id === 'hero' ? 'Overview' : id === 'features' ? 'Capabilities' : id === 'pipeline' ? 'Tech Pipeline' : 'Live Webcam Demo';
            return (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="cursor-pointer font-sans text-xs text-[#9AA5B8] hover:text-white transition-colors"
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Disclaimer / Regulatory column (4 cols) */}
        <div className="md:col-span-4 flex flex-col items-start gap-3">
          <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-2">
            Prototype Disclaimer
          </h4>
          <p className="font-sans text-[10px] text-[#9AA5B8] leading-relaxed">
            <b>Disclaimer:</b> DriveGuard is an interactive research prototype demonstrating local WASM neural eye/mouth tracking. It is not an officially certified automotive diagnostic instrument or ADAS system. Never operate a vehicle under physical exhaustion or cognitive distraction.
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-sans text-[10px] text-[#9AA5B8]">
          &copy; {new Date().getFullYear()} DriveGuard Research. Open Source under MIT.
        </span>
        <div className="flex gap-6 font-sans text-[10px] text-[#9AA5B8]">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          <a href="mailto:support@driveguard.ai" className="hover:text-white transition-colors flex items-center gap-1">
            <Mail className="w-3 h-3" />
            support@driveguard.ai
          </a>
        </div>
      </div>

    </footer>
  );
}
