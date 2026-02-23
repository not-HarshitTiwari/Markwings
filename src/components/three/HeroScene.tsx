"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export default function HeroScene() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    // Gentle rotation
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;

    // Mouse interaction - slight tilt based on pointer
    const targetX = (state.pointer.x * Math.PI) / 10;
    const targetY = (state.pointer.y * Math.PI) / 10;

    meshRef.current.rotation.x += 0.05 * (targetY - meshRef.current.rotation.x);
    meshRef.current.rotation.y += 0.05 * (targetX - meshRef.current.rotation.y);
  });

  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#7e22ce" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#3b82f6" />

      {/* Central Abstract Object */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={meshRef} scale={1.2}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#ffffff"
            emissive="#7e22ce"
            emissiveIntensity={0.2}
            roughness={0.2}
            metalness={0.8}
            distort={0.4}
            speed={2}
            transparent
            opacity={0.9}
            wireframe={true}
          />
        </mesh>
      </Float>

      {/* Floating Particles */}
      <Sparkles count={150} scale={10} size={2} speed={0.4} opacity={0.5} color="#c084fc" />
    </>
  );
}
