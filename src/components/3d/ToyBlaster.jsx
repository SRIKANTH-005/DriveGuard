import React from 'react';
import { RoundedBox } from '@react-three/drei';

export default function ToyBlaster({ color = "#4ECDC4", secondaryColor = "#FF6B6B" }) {
  return (
    <group position={[0, -0.2, 0]} scale={[1.2, 1.2, 1.2]}>
      {/* Main Barrel */}
      <group position={[0, 0.2, 0]}>
        <RoundedBox args={[1.3, 0.35, 0.35]} radius={0.06} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
        </RoundedBox>
      </group>

      {/* Safety Tip (Orange muzzle - standard for toy guns) */}
      <group position={[0.7, 0.2, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.15, 16]} rotation={[0, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#FF6B6B" roughness={0.4} />
        </mesh>
      </group>

      {/* Upper Scope / Laser Sight */}
      <group position={[-0.1, 0.45, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} rotation={[0, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#2D2A26" roughness={0.6} metalness={0.8} />
        </mesh>
        
        {/* Scope Lens (Glowing Yellow) */}
        <mesh position={[0.41, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 0.02, 12]} />
          <meshStandardMaterial color="#FFD93D" emissive="#FFD93D" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Handle Grip */}
      <group position={[-0.45, -0.25, 0]} rotation={[0, 0, -0.45]}>
        <RoundedBox args={[0.22, 0.7, 0.26]} radius={0.05} smoothness={2} castShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.5} />
        </RoundedBox>
      </group>

      {/* Trigger Guard */}
      <group position={[-0.2, 0.0, 0]}>
        <mesh castShadow>
          <torusGeometry args={[0.16, 0.04, 8, 16]} />
          <meshStandardMaterial color="#2D2A26" roughness={0.7} />
        </mesh>
        
        {/* Actual Trigger */}
        <mesh position={[-0.05, 0.05, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.04, 0.12, 0.06]} />
          <meshStandardMaterial color="#FF6B6B" roughness={0.3} />
        </mesh>
      </group>

      {/* Accent Battery Core (Energy Cells on side) */}
      <group position={[0.1, 0.2, 0.19]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.3, 12]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#FFD93D" emissive="#FFD93D" emissiveIntensity={0.5} />
        </mesh>
      </group>
      <group position={[0.1, 0.2, -0.19]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.3, 12]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#FFD93D" emissive="#FFD93D" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
}
