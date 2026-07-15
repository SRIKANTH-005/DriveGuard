import React from 'react';
import { Play, ChevronDown, ShieldAlert, Cpu, EyeOff } from 'lucide-react';
import HUDScene from './3d/HUDScene';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-24 pb-16 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Visual background accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Hero Content (7 cols on desktop) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 self-center lg:self-start bg-primary/10 border border-primary/20 rounded-full px-4.5 py-1 text-xs font-semibold text-primary mb-6 animate-pulse">
            <ShieldAlert className="w-3.5 h-3.5" />
            AI-POWERED ACCIDENT PREVENTION
          </div>

          {/* Heading */}
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white leading-[1.05] tracking-tight mb-6">
            See the moment <br />
            before it becomes <br />
            an <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-success glow-primary">accident</span>.
          </h1>

          {/* Subheading */}
          <p className="font-sans text-[#9AA5B8] text-base md:text-lg max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0">
            DriveGuard is a local, camera-based AI safety copilot that monitors driver alertness, blinks, yawn frequency, and distraction in real time. It detects fatigue and alerts you before a lapse in attention becomes critical.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
            <button
              onClick={() => scrollTo('demo')}
              className="cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary/95 text-[#05070D] font-display font-extrabold px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(0,229,255,0.3)] hover:shadow-[0_0_35px_rgba(0,229,255,0.55)] hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-current" />
              Try Live Demo
            </button>
            <button
              onClick={() => scrollTo('pipeline')}
              className="cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-display font-bold px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5"
            >
              See How It Works
            </button>
          </div>
        </div>

        {/* Hero 3D HUD Graphic (5 cols on desktop) */}
        <div className="lg:col-span-5 h-[350px] sm:h-[450px] w-full flex items-center justify-center relative">
          <div className="absolute inset-0 bg-[#0B111F]/20 rounded-3xl border border-white/5 backdrop-blur-sm overflow-hidden glass-panel-glow">
            {/* Scanning line for 3D grid HUD */}
            <div className="hud-scan-line" />
            
            {/* Real-time 3D Scene */}
            <HUDScene activeStep={1} stateMode="normal" speed={1.0} />

            {/* Minor telemetry indicators overlay */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-primary/70 flex flex-col gap-0.5 pointer-events-none">
              <span>SYS.LOC: LOCAL_WASM</span>
              <span>DEV.CAM: CAPTURE_READY</span>
              <span>GRID: 478_LANDMARKS</span>
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[9px] text-success/70 flex items-center gap-1.5 pointer-events-none">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-ping" />
              60 FPS RENDER
            </div>
          </div>
        </div>

      </div>

      {/* Stats ticker belt */}
      <div className="w-full border-y border-white/5 bg-[#05070D]/40 backdrop-blur-sm py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '1.5s', label: 'Fatigue reaction gap', desc: 'Slower brake response' },
            { value: '1 in 5', label: 'Fatal accidents', desc: 'Caused by driver drowsiness' },
            { value: '0ms', label: 'Cloud latency', desc: 'Processes locally inside browser' },
            { value: '100%', label: 'Camera privacy', desc: 'Video never leaves device' },
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col text-center md:text-left border-r border-white/5 last:border-0 pr-4 last:pr-0">
              <span className="font-display font-black text-3xl md:text-4xl text-primary glow-primary mb-1">
                {stat.value}
              </span>
              <span className="font-sans font-bold text-xs text-white uppercase tracking-wider mb-0.5">
                {stat.label}
              </span>
              <span className="font-sans text-[11px] text-[#9AA5B8]">
                {stat.desc}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        onClick={() => scrollTo('problem')} 
        className="mt-8 flex flex-col items-center gap-1 cursor-pointer animate-bounce text-[#9AA5B8] hover:text-white transition-colors"
      >
        <span className="font-mono text-[9px] tracking-widest uppercase">Scroll Down</span>
        <ChevronDown className="w-4 h-4 text-primary" />
      </div>
    </section>
  );
}
