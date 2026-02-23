"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, TorusKnot, Octahedron, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

export default function FloatingIcons() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Gentle floating rotation for the whole group
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#c084fc" />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#3b82f6" />

      {/* Top Right Icon */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[2, 2, 0]}>
          <Icosahedron args={[0.8, 0]} />
          <meshStandardMaterial color="#7e22ce" wireframe={true} />
        </mesh>
      </Float>

      {/* Center Left Icon */}
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh position={[-2, 0, 1]}>
          <TorusKnot args={[0.5, 0.15, 100, 16]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.1} metalness={0.8} />
        </mesh>
      </Float>

      {/* Bottom Right Icon */}
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={2}>
        <mesh position={[1.5, -2, -1]}>
          <Octahedron args={[0.7, 0]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.9} transparent opacity={0.6} />
        </mesh>
      </Float>
    </group>
  );
}
