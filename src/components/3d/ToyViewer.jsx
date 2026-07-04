import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Center } from '@react-three/drei';
import ToyCar from './ToyCar';
import BuildingBlocks from './BuildingBlocks';
import SpaceRocket from './SpaceRocket';
import ToyRobot from './ToyRobot';
import ToyBlaster from './ToyBlaster';
import ToyBike from './ToyBike';
import ToyTrain from './ToyTrain';

// Inner scene manager to handle rotation and mouse parallax
function Scene({ model3d, color, secondaryColor, autoRotate, interactive }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Gentle auto-rotation
    if (autoRotate) {
      groupRef.current.rotation.y += 0.004;
    }

    // Interactive mouse movement (parallax tilt)
    if (interactive) {
      const targetY = (state.pointer.x * Math.PI) / 6;
      const targetX = -(state.pointer.y * Math.PI) / 8;

      // Smooth interpolation (lerping)
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.06;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06;
    }
  });

  const renderModel = () => {
    switch (model3d) {
      case 'toy-car':
        return <ToyCar color={color} secondaryColor={secondaryColor} />;
      case 'building-blocks':
        return <BuildingBlocks color={color} secondaryColor={secondaryColor} />;
      case 'space-rocket':
        return <SpaceRocket color={color} secondaryColor={secondaryColor} />;
      case 'toy-robot':
        return <ToyRobot color={color} secondaryColor={secondaryColor} />;
      case 'toy-blaster':
        return <ToyBlaster color={color} secondaryColor={secondaryColor} />;
      case 'toy-bike':
        return <ToyBike color={color} secondaryColor={secondaryColor} />;
      case 'toy-train':
        return <ToyTrain color={color} secondaryColor={secondaryColor} />;
      default:
        return <ToyCar color={color} secondaryColor={secondaryColor} />;
    }
  };

  return (
    <group ref={groupRef}>
      <Center>
        {renderModel()}
      </Center>
    </group>
  );
}

// Full 3D canvas container with advanced lighting and shadow settings
export default function ToyViewer({
  model3d = 'toy-car',
  color,
  secondaryColor,
  autoRotate = true,
  interactive = true,
  height = '360px'
}) {
  return (
    <div style={{ height, width: '100%', position: 'relative' }} className="select-none">
      <Canvas
        shadows
        camera={{ position: [0, 0.8, 3.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      >
        {/* Soft atmospheric base light */}
        <ambientLight intensity={0.7} />
        
        {/* Studio main light (casting soft shadows) */}
        <directionalLight
          position={[5, 8, 4]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0005}
        />
        
        {/* Dynamic colorful rim/back light for Pixar/premium aesthetic */}
        <directionalLight
          position={[-6, 2, -4]}
          intensity={0.7}
          color="#6C5CE7"
        />

        {/* Warm fill light from below to illuminate shadow details */}
        <pointLight position={[0, -2, 2]} intensity={0.4} color="#FFD93D" />

        <Suspense fallback={
          <div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-text-dark/40">
            Carving Toy...
          </div>
        }>
          <Scene
            model3d={model3d}
            color={color}
            secondaryColor={secondaryColor}
            autoRotate={autoRotate}
            interactive={interactive}
          />
          {/* Ground shadow plane */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.75, 0]} receiveShadow>
            <planeGeometry args={[12, 12]} />
            <shadowMaterial opacity={0.16} />
          </mesh>
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={2.5}
          maxDistance={5.5}
          minPolarAngle={0.4}
          maxPolarAngle={Math.PI / 2 - 0.05}
        />
      </Canvas>
    </div>
  );
}
