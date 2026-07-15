import { useEffect, useRef } from 'react';

export default function useAlarm(shouldPlay, isMuted) {
  const alarmRef = useRef(null);

  useEffect(() => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    
    if (!alarmRef.current && AudioContextClass) {
      alarmRef.current = {
        ctx: null,
        osc: null,
        gain: null,
        interval: null,
        active: false,
        
        init() {
          if (this.ctx) return;
          this.ctx = new AudioContextClass();
        },
        
        start() {
          this.init();
          if (!this.ctx || this.active) return;
          try {
            this.ctx.resume();
            this.osc = this.ctx.createOscillator();
            this.gain = this.ctx.createGain();
            
            // Sawtooth frequency wave for high-visibility warning sound
            this.osc.type = 'sawtooth';
            this.osc.frequency.setValueAtTime(880, this.ctx.currentTime); // 880Hz alert tone
            
            this.gain.gain.setValueAtTime(0, this.ctx.currentTime);
            this.gain.gain.linearRampToValueAtTime(0.25, this.ctx.currentTime + 0.04);
            
            this.osc.connect(this.gain);
            this.gain.connect(this.ctx.destination);
            this.osc.start();
            this.active = true;
            
            // Pulse the beep volume
            this.interval = setInterval(() => {
              if (!this.ctx) return;
              const now = this.ctx.currentTime;
              if (this.gain) {
                // Toggle between full warning volume and silent beeps
                this.gain.gain.setValueAtTime(this.gain.gain.value === 0 ? 0.25 : 0, now);
              }
            }, 140);
          } catch (e) {
            console.warn("Alarm AudioContext block initialization failed:", e);
          }
        },
        
        stop() {
          if (!this.active) return;
          if (this.interval) clearInterval(this.interval);
          try {
            if (this.osc) {
              this.osc.stop();
              this.osc.disconnect();
            }
            if (this.gain) {
              this.gain.disconnect();
            }
          } catch (e) {
            // ignore
          }
          this.osc = null;
          this.gain = null;
          this.active = false;
        }
      };
    }

    // Play or Pause audio alarm based on flags
    if (shouldPlay && !isMuted) {
      alarmRef.current?.start();
    } else {
      alarmRef.current?.stop();
    }

    return () => {
      alarmRef.current?.stop();
    };
  }, [shouldPlay, isMuted]);
}
