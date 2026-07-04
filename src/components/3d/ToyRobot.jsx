import React from 'react';
import { RoundedBox } from '@react-three/drei';

export default function ToyRobot({ color = "#FFD93D", secondaryColor = "#6C5CE7" }) {
  return (
    <group position={[0, -0.6, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* Robot Torso / Body */}
      <group position={[0, 0.7, 0]}>
        <RoundedBox args={[0.9, 0.8, 0.6]} radius={0.06} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
        </RoundedBox>
        
        {/* Screen/Details on Torso */}
        <group position={[0, 0.1, 0.31]}>
          <mesh castShadow>
            <planeGeometry args={[0.6, 0.4]} />
            <meshStandardMaterial color="#2D2A26" roughness={0.8} />
          </mesh>
          {/* Dial Buttons on the Screen */}
          <mesh position={[-0.15, -0.05, 0.01]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#FF6B6B" roughness={0.3} />
          </mesh>
          <mesh position={[0.15, -0.05, 0.01]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#4ECDC4" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.1, 0.01]}>
            <boxGeometry args={[0.3, 0.06, 0.02]} />
            <meshStandardMaterial color="#FFD93D" emissive="#FFD93D" emissiveIntensity={0.5} />
          </mesh>
        </group>
      </group>

      {/* Head */}
      <group position={[0, 1.45, 0]}>
        <RoundedBox args={[0.65, 0.55, 0.5]} radius={0.08} smoothness={3} castShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.4} />
        </RoundedBox>

        {/* Eyes */}
        <group position={[-0.18, 0.05, 0.26]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.08, 0.08, 0.05, 16]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.1} metalness={0.9} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#2D2A26" />
          </mesh>
        </group>
        <group position={[0.18, 0.05, 0.26]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.08, 0.08, 0.05, 16]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.1} metalness={0.9} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#2D2A26" />
          </mesh>
        </group>

        {/* Mouth (smile outline) */}
        <mesh position={[0, -0.15, 0.26]}>
          <boxGeometry args={[0.24, 0.04, 0.02]} />
          <meshStandardMaterial color="#2D2A26" />
        </mesh>

        {/* Antenna */}
        <group position={[0, 0.4, 0]}>
          {/* Antenna Pole */}
          <mesh castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.25, 8]} />
            <meshStandardMaterial color="#FFFFFF" metalness={0.8} />
          </mesh>
          {/* Antenna Bulb */}
          <mesh position={[0, 0.15, 0]} castShadow>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial color="#FF6B6B" emissive="#FF6B6B" emissiveIntensity={0.6} />
          </mesh>
        </group>
      </group>

      {/* Neck Joint */}
      <group position={[0, 1.15, 0]}>
        <mesh>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
          <meshStandardMaterial color="#2D2A26" roughness={0.9} />
        </mesh>
      </group>

      {/* Left Arm */}
      <group position={[-0.58, 0.85, 0]} rotation={[0, 0, 0.25]}>
        <RoundedBox args={[0.16, 0.6, 0.16]} radius={0.04} smoothness={2} castShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.5} />
        </RoundedBox>
      </group>

      {/* Right Arm */}
      <group position={[0.58, 0.85, 0]} rotation={[0, 0, -0.25]}>
        <RoundedBox args={[0.16, 0.6, 0.16]} radius={0.04} smoothness={2} castShadow>
          <meshStandardMaterial color={secondaryColor} roughness={0.5} />
        </RoundedBox>
      </group>

      {/* Legs (Left & Right) */}
      <group position={[-0.22, 0.15, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.4, 12]} />
          <meshStandardMaterial color="#2D2A26" roughness={0.8} />
        </mesh>
      </group>
      <group position={[0.22, 0.15, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.4, 12]} />
          <meshStandardMaterial color="#2D2A26" roughness={0.8} />
        </mesh>
      </group>

      {/* Feet */}
      <group position={[-0.22, -0.05, 0.05]}>
        <RoundedBox args={[0.24, 0.1, 0.35]} radius={0.03} smoothness={2} castShadow>
          <meshStandardMaterial color={color} roughness={0.6} />
        </RoundedBox>
      </group>
      <group position={[0.22, -0.05, 0.05]}>
        <RoundedBox args={[0.24, 0.1, 0.35]} radius={0.03} smoothness={2} castShadow>
          <meshStandardMaterial color={color} roughness={0.6} />
        </RoundedBox>
      </group>
    </group>
  );
}
