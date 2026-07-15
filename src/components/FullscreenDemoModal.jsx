import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Volume2, VolumeX, AlertTriangle, Layers, Eye, RefreshCw } from 'lucide-react';
import HUDScene from './3d/HUDScene';

// Native Fullscreen API Helpers
const openFullscreen = (el) => {
  try {
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen(); // Safari
    else if (el.msRequestFullscreen) el.msRequestFullscreen(); // IE11
  } catch (e) {
    console.warn("[DriveGuard] Fullscreen request blocked by browser permissions:", e);
  }
};

const exitFullscreen = () => {
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  } catch (e) {
    console.warn("[DriveGuard] Fullscreen exit error:", e);
  }
};

export default function FullscreenDemoModal({
  stream,
  useSimulator,
  status,
  metrics,
  blinks,
  yawns,
  distractions,
  modelLoading,
  loadingMessage,
  cameraError,
  sessionLogs,
  isMuted,
  onMuteToggle,
  onClose,
  startDetection,
  stopDetection,
  calibrateBaseline,
  addLog
}) {
  const modalRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Shared close and cleanup handler
  const handleExit = () => {
    console.log('[DriveGuard] Exiting modal, stopping tracking contexts...');
    exitFullscreen();
    stopDetection();
    onClose();
  };

  useEffect(() => {
    // 1. Lock background scrolling
    document.body.style.overflow = 'hidden';

    // 2. Open Native Fullscreen
    if (modalRef.current) {
      openFullscreen(modalRef.current);
    }

    // 3. Launch detection flow (Refs are guaranteed mounted now!)
    if (useSimulator) {
      console.log('[DriveGuard] Launching simulator loop inside modal...');
      startDetection(null, null, addLog);
    } else {
      console.log('[DriveGuard] Launching camera stream inside modal. Refs:', {
        video: !!videoRef.current,
        canvas: !!canvasRef.current
      });
      startDetection(videoRef.current, canvasRef.current, addLog);
    }

    // 4. Keyboard Escape key binding
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // 5. Native Fullscreen Exit Listener (F11, Swipe out sync)
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        console.log('[DriveGuard] Native Fullscreen dismissed by user gesture');
        // Let the modal stay active but exit native fullscreen safely
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, [useSimulator]);

  // Determine active warning state colors
  const isWarningActive = status === 'drowsy' || status === 'distracted' || status === 'yawning';
  
  const stateTheme = {
    color: status === 'drowsy' ? '#FF4D5E' : isWarningActive ? '#FF9F1C' : '#3DDC97',
    borderClass: status === 'drowsy' 
      ? 'border-[#FF4D5E]/60 shadow-[0_0_40px_rgba(255,77,94,0.3)] warning-pulse' 
      : isWarningActive 
        ? 'border-[#FF9F1C]/50 shadow-[0_0_30px_rgba(255,159,28,0.2)] warning-pulse' 
        : 'border-[#3DDC97]/20 shadow-[0_0_30px_rgba(61,220,151,0.06)]',
    badgeClass: status === 'drowsy' 
      ? 'bg-[#FF4D5E]/20 text-[#FF4D5E] border-[#FF4D5E]/40 warning-pulse' 
      : isWarningActive 
        ? 'bg-[#FF9F1C]/20 text-[#FF9F1C] border-[#FF9F1C]/30 animate-pulse' 
        : 'bg-[#3DDC97]/15 text-[#3DDC97] border-[#3DDC97]/25'
  };

  return createPortal(
    <div 
      ref={modalRef} 
      className="fixed inset-0 bg-[#05070D] z-[9999] flex flex-col justify-center items-center p-4 sm:p-6 overflow-hidden select-none"
    >
      {/* Background neon radial overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-primary/2 rounded-full blur-[140px] pointer-events-none" />
      {isWarningActive && status === 'drowsy' && (
        <div className="absolute inset-0 bg-[#FF4D5E]/5 pointer-events-none z-10 warning-pulse" />
      )}

      {/* Main Top Header Controls */}
      <div className="w-full max-w-5xl flex items-center justify-between mb-4 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Eye className="w-4.5 h-4.5 text-primary glow-primary" />
          </div>
          <span className="font-display font-extrabold text-sm tracking-tight text-white">
            DRIVE<span className="text-primary">GUARD HUD</span>
          </span>
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 rounded-full px-3 py-1 text-[10px] font-mono text-[#9AA5B8] uppercase">
            <div className="w-1.5 h-1.5 rounded-full bg-success warning-pulse" />
            Active Commute Scanning
          </div>
        </div>

        {/* Right control cluster */}
        <div className="flex items-center gap-4">
          {/* Recalibrate button */}
          {!cameraError && (
            <button
              onClick={calibrateBaseline}
              className="cursor-pointer bg-white/5 hover:bg-white/10 text-white font-sans text-xs font-bold px-4 py-2 rounded-xl border border-white/5 transition-all flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Recalibrate Baselines
            </button>
          )}

          {/* Mute toggle */}
          <button
            onClick={onMuteToggle}
            className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer text-white"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-danger animate-pulse" /> : <Volume2 className="w-4 h-4 text-primary" />}
          </button>

          {/* Close button */}
          <button
            onClick={handleExit}
            className="p-2.5 rounded-xl bg-danger/10 border border-danger/20 hover:bg-danger/25 text-danger transition-colors cursor-pointer"
            title="Exit Fullscreen HUD (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Immersive Cockpit Frame */}
      <div className="w-full max-w-5xl flex-grow flex flex-col justify-center items-center relative z-20">
        
        <div className={`relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden border bg-black flex items-center justify-center transition-all duration-300 ${stateTheme.borderClass}`}>
          
          {/* Active Live Video Element (decodes in background, rendered via Canvas paint loop) */}
          {!useSimulator && !cameraError && (
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover scale-x-[-1] z-10 opacity-0 pointer-events-none"
              autoPlay
              muted
              playsInline
            />
          )}

          {/* Overlay Canvas points */}
          {!useSimulator && !cameraError && (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover scale-x-[-1] z-20 pointer-events-none"
            />
          )}

          {/* Simulator Viewport */}
          {useSimulator && (
            <div className="absolute inset-0 w-full h-full relative z-20 bg-slate-950 flex flex-col justify-center items-center">
              <div className="w-full h-full opacity-60 absolute">
                <HUDScene 
                  activeStep={2} 
                  stateMode={status === 'drowsy' ? 'danger' : status === 'alert' ? 'normal' : 'warning'} 
                  speed={status === 'drowsy' ? 0.3 : 1.2} 
                />
              </div>
              <div className="relative z-30 flex flex-col items-center">
                <Layers className="w-14 h-14 text-primary animate-bounce mb-3" />
                <span className="font-display font-extrabold text-xl text-white">SIMULATED DRIVING COCKPIT</span>
                <span className="font-mono text-xs text-[#9AA5B8] mt-1">Generative aspect ratios running...</span>
              </div>
            </div>
          )}

          {/* Camera connection loader */}
          {modelLoading && (
            <div className="absolute inset-0 bg-[#05070D] z-30 flex flex-col items-center justify-center p-6 text-center">
              <RefreshCw className="w-10 h-10 text-primary animate-spin mb-4" />
              <h4 className="font-display font-bold text-white text-base mb-1">Booting Vision Pipelines</h4>
              <p className="font-sans text-xs text-[#9AA5B8]">{loadingMessage}</p>
            </div>
          )}

          {/* Connection Error Frame */}
          {cameraError && (
            <div className="absolute inset-0 bg-[#05070D]/95 z-30 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-danger/10 border border-danger/25 flex items-center justify-center text-danger mb-4">
                <AlertTriangle className="w-7 h-7 warning-pulse" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white mb-2">HUD Connection Interrupted</h3>
              <p className="font-sans text-sm text-[#9AA5B8] max-w-md mb-6 leading-relaxed">
                {cameraError}
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => startDetection(videoRef.current, canvasRef.current)}
                  className="cursor-pointer bg-primary hover:bg-primary/95 text-[#05070D] font-display font-extrabold px-6 py-3 rounded-full text-sm transition-all"
                >
                  Retry Connection
                </button>
                <button
                  onClick={() => startSimulator(logCallbackRef.current)}
                  className="cursor-pointer bg-white/5 hover:bg-white/10 text-white font-display font-bold px-6 py-3 rounded-full text-sm transition-all"
                >
                  Run Simulator Fallback
                </button>
              </div>
            </div>
          )}

          {/* Top-Left Status Badge overlay */}
          {(!modelLoading && !cameraError) && (
            <div className="absolute top-4 left-4 z-30 flex flex-col gap-2 pointer-events-none">
              <div className={`flex items-center gap-2 rounded-full px-4.5 py-1.5 text-xs font-bold font-display uppercase border shadow-lg ${stateTheme.badgeClass}`}>
                <span className="w-2 h-2 rounded-full bg-current" />
                {status === 'alert' && 'SYS.MONITOR: ALERT'}
                {status === 'drowsy' && '⚠ SLEEP WARNING: FATIGUE'}
                {status === 'yawning' && '⚠ FATIGUE WARNING: YAWNING'}
                {status === 'distracted' && '⚠ CABIN WARNING: DISTRACTED'}
                {status === 'idle' && 'sensor standby'}
              </div>
            </div>
          )}

          {/* Top-Right telemetry telemetry indices overlay */}
          {(!modelLoading && !cameraError) && (
            <div className="absolute top-4 right-4 z-30 font-mono text-[10px] text-white/55 flex flex-col items-end gap-1 pointer-events-none bg-black/40 backdrop-blur-xs px-3 py-2 rounded-xl border border-white/5">
              <span>EAR: {metrics.ear.toFixed(3)}</span>
              <span>MAR: {metrics.mar.toFixed(3)}</span>
              <span>YAW: {Math.round(metrics.yaw * 100)}°</span>
            </div>
          )}

          {/* Bottom-Left session counters overlay */}
          {(!modelLoading && !cameraError) && (
            <div className="absolute bottom-4 left-4 z-30 grid grid-cols-3 gap-2.5 font-mono text-[9px] pointer-events-none">
              <div className="bg-black/55 backdrop-blur-xs border border-white/5 rounded-xl px-3 py-1.5 text-center">
                <span className="block font-bold text-xs text-primary">{blinks}</span>
                <span className="text-white/40 uppercase text-[8px]">Blinks</span>
              </div>
              <div className="bg-black/55 backdrop-blur-xs border border-white/5 rounded-xl px-3 py-1.5 text-center">
                <span className="block font-bold text-xs text-secondary">{yawns}</span>
                <span className="text-white/40 uppercase text-[8px]">Yawns</span>
              </div>
              <div className="bg-black/55 backdrop-blur-xs border border-white/5 rounded-xl px-3 py-1.5 text-center">
                <span className="block font-bold text-xs text-danger">{distractions}</span>
                <span className="text-white/40 uppercase text-[8px]">Distracted</span>
              </div>
            </div>
          )}

          {/* Bottom-Right telemetry specs */}
          {(!modelLoading && !cameraError) && (
            <div className="absolute bottom-4 right-4 z-30 font-mono text-[8px] text-primary/75 pointer-events-none bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/5">
              EDGE_WASM // GPU_ACCEL // 60fps
            </div>
          )}

        </div>

        {/* Escape Hint Text */}
        <span className="font-sans text-xs text-[#9AA5B8] mt-4 opacity-75">
          Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-white">Esc</kbd> or click the <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-white">X</kbd> icon to return to dashboard.
        </span>

      </div>

      {/* Live Log Stream at bottom of modal overlay */}
      <div className="w-full max-w-3xl h-[100px] border border-white/5 bg-black/20 backdrop-blur-md rounded-2xl p-4 flex flex-col justify-between z-20 mb-4 mt-2">
        <span className="font-display font-bold text-[10px] text-[#9AA5B8] uppercase block mb-1">Cockpit Event Log</span>
        <div className="flex-grow overflow-y-auto space-y-1.5 font-mono text-[9px] pr-2 scrollbar-thin">
          {sessionLogs.length === 0 ? (
            <span className="text-[#9AA5B8]/40 block text-center mt-3">Calibrating sensors...</span>
          ) : (
            sessionLogs.map((log, idx) => (
              <div key={idx} className="flex gap-2.5 items-start">
                <span className="text-[#9AA5B8]/50 shrink-0">[{log.timestamp}]</span>
                <span className={`${
                  log.type === 'danger' && 'text-danger font-bold'
                } ${
                  log.type === 'warning' && 'text-secondary font-bold'
                } ${
                  log.type === 'success' && 'text-success'
                } ${
                  log.type === 'info' && 'text-[#9AA5B8]'
                }`}>
                  {log.eventText}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
