import React from 'react';
import { Eye, Coffee, Milestone, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CoreIdea() {
  const cards = [
    {
      title: 'Drowsiness Detection',
      icon: Eye,
      description: 'Calculates the Eye Aspect Ratio (EAR) from 12 distinct eyelid coordinates. Alerts you when your eyelids remain closed beyond 1.5 seconds, signaling microsleep.',
      metric: 'EAR < 0.20',
      color: '#00E5FF',
      anim: {
        animate: { scaleY: [1, 0.1, 1], transition: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' } }
      }
    },
    {
      title: 'Yawn Analysis',
      icon: Coffee,
      description: 'Measures the Mouth Aspect Ratio (MAR) to detect deep, involuntary yawning. Identifies early signs of physical exhaustion before cognitive lapse occurs.',
      metric: 'MAR > 0.50',
      color: '#FF9F1C',
      anim: {
        animate: { scale: [1, 1.3, 1], borderRadius: ['20%', '50%', '20%'], transition: { repeat: Infinity, duration: 3, ease: 'easeInOut' } }
      }
    },
    {
      title: 'Distraction Triggers',
      icon: Compass,
      description: 'Computes head yaw and pitch from facial geometry symmetry. Triggers a warning if your gaze wanders away from the road grid for more than 2 seconds.',
      metric: 'Rotation > 22°',
      color: '#FF4D5E',
      anim: {
        animate: { rotate: [0, 30, -30, 0], transition: { repeat: Infinity, duration: 4, ease: 'easeInOut' } }
      }
    }
  ];

  return (
    <section id="features" className="relative py-24 bg-[#05070D] border-b border-white/5 overflow-hidden">
      
      {/* Background radial spotlight */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-success/10 border border-success/20 rounded-full px-4.5 py-1 text-xs font-semibold text-success mb-4">
            <Milestone className="w-3.5 h-3.5" />
            CORE CAPABILITIES
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-4">
            Tri-Factor Active Scanning
          </h2>
          <p className="font-sans text-[#9AA5B8] text-sm md:text-base leading-relaxed">
            DriveGuard combines three real-time telemetry pipelines to form a comprehensive safety net inside the cabin.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div 
              key={idx} 
              className="glass-panel hover-lift p-8 rounded-3xl flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle background glow on hover */}
              <div 
                className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-[40px] opacity-10 transition-opacity duration-300 group-hover:opacity-30" 
                style={{ backgroundColor: card.color }}
              />

              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-6">
                  <motion.div {...card.anim}>
                    <card.icon 
                      className="w-6 h-6 transition-colors duration-300"
                      style={{ color: card.color }} 
                    />
                  </motion.div>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-white mb-4 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-sm text-[#9AA5B8] leading-relaxed mb-6">
                  {card.description}
                </p>
              </div>

              {/* Metric Threshold Badge */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-4">
                <span className="font-sans text-xs text-[#9AA5B8]">SCANNING THRESHOLD</span>
                <span 
                  className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-white/5 border border-white/5"
                  style={{ color: card.color }}
                >
                  {card.metric}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
