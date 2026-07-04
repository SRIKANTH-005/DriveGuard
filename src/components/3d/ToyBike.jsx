import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

export default function ToyBike({ color = "#6C5CE7", secondaryColor = "#FF6B6B" }) {
  const frontWheelRef = useRef();
  const backWheelRef = useRef();

  // Roll wheels slightly during auto-rotation
  useFrame((state, delta) => {
    if (frontWheelRef.current && backWheelRef.current) {
      frontWheelRef.current.rotation.x += delta * 2;
      backWheelRef.current.rotation.x += delta * 2;
    }
  });

  return (
    <group position={[0, -0.4, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* Back Wheel Assembly */}
      <group position={[-0.8, -0.15, 0]}>
        <group ref={backWheelRef} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.22, 16]} />
            <meshStandardMaterial color="#2D2A26" roughness={0.9} />
          </mesh>
          {/* Wheel Hubcap */}
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.02, 12]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Front Wheel Assembly */}
      <group position={[0.8, -0.15, 0]}>
        <group ref={frontWheelRef} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.22, 16]} />
            <meshStandardMaterial color="#2D2A26" roughness={0.9} />
          </mesh>
          {/* Wheel Hubcap */}
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.02, 12]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Main Motorcycle Body Frame */}
      <group position={[0, 0.2, 0]} rotation={[0, 0, 0.25]}>
        <RoundedBox args={[1.1, 0.28, 0.35]} radius={0.06} smoothness={3} castShadow>
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
        </RoundedBox>
      </group>

      {/* Seat */}
      <group position={[-0.2, 0.45, 0]}>
        <RoundedBox args={[0.5, 0.1, 0.28]} radius={0.04} smoothness={2} castShadow>
          <meshStandardMaterial color="#2D2A26" roughness={0.8} />
        </RoundedBox>
      </group>

      {/* Engine Block details */}
      <group position={[0.0, 0.0, 0]}>
        <RoundedBox args={[0.45, 0.35, 0.3]} radius={0.02} smoothness={2} castShadow>
          <meshStandardMaterial color="#FFFFFF" roughness={0.4} metalness={0.9} />
        </RoundedBox>
      </group>

      {/* Front Forks (Handle bars connecting columns) */}
      <group position={[0.55, 0.35, 0]} rotation={[0, 0, -0.4]}>
        {/* Left Fork Fork */}
        <mesh position={[0, 0, 0.12]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 1.1, 12]} />
          <meshStandardMaterial color={secondaryColor} roughness={0.4} />
        </mesh>
        {/* Right Fork Fork */}
        <mesh position={[0, 0, -0.12]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 1.1, 12]} />
          <meshStandardMaterial color={secondaryColor} roughness={0.4} />
        </mesh>

        {/* Handlebars Horizontal Bar */}
        <group position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.04, 0.04, 0.8, 12]} />
            <meshStandardMaterial color="#2D2A26" roughness={0.7} />
          </mesh>
          {/* Grips */}
          <mesh position={[0, 0.38, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.12, 8]} />
            <meshStandardMaterial color={secondaryColor} />
          </mesh>
          <mesh position={[0, -0.38, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.12, 8]} />
            <meshStandardMaterial color={secondaryColor} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
