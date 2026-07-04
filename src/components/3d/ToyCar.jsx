import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

export default function ToyCar({ color = "#FF6B6B", secondaryColor = "#FFD93D" }) {
  const wheelsRef = useRef([]);

  // Spin wheels during auto-rotation (using frame loop)
  useFrame((state, delta) => {
    wheelsRef.current.forEach((wheel) => {
      if (wheel) {
        wheel.rotation.x += delta * 2;
      }
    });
  });

  return (
    <group position={[0, -0.4, 0]}>
      {/* Main Chassis */}
      <RoundedBox args={[2.2, 0.4, 1.1]} radius={0.08} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </RoundedBox>

      {/* Cabin Roof */}
      <group position={[-0.2, 0.4, 0]}>
        <RoundedBox args={[1.0, 0.4, 0.9]} radius={0.08} smoothness={4} castShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.3} metalness={0.1} />
        </RoundedBox>
        
        {/* Windshield */}
        <mesh position={[0.42, 0.05, 0]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.05, 0.35, 0.8]} />
          <meshStandardMaterial color="#4ECDC4" roughness={0.1} metalness={0.9} transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Wheels */}
      {[
        { pos: [-0.6, -0.2, 0.58], key: "fl" },
        { pos: [0.6, -0.2, 0.58], key: "fr" },
        { pos: [-0.6, -0.2, -0.58], key: "rl" },
        { pos: [0.6, -0.2, -0.58], key: "rr" }
      ].map((w, index) => (
        <group key={w.key} position={w.pos}>
          {/* Wheel Assembly */}
          <group ref={(el) => (wheelsRef.current[index] = el)} rotation={[Math.PI / 2, 0, 0]}>
            {/* Tire */}
            <mesh castShadow>
              <cylinderGeometry args={[0.35, 0.35, 0.22, 16]} />
              <meshStandardMaterial color="#2D2A26" roughness={0.8} />
            </mesh>
            {/* Hubcap */}
            <mesh position={[0, 0.12, 0]} castShadow>
              <cylinderGeometry args={[0.18, 0.18, 0.02, 12]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.7} />
            </mesh>
            {/* Center Axle Bolt */}
            <mesh position={[0, 0.13, 0]}>
              <sphereGeometry args={[0.06, 8, 8]} />
              <meshStandardMaterial color={color} roughness={0.4} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Front Headlights */}
      <group position={[1.1, 0.1, 0.35]}>
        <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.05, 12]} />
          <meshStandardMaterial color="#FFD93D" emissive="#FFD93D" emissiveIntensity={0.6} />
        </mesh>
      </group>
      <group position={[1.1, 0.1, -0.35]}>
        <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.05, 12]} />
          <meshStandardMaterial color="#FFD93D" emissive="#FFD93D" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* Grill details */}
      <group position={[1.11, -0.1, 0]}>
        <RoundedBox args={[0.02, 0.15, 0.6]} radius={0.02} smoothness={2}>
          <meshStandardMaterial color="#2D2A26" roughness={0.9} />
        </RoundedBox>
      </group>
    </group>
  );
}
