'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Text3D, Center } from '@react-three/drei';
import { Group } from 'three';
import * as THREE from 'three';

interface Chip3DProps {
  type: 'M5' | 'M5 Pro';
}

export default function Chip3D({ type }: Chip3DProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 30 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <directionalLight position={[-5, 3, -5]} intensity={0.8} />
      <pointLight position={[0, 5, 0]} intensity={0.5} />

      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
        <ChipModel type={type} />
      </Float>

      <Environment preset="city" />
    </Canvas>
  );
}

function ChipModel({ type }: Chip3DProps) {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0005) * 0.1;
    }
  });

  const isPro = type === 'M5 Pro';
  const chipColor = isPro ? '#c0a000' : '#888888';

  return (
    <group ref={groupRef}>
      {/* Substrate (green PCB) */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[2.8, 0.1, 2.8]} />
        <meshStandardMaterial color="#0a3a2a" roughness={0.6} metalness={0.1} />
      </mesh>

      {/* Die / silicon */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[2.2, 0.2, 2.2]} />
        <meshStandardMaterial
          color={chipColor}
          metalness={0.7}
          roughness={0.3}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Top surface detail */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[2.0, 0.05, 2.0]} />
        <meshStandardMaterial
          color={isPro ? '#e8c800' : '#aaaaaa'}
          metalness={0.9}
          roughness={0.1}
          envMapIntensity={2}
        />
      </mesh>

      {/* Text label on chip */}
      <Center position={[0, 0.3, 0]}>
        <mesh>
          <planeGeometry args={[1.2, 0.3]} />
          <meshStandardMaterial
            color={isPro ? '#1a1a1a' : '#222222'}
            roughness={0.2}
            metalness={0.1}
          />
        </mesh>
      </Center>

      {/* Corner pins */}
      {[-1.3, 1.3].map((x) =>
        [-1.3, 1.3].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -0.1, z]}>
            <boxGeometry args={[0.08, 0.05, 0.08]} />
            <meshStandardMaterial color="#cccccc" metalness={0.5} roughness={0.3} />
          </mesh>
        ))
      )}

      {/* Edge pins */}
      {Array.from({ length: 6 }).map((_, i) => (
        <group key={`pins-${i}`}>
          <mesh position={[-1.45, -0.1, -1.2 + i * 0.4]}>
            <boxGeometry args={[0.06, 0.05, 0.2]} />
            <meshStandardMaterial color="#cccccc" metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[1.45, -0.1, -1.2 + i * 0.4]}>
            <boxGeometry args={[0.06, 0.05, 0.2]} />
            <meshStandardMaterial color="#cccccc" metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Glow effect */}
      <mesh position={[0, 0.3, 0]}>
        <planeGeometry args={[2.5, 2.5]} />
        <meshBasicMaterial
          color={isPro ? '#ffd700' : '#4488ff'}
          transparent
          opacity={0.05}
        />
      </mesh>
    </group>
  );
}
