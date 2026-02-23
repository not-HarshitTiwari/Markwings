"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  count?: number;
  color?: string;
  mouseReactive?: boolean;
}

export default function ParticleField({
  count = 2000,
  color = "#ffffff",
  mouseReactive = true
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random positions
  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const scale = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;     // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20; // z

      scale[i] = Math.random();
    }

    return [pos, scale];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    // Slow drift rotation
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.05;
    pointsRef.current.rotation.x = time * 0.02;

    if (mouseReactive) {
      // Gentle parallax based on mouse
      const targetX = (state.pointer.x * Math.PI) / 8;
      const targetY = (state.pointer.y * Math.PI) / 8;

      pointsRef.current.rotation.x += 0.05 * (targetY - pointsRef.current.rotation.x);
      pointsRef.current.rotation.y += 0.05 * (targetX - pointsRef.current.rotation.y);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-scale"
          args={[scales, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={color}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
