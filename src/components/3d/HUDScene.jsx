import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Face Mesh Data
const faceData = (() => {
  const points = [];
  const connections = [];
  
  // Jaw (U-shape)
  const jawOffset = points.length;
  for (let i = 0; i <= 16; i++) {
    const angle = (Math.PI * i) / 16 + Math.PI;
    const x = Math.cos(angle) * 1.4;
    const y = Math.sin(angle) * 1.4 + 0.3;
    const z = -Math.abs(Math.cos(angle)) * 0.4;
    points.push([x, y, z]);
  }
  for (let i = 0; i < 16; i++) {
    connections.push([jawOffset + i, jawOffset + i + 1]);
  }
  
  // Left Eyebrow
  const leftEyebrowOffset = points.length;
  for (let i = 0; i < 5; i++) {
    const x = -0.8 + i * 0.15;
    const y = 0.75 + Math.sin((i / 4) * Math.PI) * 0.1;
    const z = 0.2;
    points.push([x, y, z]);
  }
  for (let i = 0; i < 4; i++) {
    connections.push([leftEyebrowOffset + i, leftEyebrowOffset + i + 1]);
  }
  
  // Right Eyebrow
  const rightEyebrowOffset = points.length;
  for (let i = 0; i < 5; i++) {
    const x = 0.2 + i * 0.15;
    const y = 0.75 + Math.sin((i / 4) * Math.PI) * 0.1;
    const z = 0.2;
    points.push([x, y, z]);
  }
  for (let i = 0; i < 4; i++) {
    connections.push([rightEyebrowOffset + i, rightEyebrowOffset + i + 1]);
  }

  // Nose Bridge & Tip
  const noseOffset = points.length;
  points.push(
    [0.0, 0.6, 0.3], // bridge top
    [0.0, 0.3, 0.45],
    [0.0, 0.05, 0.5], // bridge bottom
    [-0.22, -0.15, 0.4], // left nostril
    [0.0, -0.18, 0.55],   // nose tip
    [0.22, -0.15, 0.4]   // right nostril
  );
  connections.push(
    [noseOffset, noseOffset + 1],
    [noseOffset + 1, noseOffset + 2],
    [noseOffset + 2, noseOffset + 4],
    [noseOffset + 4, noseOffset + 3],
    [noseOffset + 4, noseOffset + 5],
    [noseOffset + 3, noseOffset + 2],
    [noseOffset + 5, noseOffset + 2]
  );
  
  // Left Eye
  const leftEyeOffset = points.length;
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI * 2 * i) / 6;
    const x = -0.5 + Math.cos(angle) * 0.18;
    const y = 0.45 + Math.sin(angle) * 0.11;
    const z = 0.25;
    points.push([x, y, z]);
  }
  for (let i = 0; i < 6; i++) {
    connections.push([leftEyeOffset + i, leftEyeOffset + ((i + 1) % 6)]);
  }
  
  // Right Eye
  const rightEyeOffset = points.length;
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI * 2 * i) / 6;
    const x = 0.5 + Math.cos(angle) * 0.18;
    const y = 0.45 + Math.sin(angle) * 0.11;
    const z = 0.25;
    points.push([x, y, z]);
  }
  for (let i = 0; i < 6; i++) {
    connections.push([rightEyeOffset + i, rightEyeOffset + ((i + 1) % 6)]);
  }
  
  // Mouth
  const mouthOffset = points.length;
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * 2 * i) / 8;
    const x = Math.cos(angle) * 0.42;
    const y = -0.5 + Math.sin(angle) * 0.18;
    const z = 0.35;
    points.push([x, y, z]);
  }
  for (let i = 0; i < 8; i++) {
    connections.push([mouthOffset + i, mouthOffset + ((i + 1) % 8)]);
  }

  return { points, connections, leftEyeOffset, rightEyeOffset, mouthOffset };
})();

