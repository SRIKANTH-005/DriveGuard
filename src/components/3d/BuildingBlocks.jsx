import React from 'react';
import { RoundedBox } from '@react-three/drei';

export default function BuildingBlocks({ color = "#4ECDC4", secondaryColor = "#FF6B6B" }) {
  return (
    <group position={[0, -0.6, 0]}>
      {/* Base Red rectangular block */}
      <group position={[0, 0.2, 0]}>
        <RoundedBox args={[1.8, 0.4, 0.8]} radius={0.06} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.7} metalness={0.05} />
        </RoundedBox>
      </group>

      {/* Middle-left Turquoise cube */}
      <group position={[-0.45, 0.65, 0]} rotation={[0, 0.1, 0]}>
        <RoundedBox args={[0.5, 0.5, 0.5]} radius={0.05} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.7} metalness={0.05} />
        </RoundedBox>
      </group>

      {/* Middle-right Violet cylinder */}
      <group position={[0.45, 0.65, 0.05]} rotation={[0, -0.15, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.5, 24]} />
          <meshStandardMaterial color="#6C5CE7" roughness={0.6} metalness={0.05} />
        </mesh>
      </group>

      {/* Top Yellow pyramid / cone block */}
      <group position={[0, 1.15, 0]} rotation={[0.05, 0.2, -0.05]}>
        <mesh castShadow>
          <coneGeometry args={[0.4, 0.5, 4]} />
          <meshStandardMaterial color="#FFD93D" roughness={0.7} metalness={0.05} />
        </mesh>
      </group>

      {/* Mini accent green sphere next to it */}
      <group position={[0.7, 0.2, 0.5]}>
        <mesh castShadow>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#4ECDC4" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
