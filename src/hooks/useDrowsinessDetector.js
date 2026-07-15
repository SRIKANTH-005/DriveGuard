import { useState, useEffect, useRef } from 'react';

// Math distance utility
const dist = (p1, p2) => {
  return Math.sqrt(
    Math.pow(p1.x - p2.x, 2) +
    Math.pow(p1.y - p2.y, 2) +
    Math.pow(p1.z - p2.z, 2)
  );
};

export default function useDrowsinessDetector() {
  const [cameraActive, setCameraActive] = useState(false);
  const [useSimulator, setUseSimulator] = useState(false);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [modelLoading, setModelLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [cameraError, setCameraError] = useState(null);
  
  // Real-time Metrics
  const [metrics, setMetrics] = useState({
    ear: 0.27,
    mar: 0.12,
    yaw: 0.0,
    pitch: 0.0
  });

  // State Status
  const [status, setStatus] = useState('idle'); // 'idle' | 'alert' | 'drowsy' | 'yawning' | 'distracted'

  // Counters
  const [blinks, setBlinks] = useState(0);
  const [yawns, setYawns] = useState(0);
  const [distractions, setDistractions] = useState(0);

  // References
  const faceLandmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const animationFrameId = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const logCallbackRef = useRef(null);

  // Frame count state buffers
  const closedFramesRef = useRef(0);
  const yawnFramesRef = useRef(0);
  const distractedFramesRef = useRef(0);
  const consecutiveNoFaceFramesRef = useRef(0);

  // Calibration Baselines
  const [earBaseline, setEarBaseline] = useState(0.26);
  const [marBaseline, setMarBaseline] = useState(0.14);

  // Helper to trigger logging
  const triggerLog = (msg, type = 'info') => {
    if (logCallbackRef.current) {
      logCallbackRef.current(msg, type);
    }
  };

  // Recalibrate thresholds
  const calibrateBaseline = () => {
    setEarBaseline(metrics.ear);
    setMarBaseline(metrics.mar);
    triggerLog(`Baseline calibrated: EAR ${metrics.ear.toFixed(2)}, MAR ${metrics.mar.toFixed(2)}`, 'success');
  };

  // Load Model once on demand
  const loadModel = async () => {
    if (faceLandmarkerRef.current) {
      console.log('[DriveGuard] FaceLandmarker model already loaded');
      return true;
    }
    console.log('[DriveGuard] Initializing FaceLandmarker model load...');
    setModelLoading(true);
    setLoadingMessage("Fetching neural network models...");
    try {
      const vision = await import('@mediapipe/tasks-vision');
      const { FilesetResolver, FaceLandmarker } = vision;

      setLoadingMessage("Resolving WebAssembly vision assets...");
      console.log('[DriveGuard] Resolving MediaPipe FilesetResolver WASM paths...');
      const filesetResolver = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm"
      );

      setLoadingMessage("Initializing neural face mesh (15MB)...");
      console.log('[DriveGuard] Downloading tasks-vision .task model file from storage...');
      const faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
          modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker_with_blendshapes/float16/1/face_landmarker_with_blendshapes.task",
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numFaces: 1
      });

      faceLandmarkerRef.current = faceLandmarker;
      setIsModelLoaded(true);
      console.log('[DriveGuard] FaceLandmarker model load successfully resolved');
      return true;
    } catch (e) {
      console.error("[DriveGuard] Failed to load FaceLandmarker WASM/model:", e);
      triggerLog("WASM loading error, launching simulator...", "warning");
      return false;
    } finally {
      setModelLoading(false);
    }
  };

  // Start Live Session
  const startDetection = async (videoEl, canvasEl, onLogEvent, activeStream = null) => {
    console.log('[DriveGuard] startDetection invoked. Stream provided:', !!activeStream);
    videoRef.current = videoEl;
    canvasRef.current = canvasEl;
    logCallbackRef.current = onLogEvent;
    setCameraError(null);

    // If we don't have video/canvas elements (e.g. simulation forced)
    if (!videoEl || !canvasEl) {
      console.log('[DriveGuard] Missing media elements. Launching simulator directly.');
      startSimulator(onLogEvent);
      return;
    }

    const isLoaded = await loadModel();

    if (!isLoaded) {
      console.warn('[DriveGuard] Model loading failed. Booting simulator mode.');
      startSimulator(onLogEvent);
      return;
    }

    let stream = activeStream;
    try {
      if (!stream) {
        setLoadingMessage("Requesting user camera feed...");
        console.log('[DriveGuard] Requesting camera stream via getUserMedia (no activeStream passed)...');
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480, facingMode: "user" }
        });
      } else {
        console.log('[DriveGuard] Reusing pre-obtained activeStream');
      }

      console.log('[DriveGuard] Camera stream ready:', stream);
      console.log('[DriveGuard] Video tracks telemetry:', stream.getVideoTracks());
      stream.getVideoTracks().forEach(t =>
        console.log(`[DriveGuard] Track details - label: "${t.label}", readyState: "${t.readyState}", enabled: ${t.enabled}, muted: ${t.muted}`)
      );

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        console.log('[DriveGuard] Attached stream, setting onloadedmetadata...');
        
        videoRef.current.onloadedmetadata = () => {
          console.log('[DriveGuard] Video metadata loaded successfully, invoking play()...');
          videoRef.current.play()
            .then(() => {
              console.log('[DriveGuard] Video play promise resolved. Feed is rendering.');
            })
            .catch(err => {
              console.error('[DriveGuard] videoRef.play() rejected:', err.name, err.message);
            });
        };
      } else {
        console.error('[DriveGuard] videoRef is null when attempting stream attachment!');
      }

      setCameraActive(true);
      setUseSimulator(false);
      setStatus('alert');
      
      triggerLog("Camera feed resolved successfully", "success");
      triggerLog("Client-side landmark analyzer online", "info");

      // Reset counters
      closedFramesRef.current = 0;
      yawnFramesRef.current = 0;
      distractedFramesRef.current = 0;
      consecutiveNoFaceFramesRef.current = 0;

      // Start looping
      console.log('[DriveGuard] Launching requestAnimationFrame rendering loops...');
      runLoop();
    } catch (err) {
      console.error("[DriveGuard] startDetection getUserMedia exception catch:", err.name, err.message);
      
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

      setCameraError(userFriendlyError);
      triggerLog(`Camera Error: ${err.name}`, "error");

      // Clean stream if partly opened
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      setCameraActive(false);
    }
  };

  // Simulation engine
  const startSimulator = (onLogEvent) => {
    logCallbackRef.current = onLogEvent;
    setCameraActive(false);
    setUseSimulator(true);
    setStatus('alert');
    triggerLog("Simulator cockpit mode initialized", "warning");

    closedFramesRef.current = 0;
    yawnFramesRef.current = 0;
    distractedFramesRef.current = 0;

    let time = 0;
    const interval = setInterval(() => {
      if (!useSimulator) {
        // Handle simulator shut-down
      }
      time += 0.1;
      
      let mockEar = 0.27 + Math.sin(time * 0.8) * 0.02;
      let mockMar = 0.12 + Math.cos(time * 0.4) * 0.02;
      let mockYaw = Math.sin(time * 0.2) * 0.05;
      let mockPitch = Math.cos(time * 0.1) * 0.03;

      // Inject periodic states: Normal -> Yawn -> Sleep -> Distracted
      const cycle = Math.floor(time) % 20;
      if (cycle >= 6 && cycle <= 9) {
        mockEar = 0.12; // Closed eyes (Drowsy)
      } else if (cycle >= 13 && cycle <= 16) {
        mockYaw = 0.35; // Head turn (Distracted)
      } else if (cycle === 3) {
        mockMar = 0.65; // Yawning (Yawn)
      }

      const activeMetrics = { ear: mockEar, mar: mockMar, yaw: mockYaw, pitch: mockPitch };
      setMetrics(activeMetrics);
      evaluateState(activeMetrics);
    }, 100);

    // Save interval ID to cancel on stop
    animationFrameId.current = interval;
  };

  // Core detection loop
  const runLoop = () => {
    let lastVideoTime = -1;

    const processFrame = () => {
      if (!videoRef.current || !canvasRef.current || !cameraActive) {
        animationFrameId.current = requestAnimationFrame(processFrame);
        return;
      }

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      if (canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Paint the video frame directly onto the canvas (Fixes blank/black video tag overlay bug)
      if (video.videoWidth > 0) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }

      const nowInMs = Date.now();
      if (video.currentTime !== lastVideoTime) {
        lastVideoTime = video.currentTime;

        try {
          const results = faceLandmarkerRef.current.detectForVideo(video, nowInMs);

          if (results && results.faceLandmarks && results.faceLandmarks.length > 0) {
            consecutiveNoFaceFramesRef.current = 0;
            const landmarks = results.faceLandmarks[0];

            // EAR calculations
            // Left eye: 362 (inner), 385 (top), 387 (top), 263 (outer), 373 (bottom), 380 (bottom)
            const leftEAR = (dist(landmarks[385], landmarks[380]) + dist(landmarks[387], landmarks[373])) / (2.0 * dist(landmarks[362], landmarks[263]));
            
            // Right eye: 33 (inner), 160 (top), 158 (top), 133 (outer), 153 (bottom), 144 (bottom)
            const rightEAR = (dist(landmarks[160], landmarks[144]) + dist(landmarks[158], landmarks[153])) / (2.0 * dist(landmarks[33], landmarks[133]));
            const avgEAR = (leftEAR + rightEAR) / 2;

            // MAR calculations
            const avgMAR = dist(landmarks[13], landmarks[14]) / dist(landmarks[61], landmarks[291]);

            // Head pose yaw & pitch
            const dNoseLeft = dist(landmarks[4], landmarks[263]);
            const dNoseRight = dist(landmarks[4], landmarks[33]);
            const headYaw = (dNoseRight - dNoseLeft) / (dNoseRight + dNoseLeft);

            const dNoseForehead = dist(landmarks[4], landmarks[10]);
            const dNoseChin = dist(landmarks[4], landmarks[152]);
            const headPitch = (dNoseForehead - dNoseForehead * 0.1) / dNoseChin - 1.0;

            const activeMetrics = { ear: avgEAR, mar: avgMAR, yaw: headYaw, pitch: headPitch };
            setMetrics(activeMetrics);
            evaluateState(activeMetrics);

            // Draw meshes overlay
            const currentDrawColor = 
              status === 'drowsy' ? '#FF4D5E' : 
              status === 'distracted' || status === 'yawning' ? '#FF9F1C' : 
              '#00E5FF';

            ctx.fillStyle = currentDrawColor;
            ctx.strokeStyle = currentDrawColor;
            ctx.lineWidth = 1.5;

            // Draw eye vectors
            const drawIndices = (indices) => {
              ctx.beginPath();
              indices.forEach((index, i) => {
                const pt = landmarks[index];
                if (i === 0) ctx.moveTo(pt.x * canvas.width, pt.y * canvas.height);
                else ctx.lineTo(pt.x * canvas.width, pt.y * canvas.height);
              });
              ctx.closePath();
              ctx.stroke();
            };

            const leftEyeIndex = [362, 385, 386, 387, 263, 373, 374, 380];
            const rightEyeIndex = [33, 160, 159, 158, 133, 153, 145, 144];
            const lipsIndex = [78, 191, 80, 81, 82, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 95];

            drawIndices(leftEyeIndex);
            drawIndices(rightEyeIndex);
            drawIndices(lipsIndex);

            // Draw facial boundary lock
            let minX = 1, maxX = 0, minY = 1, maxY = 0;
            landmarks.forEach(pt => {
              if (pt.x < minX) minX = pt.x;
              if (pt.x > maxX) maxX = pt.x;
              if (pt.y < minY) minY = pt.y;
              if (pt.y > maxY) maxY = pt.y;
            });
            ctx.strokeRect(
              minX * canvas.width - 15,
              minY * canvas.height - 15,
              (maxX - minX) * canvas.width + 30,
              (maxY - minY) * canvas.height + 30
            );
          } else {
            // No face detected frames buffer
            consecutiveNoFaceFramesRef.current++;
            if (consecutiveNoFaceFramesRef.current > 60) {
              setStatus('idle');
            }
          }
        } catch (e) {
          console.warn("Detection cycle exception:", e);
        }
      }

      animationFrameId.current = requestAnimationFrame(processFrame);
    };

    processFrame();
  };

  // State evaluation state machine
  const evaluateState = (currentMetrics) => {
    const { ear, mar, yaw } = currentMetrics;
    let nextStatus = 'alert';

    // 1. Evaluate Eyes (Drowsiness)
    // Threshold: EAR < 0.21
    if (ear < 0.21) {
      closedFramesRef.current += 1;
      // If eyes closed for more than ~1.3 seconds (approx 35 frames)
      if (closedFramesRef.current >= 35) {
        nextStatus = 'drowsy';
        if (closedFramesRef.current === 36) {
          triggerLog("DANGER: Driver microsleep detected!", "danger");
        }
      }
    } else {
      if (closedFramesRef.current > 1) {
        setBlinks(b => b + 1);
        triggerLog(`Blink registered (${(closedFramesRef.current * 33).toFixed(0)}ms)`, "info");
      }
      closedFramesRef.current = 0;
    }

    // 2. Evaluate Yawning
    // Threshold: MAR > 0.60
    if (mar > 0.60) {
      yawnFramesRef.current += 1;
      if (yawnFramesRef.current > 40) {
        nextStatus = 'yawning';
        if (yawnFramesRef.current === 41) {
          setYawns(y => y + 1);
          triggerLog("WARNING: Excessive yawning warning", "warning");
        }
      }
    } else {
      yawnFramesRef.current = 0;
    }

    // 3. Evaluate Gaze Distraction
    // Threshold: Yaw angle > 0.22
    if (Math.abs(yaw) > 0.22) {
      distractedFramesRef.current += 1;
      if (distractedFramesRef.current > 45) {
        nextStatus = 'distracted';
        if (distractedFramesRef.current === 46) {
          setDistractions(d => d + 1);
          triggerLog("WARNING: Driver distracted / looking away", "warning");
        }
      }
    } else {
      distractedFramesRef.current = 0;
    }

    // Set safety status state
    setStatus(nextStatus);
  };

  // Stop Session
  const stopDetection = () => {
    if (useSimulator) {
      clearInterval(animationFrameId.current);
    } else {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraActive(false);
    setUseSimulator(false);
    setStatus('idle');
    triggerLog("Telemetry scan session closed", "info");
  };

  // Auto clean-up on unmount
  useEffect(() => {
    return () => {
      if (useSimulator) clearInterval(animationFrameId.current);
      else if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [useSimulator]);

  return {
    cameraActive,
    useSimulator,
    status,
    metrics,
    blinks,
    yawns,
    distractions,
    isModelLoaded,
    modelLoading,
    loadingMessage,
    startDetection,
    stopDetection,
    calibrateBaseline
  };
}