// Floating Particle Road
function ParticleRoad({ speed = 1.0 }) {
  const pointsRef = useRef();
  
  const count = 150;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Grid of lanes left and right, moving towards screen
      pos[i * 3] = (Math.random() - 0.5) * 20; // width
      pos[i * 3 + 1] = -2.5 + (Math.random() - 0.5) * 0.5; // low road level
      pos[i * 3 + 2] = -15 + Math.random() * 20; // depth
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 2] += delta * 3.5 * speed; // move closer
      
      // Reset if it goes behind the camera
      if (pos[i * 3 + 2] > 5) {
        pos[i * 3 + 2] = -15 - Math.random() * 5;
        pos[i * 3] = (Math.random() - 0.5) * 20;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        color="#00E5FF"
        size={0.06}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.35}
      />
    </points>
  );
}

// 3D HUD Face Mesh Component
function FaceHUD({ activeStep = 0, stateMode = 'normal' }) {
  const groupRef = useRef();
  const boxRef = useRef();
  const scanPlaneRef = useRef();

  // Highlight color based on state
  const themeColor = useMemo(() => {
    if (stateMode === 'danger') return new THREE.Color('#FF4D5E'); // Coral
    if (stateMode === 'warning' || stateMode === 'distracted') return new THREE.Color('#FF9F1C'); // Amber
    if (stateMode === 'drowsy') return new THREE.Color('#FF9F1C');
    return new THREE.Color('#00E5FF'); // Cyan
  }, [stateMode]);

  // Handle vertex modifications or animations inside useFrame
  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.getElapsedTime();

    // 1. Slow default rotation
    groupRef.current.rotation.y = Math.sin(time * 0.3) * 0.15;
    groupRef.current.rotation.x = Math.cos(time * 0.2) * 0.05;

    // 2. Adjust target rotation based on pipeline step or state mode
    if (activeStep === 5 || stateMode === 'distracted') {
      // Simulating look away (yaw rotation)
      groupRef.current.rotation.y = 0.7; // turn head to the side
      groupRef.current.rotation.x = 0.1;
    } else if (stateMode === 'danger' || stateMode === 'drowsy') {
      // Simulating nodding head downwards
      groupRef.current.rotation.x = 0.35 + Math.sin(time * 1.5) * 0.05;
      groupRef.current.rotation.y = 0.0;
    }

    // 3. Scan line animation (Step 3 or 4)
    if (scanPlaneRef.current) {
      scanPlaneRef.current.position.y = Math.sin(time * 1.8) * 1.4;
    }

    // 4. Box scaling animation (Step 0)
    if (boxRef.current) {
      const scale = 1.0 + Math.sin(time * 3) * 0.02;
      boxRef.current.scale.set(scale, scale, scale);
    }
  });

  // Construct lines connecting the vertices
  const lineSegments = useMemo(() => {
    const lines = [];
    const pointsArray = faceData.points.map(p => new THREE.Vector3(...p));
    
    faceData.connections.forEach(([p1Idx, p2Idx]) => {
      lines.push([pointsArray[p1Idx], pointsArray[p2Idx]]);
    });

    return lines;
  }, []);

  return (
    <group ref={groupRef}>
      {/* 3D Wireframe Face Points */}
      {faceData.points.map((p, idx) => {
        // Determine point colors (e.g. highlight eye/mouth in specific pipeline steps)
        let ptColor = themeColor;
        let size = 0.025;

        const isLeftEye = idx >= faceData.leftEyeOffset && idx < faceData.leftEyeOffset + 6;
        const isRightEye = idx >= faceData.rightEyeOffset && idx < faceData.rightEyeOffset + 6;
        const isMouth = idx >= faceData.mouthOffset && idx < faceData.mouthOffset + 8;

        if (activeStep === 2) {
          // EAR/MAR step: highlight eye & mouth
          if (isLeftEye || isRightEye) {
            ptColor = new THREE.Color('#3DDC97'); // Success (green) for eyes
            size = 0.04;
          } else if (isMouth) {
            ptColor = new THREE.Color('#FF9F1C'); // Warning (orange) for mouth
            size = 0.04;
          }
        } else if (activeStep === 1) {
          // Landmark detection: make all points glow green
          ptColor = new THREE.Color('#3DDC97');
        }

        // Simulate closed eyes when drowsy/danger
        let finalY = p[1];
        if ((stateMode === 'danger' || stateMode === 'drowsy') && (isLeftEye || isRightEye)) {
          // flatten eye points vertically towards center
          const eyeCenterY = 0.45;
          finalY = eyeCenterY + (p[1] - eyeCenterY) * 0.2;
        }

        // Simulate yawning when in danger
        let finalX = p[0];
        if (stateMode === 'danger' && isMouth) {
          // open mouth wide
          const mouthCenterY = -0.5;
          finalY = mouthCenterY + (p[1] - mouthCenterY) * 1.8;
          finalX = p[0] * 0.9;
        }

        return (
          <mesh key={idx} position={[finalX, finalY, p[2]]}>
            <sphereGeometry args={[size, 8, 8]} />
            <meshBasicMaterial color={ptColor} toneMapped={false} />
          </mesh>
        );
      })}

      {/* 3D Wireframe Lines connecting the face constellation */}
      {activeStep >= 1 && lineSegments.map((segment, idx) => {
        // Simple lines using Box geometries to mimic glowing wireframe segments
        const p1 = segment[0];
        const p2 = segment[1];
        const distance = p1.distanceTo(p2);
        
        // Calculate orientation
        const position = p1.clone().lerp(p2, 0.5);
        const up = new THREE.Vector3(0, 1, 0);
        const direction = p2.clone().sub(p1).normalize();
        const quaternion = new THREE.Quaternion().setFromUnitVectors(up, direction);

        return (
          <mesh key={idx} position={position} quaternion={quaternion}>
            <cylinderGeometry args={[0.004, 0.004, distance, 4]} />
            <meshBasicMaterial 
              color={themeColor} 
              transparent 
              opacity={activeStep === 1 ? 0.3 : 0.65} 
              toneMapped={false} 
            />
          </mesh>
        );
      })}

      {/* Face Bounding Box Lock-on (Step 0 & active) */}
      {(activeStep === 0 || activeStep === 4) && (
        <group ref={boxRef}>
          {/* Wireframe box around face */}
          <lineSegments>
            <edgesGeometry attach="geometry" args={[new THREE.BoxGeometry(2.3, 2.6, 1.2)]} />
            <lineBasicMaterial color={themeColor} linewidth={2} />
          </lineSegments>
          {/* HUD Crosshairs in corners of the bounding box */}
          <mesh position={[-1.15, 1.3, 0.6]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color={themeColor} />
          </mesh>
          <mesh position={[1.15, 1.3, 0.6]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color={themeColor} />
          </mesh>
          <mesh position={[-1.15, -1.3, 0.6]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color={themeColor} />
          </mesh>
          <mesh position={[1.15, -1.3, 0.6]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color={themeColor} />
          </mesh>
        </group>
      )}

      {/* Scanning Laser Plane (Step 3 or active) */}
      {(activeStep === 3 || stateMode === 'danger') && (
        <mesh ref={scanPlaneRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.2]}>
          <planeGeometry args={[3, 2]} />
          <meshBasicMaterial 
            color={themeColor} 
            transparent 
            opacity={0.15} 
            side={THREE.DoubleSide} 
          />
        </mesh>
      )}

      {/* Decorative concentric HUD elements behind the face */}
      <group position={[0, 0, -1]}>
        <mesh rotation={[0, 0, 0]}>
          <ringGeometry args={[1.8, 1.83, 64]} />
          <meshBasicMaterial color={themeColor} transparent opacity={0.15} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[0, 0, 0]}>
          <ringGeometry args={[2.2, 2.21, 64]} />
          <meshBasicMaterial color={themeColor} transparent opacity={0.08} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

// Main Canvas wrapper
export default function HUDScene({ activeStep = 1, stateMode = 'normal', speed = 1.0 }) {
  return (
    <div className="w-full h-full min-h-[300px] relative">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#05070D] pointer-events-none z-10" />
      
      <Canvas
        camera={{ position: [0, 0.2, 4.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        
        {/* Parallax road grid lines in background */}
        <ParticleRoad speed={stateMode === 'danger' ? 0.3 : stateMode === 'warning' ? 0.6 : speed} />

        {/* 3D Dashboard HUD Face */}
        <FaceHUD activeStep={activeStep} stateMode={stateMode} />
      </Canvas>
    </div>
  );
}
