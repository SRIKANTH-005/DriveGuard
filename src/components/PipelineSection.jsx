import React, { useState } from 'react';
import HUDScene from './3d/HUDScene';
import { Camera, Focus, BarChart3, Binary, AlertOctagon, RefreshCw } from 'lucide-react';

export default function PipelineSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      title: 'Face Detection',
      icon: Camera,
      short: 'Locks coordinate anchor',
      desc: 'Retrieves raw camera frames and isolates the driver\'s facial boundary using an ultra-light SSD face detector optimized for low-light cabin environments.'
    },
    {
      id: 1,
      title: 'Landmark Extraction',
      icon: Focus,
      short: '478 mesh nodes mapped',
      desc: 'Maps the contours of the face, eyelids, and lips. The WebGL-accelerated mesh tracks skin deformations in 3D, running fully locally at 60fps.'
    },
    {
      id: 2,
      title: 'EAR & MAR Computations',
      icon: BarChart3,
      short: 'Aspect ratio calculus',
      desc: 'Calculates the Eye Aspect Ratio (EAR) and Mouth Aspect Ratio (MAR) dynamically to quantify the eye opening height and lip separation width.'
    },
    {
      id: 3,
      title: 'Neural Networks',
      icon: Binary,
      short: 'State classification model',
      desc: 'Feeds coordinates into a temporal convolutional classifier to predict state probability scores (e.g., eyes closed, yawning, or normal breathing).'
    },
    {
      id: 4,
      title: 'Temporal State Machine',
      icon: AlertOctagon,
      short: 'Averaging frame buffer queue',
      desc: 'Buffers frames to calculate duration. A single blink is ignored, but a 1.5-second (90 frames) eye closure triggers the alarm sequence.'
    },
    {
      id: 5,
      title: 'Head Pose Estimation',
      icon: RefreshCw,
      short: 'Yaw & Pitch geometry',
      desc: 'Evaluates head yaw (side-to-side) and pitch (up-and-down). If your head is turned away from the windshield for >2.0s, a distraction alert is issued.'
    }
  ];

  return (
    <section id="pipeline" className="relative py-24 bg-[#05070D]/80 border-b border-white/5 overflow-hidden">
      
      {/* Background radial spotlight */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 text-center lg:text-left">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-4">
            The Processing Pipeline
          </h2>
          <p className="font-sans text-[#9AA5B8] text-sm md:text-base leading-relaxed">
            Click through the pipeline stages to see how DriveGuard translates a raw camera stream into actionable, life-saving alerts in real time.
          </p>
        </div>

        {/* Interactive layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Steps Timeline (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {steps.map((step) => {
              const isActive = activeStep === step.id;
              const Icon = step.icon;

              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`cursor-pointer transition-all duration-300 p-5 rounded-2xl border text-left flex gap-5 items-start ${
                    isActive 
                      ? 'bg-primary/5 border-primary/25 shadow-[0_0_20px_rgba(0,229,255,0.03)]' 
                      : 'bg-white/[0.01] border-white/5 hover:bg-white/[0.03]'
                  }`}
                >
                  {/* Icon step number indicator */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                    isActive 
                      ? 'bg-primary text-[#05070D] border-primary glow-primary' 
                      : 'bg-white/5 text-[#9AA5B8] border-white/5'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Content details */}
                  <div className="flex-grow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5 gap-1">
                      <h3 className={`font-display font-bold text-base transition-colors ${
                        isActive ? 'text-primary' : 'text-white'
                      }`}>
                        {step.title}
                      </h3>
                      <span className={`font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${
                        isActive 
                          ? 'text-primary bg-primary/10 border-primary/20' 
                          : 'text-[#9AA5B8] bg-white/5 border-white/5'
                      }`}>
                        {step.short}
                      </span>
                    </div>
                    {isActive && (
                      <p className="font-sans text-xs text-[#9AA5B8] leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                        {step.desc}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Synced 3D Viewport (5 cols) */}
          <div className="lg:col-span-5 h-[350px] sm:h-[450px] w-full flex items-center justify-center relative">
            <div className="absolute inset-0 bg-[#0B111F]/30 rounded-3xl border border-white/5 backdrop-blur-sm overflow-hidden glass-panel-glow flex flex-col justify-between">
              
              {/* Telemetry frame top header */}
              <div className="p-4 border-b border-white/5 flex items-center justify-between font-mono text-[10px] text-[#9AA5B8] z-20 bg-[#05070D]/40 backdrop-blur-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  HUD CORE RENDER
                </div>
                <span>STAGE {activeStep + 1} OF 6</span>
              </div>

              {/* R3F 3D Scene viewport */}
              <div className="flex-grow w-full relative">
                <HUDScene 
                  activeStep={activeStep} 
                  stateMode={activeStep === 4 ? 'warning' : 'normal'}
                />
              </div>

              {/* State ticker description footer */}
              <div className="p-4 border-t border-white/5 bg-[#05070D]/40 backdrop-blur-xs text-center font-mono text-[10px] text-primary z-20">
                {activeStep === 0 && 'FRAME_BOUNDS: LOCKED // WIDTH_ESTIMATE: OK'}
                {activeStep === 1 && 'EXTRACTING_LANDMARKS: 478_NODES_ACTIVE'}
                {activeStep === 2 && 'EAR: 0.28 (AVG) // MAR: 0.12 (CLOSED)'}
                {activeStep === 3 && 'CNN_CONFIDENCE: 98.4% NORMAL_EYES'}
                {activeStep === 4 && 'BUFFER_QUEUE: 78/90 // THRESHOLD_WARN'}
                {activeStep === 5 && 'HEAD_POSE: YAW: +24.5° // DISTRACTION_DET'}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
