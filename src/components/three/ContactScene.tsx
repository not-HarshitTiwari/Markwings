"use client";

import { Environment } from "@react-three/drei";
import ParticleField from "./ParticleField";

export default function ContactScene() {
  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#7e22ce" />

      <ParticleField count={3000} color="#c084fc" mouseReactive={true} />
    </>
  );
}
