'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Float, MeshTransmissionMaterial } from '@react-three/drei';
import { Mesh, Group } from 'three';
import * as THREE from 'three';

export default function MacMini3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 35 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <directionalLight position={[-5, 3, -5]} intensity={0.5} />
      <pointLight position={[0, 5, 0]} intensity={0.5} />

      <Float
        speed={1.5}
        rotationIntensity={0.05}
        floatIntensity={0.3}
      >
        <MacMiniGroup />
      </Float>

      <ContactShadows
        position={[0, -2.5, 0]}
        opacity={0.4}
        scale={10}
        blur={2}
        far={4}
      />
      <Environment preset="city" />
    </Canvas>
  );
}

function MacMiniGroup() {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  // Mac Mini body — rounded square like the actual design
  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main body — top silver surface */}
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[2.8, 0.7, 2.8]} />
        <MeshTransmissionMaterial
          backside={true}
          samples={4}
          thickness={0.5}
          chromaticAberration={0.02}
          anisotropicBlur={0.1}
          clearcoat={0.3}
          clearcoatRoughness={0.2}
          roughness={0.1}
          metalness={0.9}
          color="#c0c0c0"
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Top plate — the reflective Apple logo surface */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[2.5, 0.1, 2.5]} />
        <meshStandardMaterial
          color="#e8e8e8"
          metalness={0.95}
          roughness={0.05}
          envMapIntensity={2}
        />
      </mesh>

      {/* Black glossy top (like the actual Mac mini) */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[2.3, 0.05, 2.3]} />
        <meshStandardMaterial
          color="#111111"
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={1}
        />
      </mesh>

      {/* Bottom base */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[2.8, 0.05, 2.8]} />
        <meshStandardMaterial color="#999999" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Ports on back side */}
      <Ports />

      {/* LED indicator */}
      <mesh position={[0, 0.85, 1.3]}>
        <planeGeometry args={[0.08, 0.08]} />
        <meshBasicMaterial color="#00ff00" />
      </mesh>

      {/* Front edge detail */}
      <mesh position={[0, 0.35, 1.45]}>
        <boxGeometry args={[2.6, 0.2, 0.05]} />
        <meshStandardMaterial color="#d0d0d0" metalness={0.5} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Ports() {
  const ports = useMemo(() => {
    const positions = [];
    for (let i = -3; i <= 3; i++) {
      positions.push(i * 0.25);
    }
    return positions;
  }, []);

  return (
    <group position={[0, 0.3, -1.45]}>
      {ports.slice(0, 5).map((x, i) => (
        <mesh key={i} position={[x, 0, 0]}>
          <boxGeometry args={[0.06, 0.12, 0.08]} />
          <meshStandardMaterial color="#333333" metalness={0.3} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}
