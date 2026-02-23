"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, ReactNode } from "react";

interface SceneContainerProps {
  children: ReactNode;
  className?: string;
}

export default function SceneContainer({ children, className = "" }: SceneContainerProps) {
  return (
    <div className={`absolute inset-0 z-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 2]} // Optimize pixel ratio
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
}
