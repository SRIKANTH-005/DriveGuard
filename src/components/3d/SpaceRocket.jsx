import React from 'react';
import { RoundedBox } from '@react-three/drei';

export default function SpaceRocket({ color = "#6C5CE7", secondaryColor = "#FF6B6B" }) {
  return (
    <group position={[0, -0.6, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* Engine Booster Nozzle */}
      <group position={[0, 0.15, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.35, 0.3, 16]} />
          <meshStandardMaterial color="#2D2A26" roughness={0.5} metalness={0.8} />
        </mesh>
      </group>

      {/* Main Rocket Fuselage */}
      <group position={[0, 0.9, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.42, 0.42, 1.2, 24]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.1} />
        </mesh>
      </group>

      {/* Nose Cone */}
      <group position={[0, 1.8, 0]}>
        <mesh castShadow>
          <coneGeometry args={[0.42, 0.6, 24]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
      </group>

      {/* Cockpit Window */}
      <group position={[0, 1.1, 0.32]} rotation={[0.4, 0, 0]}>
        {/* Ring Outer Frame */}
        <mesh castShadow>
          <torusGeometry args={[0.18, 0.04, 8, 24]} />
          <meshStandardMaterial color="#FFD93D" metalness={0.5} roughness={0.3} />
        </mesh>
        {/* Inner Glass */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="#4ECDC4" roughness={0.1} metalness={0.9} transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Rocket Fin 1 (Back Left) */}
      <group position={[-0.45, 0.4, 0.25]} rotation={[0, Math.PI / 6, 0.2]}>
        <RoundedBox args={[0.1, 0.6, 0.4]} radius={0.03} smoothness={2} castShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.5} />
        </RoundedBox>
      </group>

      {/* Rocket Fin 2 (Back Right) */}
      <group position={[0.45, 0.4, 0.25]} rotation={[0, -Math.PI / 6, -0.2]}>
        <RoundedBox args={[0.1, 0.6, 0.4]} radius={0.03} smoothness={2} castShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.5} />
        </RoundedBox>
      </group>

      {/* Rocket Fin 3 (Front Center) */}
      <group position={[0, 0.4, -0.45]} rotation={[0.2, 0, 0]}>
        <RoundedBox args={[0.4, 0.6, 0.1]} radius={0.03} smoothness={2} castShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.5} />
        </RoundedBox>
      </group>
    </group>
  );
}
