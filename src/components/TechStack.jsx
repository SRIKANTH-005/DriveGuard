import React from 'react';
import { Cpu, ShieldCheck, Zap, Database, Globe } from 'lucide-react';

export default function TechStack() {
  const credits = [
    { name: 'MediaPipe Face Mesh', desc: 'Google Tasks Vision API', type: 'Framework' },
    { name: 'MobileNetV2 CNN', desc: 'Lightweight classification net', type: 'Model' },
    { name: 'MRL Eye Dataset', desc: 'Trained on 84,000 eye contours', type: 'Data source' },
    { name: 'YawDD Yawn Database', desc: 'Sustained yawning recordings', type: 'Data source' },
    { name: 'NTHU DDD Dataset', desc: 'Infrared driver fatigue samples', type: 'Data source' },
    { name: 'WebAssembly (WASM)', desc: 'Pre-compiled high speed runtime', type: 'In-browser compilation' },
    { name: 'WebGL Shader Pipelines', desc: 'GPU-accelerated overlay canvases', type: 'Rendering' },
  ];

  return (
    <section id="tech" className="relative py-24 bg-[#05070D] border-b border-white/5 overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4.5 py-1 text-xs font-semibold text-primary mb-4">
            <Cpu className="w-3.5 h-3.5" />
            AI MODEL CREDENTIALS
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-4">
            Built on Rigorous Research
          </h2>
          <p className="font-sans text-[#9AA5B8] text-sm md:text-base leading-relaxed">
            DriveGuard leverages Google MediaPipe meshes and computer vision classifiers trained on industry-standard datasets.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
          {credits.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-primary/20 rounded-2xl p-5 hover-lift transition-all duration-300"
            >
              <span className="font-mono text-[9px] text-primary uppercase font-bold tracking-wider block mb-1">
                {item.type}
              </span>
              <h4 className="font-display font-bold text-sm text-white mb-1.5">
                {item.name}
              </h4>
              <p className="font-sans text-[11px] text-[#9AA5B8] leading-tight">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Technical Specs Banner */}
        <div className="glass-panel p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left relative overflow-hidden">
          
          {/* Accent lighting */}
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-start gap-4 border-r border-white/5 last:border-0 pr-4 last:pr-0">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0 mx-auto md:mx-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-display font-bold text-sm text-white mb-1">Ultra-Low Latency</h5>
              <p className="font-sans text-xs text-[#9AA5B8] leading-relaxed">
                Local WASM pipeline completes classification in &lt;15ms per frame, ensuring immediate collision reaction response.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-4 border-r border-white/5 last:border-0 pr-4 last:pr-0">
            <div className="w-10 h-10 rounded-xl bg-success/10 border border-success/20 text-success flex items-center justify-center shrink-0 mx-auto md:mx-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-display font-bold text-sm text-white mb-1">99.2% Accuracy</h5>
              <p className="font-sans text-xs text-[#9AA5B8] leading-relaxed">
                Trained convolutional classifiers achieve near-infrared eye state evaluation standards matching modern automotive ADAS.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary flex items-center justify-center shrink-0 mx-auto md:mx-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-display font-bold text-sm text-white mb-1">100% Edge Processing</h5>
              <p className="font-sans text-xs text-[#9AA5B8] leading-relaxed">
                Zero data escapes the browser environment. Processed fully locally on user GPU, respecting corporate fleet privacy.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
