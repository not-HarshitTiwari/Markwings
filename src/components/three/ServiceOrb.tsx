"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

interface ServiceOrbProps {
  color: string;
  wireframe?: boolean;
}

export default function ServiceOrb({ color, wireframe = false }: ServiceOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
  });

  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color={color} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ffffff" />

      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
        <mesh ref={meshRef} scale={1.5}>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            roughness={0.1}
            metalness={0.9}
            distort={0.4}
            speed={2}
            wireframe={wireframe}
          />
        </mesh>
      </Float>
    </>
  );
}
