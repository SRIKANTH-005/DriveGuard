import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

export default function ToyTrain({ color = "#FF6B6B", secondaryColor = "#FFD93D" }) {
  const wheelsRef = useRef([]);

  useFrame((state, delta) => {
    wheelsRef.current.forEach((wheel) => {
      if (wheel) {
        wheel.rotation.x += delta * 2;
      }
    });
  });

  return (
    <group position={[0, -0.4, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* Locomotive Boiler Cylindrical Body */}
      <group position={[0.2, 0.15, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.36, 0.36, 1.1, 24]} />
          <meshStandardMaterial color={color} roughness={0.5} />
        </mesh>
      </group>

      {/* Cabin/Cab on back */}
      <group position={[-0.55, 0.45, 0]}>
        <RoundedBox args={[0.6, 0.7, 0.72]} radius={0.06} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.4} />
        </RoundedBox>
        
        {/* Cab Roof */}
        <group position={[0, 0.38, 0]}>
          <RoundedBox args={[0.68, 0.08, 0.8]} radius={0.02} smoothness={2} castShadow>
            <meshStandardMaterial color="#6C5CE7" roughness={0.3} />
          </RoundedBox>
        </group>
      </group>

      {/* Smoke Stack / Chimney (Front) */}
      <group position={[0.5, 0.65, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.13, 0.09, 0.4, 16]} />
          <meshStandardMaterial color="#2D2A26" roughness={0.6} />
        </mesh>
        {/* Rim top */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.06, 16]} />
          <meshStandardMaterial color="#FF6B6B" roughness={0.4} />
        </mesh>
      </group>

      {/* Train Cowcatcher (Grill at front) */}
      <group position={[0.78, -0.06, 0]} rotation={[0, 0, -0.4]}>
        <RoundedBox args={[0.15, 0.26, 0.65]} radius={0.02} smoothness={2} castShadow>
          <meshStandardMaterial color="#2D2A26" roughness={0.8} />
        </RoundedBox>
      </group>

      {/* Wheels */}
      {[
        { pos: [-0.55, -0.22, 0.38], key: "wl1" },
        { pos: [0.05, -0.22, 0.38], key: "wl2" },
        { pos: [0.55, -0.22, 0.38], key: "wl3" },
        { pos: [-0.55, -0.22, -0.38], key: "wr1" },
        { pos: [0.05, -0.22, -0.38], key: "wr2" },
        { pos: [0.55, -0.22, -0.38], key: "wr3" }
      ].map((w, index) => (
        <group key={w.key} position={w.pos}>
          <group ref={(el) => (wheelsRef.current[index] = el)} rotation={[Math.PI / 2, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.26, 0.26, 0.14, 16]} />
              <meshStandardMaterial color="#2D2A26" roughness={0.9} />
            </mesh>
            {/* Hubcaps */}
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.02, 12]} />
              <meshStandardMaterial color="#4ECDC4" roughness={0.3} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
