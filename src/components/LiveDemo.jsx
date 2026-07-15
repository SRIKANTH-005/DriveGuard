import React, { useState } from 'react';
import { Camera, Layers, Volume2, VolumeX, Eye } from 'lucide-react';
import useDrowsinessDetector from '../hooks/useDrowsinessDetector';
import FullscreenDemoModal from './FullscreenDemoModal';

export default function LiveDemo({ onAddLogEvent }) {
  const [isMuted, setIsMuted] = useState(false);
  const [sessionLogs, setSessionLogs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSimulatorMode, setIsSimulatorMode] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);

  // Bind custom vision detector hook
  const {
    status,
    metrics,
    blinks,
    yawns,
    distractions,
    modelLoading,
    loadingMessage,
    cameraError,
    startDetection,
    stopDetection,
    calibrateBaseline
  } = useDrowsinessDetector();

  // Local log collector
  const addLog = (eventText, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    const newLog = { timestamp, eventText, type };
    setSessionLogs(prev => [newLog, ...prev].slice(0, 10));
    
    // Bubble up to parent App.jsx driving reports
    if (onAddLogEvent) {
      onAddLogEvent(newLog);
    }
  };

  // Launch live camera full-screen modal
  const handleLaunchLive = async () => {
    console.log('[DriveGuard] 1. Requesting camera stream in parent click handler...');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" }
      });
      console.log('[DriveGuard] 2. Stream obtained successfully:', stream);
      
      setCameraStream(stream);
      setIsSimulatorMode(false);
      setIsModalOpen(true);
      addLog("Camera access granted, mounting HUD", "success");
    } catch (err) {
      console.error('[DriveGuard] getUserMedia request failed in click handler:', err.name, err.message);
      
      let userFriendlyError = `Could not start camera: ${err.message}`;
      if (err.name === 'NotAllowedError') {
        userFriendlyError = 'Camera permission was denied. Please allow camera access in your browser settings and try again.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        userFriendlyError = 'No camera device was found on this hardware.';
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        userFriendlyError = 'Your camera is already in use by another app or browser tab.';
      } else if (err.name === 'SecurityError') {
        userFriendlyError = 'Camera access is blocked by browser security guidelines (HTTPS required).';
      }
      
      addLog(`Camera Error: ${err.name}`, "error");
      
      // Force trigger simulator since camera is blocked
      setIsSimulatorMode(true);
      setIsModalOpen(true);
    }
  };

  // Launch simulated cockpit full-screen modal
  const handleLaunchSimulator = () => {
    setIsSimulatorMode(true);
    setIsModalOpen(true);
  };

  // Close modal and stop detection
  const handleCloseModal = () => {
    console.log('[DriveGuard] Closing modal, clearing tracks...');
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    stopDetection();
    setIsModalOpen(false);
  };

  return (
    <section id="demo" className="relative py-24 bg-[#05070D]/90 border-b border-white/5 overflow-hidden">
      
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4.5 py-1 text-xs font-semibold text-primary mb-4 animate-pulse">
            <Camera className="w-3.5 h-3.5" />
            LIVE DRIVER MONITORING HUD
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-4">
            Interactive Safety Cockpit
          </h2>
          <p className="font-sans text-[#9AA5B8] text-sm md:text-base leading-relaxed">
            Experience real-time driver tracking in our immersive, full-screen HUD telemetry dashboard. Processed fully locally inside your browser.
          </p>
        </div>

        {/* Dashboard Launcher Card */}
        <div className="max-w-3xl mx-auto bg-white/[0.01] border border-white/5 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden glass-panel">
          
          {/* Subtle tech crosshairs overlay */}
          <div className="absolute top-4 left-4 font-mono text-[8px] text-white/20 select-none">GRID_READY</div>
          <div className="absolute bottom-4 right-4 font-mono text-[8px] text-white/20 select-none">60_FPS_SCAN</div>

          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-8 shadow-[0_0_20px_rgba(0,229,255,0.15)] warning-pulse">
            <Eye className="w-8 h-8 text-primary glow-primary" />
          </div>

          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-4">
            Launch HUD Telemetry Session
          </h3>
          <p className="font-sans text-sm text-[#9AA5B8] max-w-md mx-auto mb-10 leading-relaxed">
            Clicking below opens a full-screen cockpit HUD. The browser will query camera device permission to map face structures.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleLaunchLive}
              className="cursor-pointer w-full sm:w-auto bg-primary hover:bg-primary/95 text-[#05070D] font-display font-extrabold px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(0,229,255,0.2)] hover:shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              Test Live Demo
            </button>
            <button
              onClick={handleLaunchSimulator}
              className="cursor-pointer w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white font-display font-bold px-8 py-4 rounded-full border border-white/10 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Layers className="w-4 h-4 text-primary" />
              Simulate Commute
            </button>
          </div>

          <div className="mt-8 border-t border-white/5 pt-6 flex items-center justify-center gap-6 text-[10px] font-mono text-[#9AA5B8]">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-success warning-pulse" /> 100% PRIVATE</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> NO DATA EXPORTS</span>
          </div>

        </div>

      </div>

      {/* Portal Modal Overlay */}
      {isModalOpen && (
        <FullscreenDemoModal
          stream={cameraStream}
          useSimulator={isSimulatorMode}
          status={status}
          metrics={metrics}
          blinks={blinks}
          yawns={yawns}
          distractions={distractions}
          modelLoading={modelLoading}
          loadingMessage={loadingMessage}
          cameraError={cameraError}
          sessionLogs={sessionLogs}
          isMuted={isMuted}
          onMuteToggle={() => setIsMuted(!isMuted)}
          onClose={handleCloseModal}
          startDetection={startDetection}
          stopDetection={stopDetection}
          calibrateBaseline={calibrateBaseline}
          addLog={addLog}
        />
      )}

    </section>
  );
}
