import React from 'react';
import { AlertTriangle, Clock, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProblemStatement() {
  const data = [
    { label: 'Alert Driver (Normal)', time: 0.75, color: '#3DDC97', percent: 'Baseline' },
    { label: 'Distracted (looking at phone)', time: 1.45, color: '#FF9F1C', percent: '+93% latency' },
    { label: 'Fatigued (4sec microsleep)', time: 2.20, color: '#FF4D5E', percent: '+193% latency' },
  ];

  return (
    <section id="problem" className="relative py-24 bg-[#05070D]/70 border-b border-white/5 overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-danger/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Copy (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 bg-danger/10 border border-danger/20 rounded-full px-4 py-1 text-xs font-semibold text-danger mb-6 w-fit">
            <AlertTriangle className="w-3.5 h-3.5" />
            THE DANGER
          </div>

          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white leading-tight mb-6">
            A split second of sleep <br />
            leads to a lifetime of regret.
          </h2>

          <div className="space-y-5 font-sans text-[#9AA5B8] text-sm md:text-base leading-relaxed">
            <p>
              Fatigue is a silent killer on our highways. When a driver enters a <b>microsleep</b> (a brief, involuntary episode of attention loss lasting up to 10 seconds), they are travelling at highway speeds completely blind. A vehicle moving at 70 mph covers <span className="text-white font-semibold">100 feet in just 1 second</span>.
            </p>
            <p>
              Modern ADAS (Advanced Driver Assistance Systems) focus heavily on lane keeping or braking, but often ignore the driver themselves. DriveGuard bridges this gap by introducing real-time driver monitoring using the device's camera.
            </p>
            <p>
              By identifying the micro-tells of fatigue—like eye-closure patterns (EAR), yawning frequency (MAR), and prolonged glances away from the windshield—it prevents accidents before they occur.
            </p>
          </div>

          <div className="flex items-start gap-4 mt-8 bg-white/5 border border-white/5 rounded-2xl p-5 backdrop-blur-sm">
            <Clock className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display font-bold text-sm text-white mb-1">Reaction Speed is Key</h4>
              <p className="font-sans text-xs text-[#9AA5B8] leading-relaxed">
                Even small delays in reaction time multiply stopping distances. If you are distracted or drowsy, your braking distance can more than double, leading to severe impacts.
              </p>
            </div>
          </div>
        </div>

        {/* Reaction Time Chart (6 cols) */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-4 right-4 flex items-center gap-1.5 font-mono text-[9px] text-[#9AA5B8]">
              <div className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse" />
              SIMULATED TEST DATA
            </div>

            <h3 className="font-display font-extrabold text-lg text-white mb-6 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-primary" />
              Reaction Time Degradation
            </h3>

            <div className="space-y-6">
              {data.map((item, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#9AA5B8]">{item.label}</span>
                    <span className="font-mono text-white flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-[#9AA5B8]">{item.percent}</span>
                      {item.time.toFixed(2)} sec
                    </span>
                  </div>
                  
                  {/* Bar boundary */}
                  <div className="w-full h-8 bg-white/5 rounded-lg overflow-hidden relative border border-white/5">
                    {/* Animated fill */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(item.time / 2.5) * 100}%` }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: idx * 0.15 }}
                      className="h-full rounded-r-md flex items-center px-3"
                      style={{ backgroundColor: item.color }}
                    >
                      <span className="font-mono text-[10px] font-black text-[#05070D]">
                        {(item.time * 1000).toFixed(0)}ms
                      </span>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/5 pt-6 text-center">
              <p className="font-sans text-[11px] text-[#9AA5B8]">
                Based on National Highway Traffic Safety Administration (NHTSA) testing guidelines for stopping times at 65mph under variable driver focus.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
