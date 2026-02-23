"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ─── Shaders ──────────────────────────────────────────────────────────────────

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // Clip-space trick: renders a fullscreen quad regardless of camera
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2  uResolution;
  uniform vec2  uMouse;      // (0..1, 0..1) cursor position
  uniform float uSpeed;      // mouse speed, decays to 0 at rest
  uniform vec2  uVelocity;   // normalised direction of mouse movement

  varying vec2 vUv;

  // ── Noise helpers ────────────────────────────────────────────────────────────
  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash2(i + vec2(0,0)), f - vec2(0,0)),
          dot(hash2(i + vec2(1,0)), f - vec2(1,0)), u.x),
      mix(dot(hash2(i + vec2(0,1)), f - vec2(0,1)),
          dot(hash2(i + vec2(1,1)), f - vec2(1,1)), u.x), u.y);
  }

  // ── Main ─────────────────────────────────────────────────────────────────────
  void main() {
    vec2 uv = vUv;

    // Aspect-correct delta from cursor
    vec2 toMouse = uv - uMouse;
    toMouse.x   *= uResolution.x / uResolution.y;
    float dist   = length(toMouse);

    // Influence radius – larger when moving fast
    float radius  = 0.22 + uSpeed * 0.18;
    float falloff = 1.0 - smoothstep(0.0, radius, dist);

    // Time-evolving swirl + directional skew along velocity
    float t       = uTime * 1.6;
    float angle   = atan(toMouse.y, toMouse.x);
    float swirl   = sin(angle * 4.0 - t + dist * 18.0) * 0.5 + 0.5;
    float streak  = dot(normalize(toMouse + 0.001), uVelocity) * 0.5 + 0.5;

    // Noise turbulence near cursor
    float n = noise(uv * 6.0 + t * 0.4 + uVelocity * 2.0) * 0.5 + 0.5;

    // Combine layers
    float intensity = falloff * falloff * (swirl * 0.5 + n * 0.3 + streak * 0.2);
    intensity       = pow(clamp(intensity, 0.0, 1.0), 1.4);
    intensity      *= uSpeed;            // zero when mouse is at rest

    // Colour palette: deep violet → electric purple → white core
    vec3 cOuter  = vec3(0.18, 0.04, 0.42);   // deep violet
    vec3 cMid    = vec3(0.55, 0.18, 1.00);   // electric purple
    vec3 cCore   = vec3(0.85, 0.70, 1.00);   // soft lavender-white

    vec3 colour  = mix(cOuter, cMid,  smoothstep(0.0, 0.5, intensity));
    colour       = mix(colour, cCore, smoothstep(0.6, 1.0, intensity));

    // Sharp glow ring right at cursor
    float ring   = smoothstep(0.02, 0.0, abs(dist - 0.012)) * uSpeed;
    colour      += vec3(0.9, 0.75, 1.0) * ring;

    float alpha  = clamp(intensity * 0.85 + ring * 0.4, 0.0, 1.0);

    gl_FragColor = vec4(colour, alpha);
  }
`;

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Fullscreen interactive fluid shader.
 * - Transparent when the mouse is still.
 * - Fluid ripple + swirling glow follows the cursor.
 * - Intensity scales with mouse speed.
 *
 * Must be mounted inside an existing <Canvas> (e.g. SceneContainer).
 * Uses renderOrder=-1 + depthTest=false to stay behind all 3D objects.
 */
export default function FluidBackground() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();

  // ── Per-frame mouse tracking (separate from useThree().mouse timing) ─────────
  const trackRef = useRef({
    current: new THREE.Vector2(0.5, 0.5),  // (0..1)
    previous: new THREE.Vector2(0.5, 0.5),
    velocity: new THREE.Vector2(0, 0),
    speed: 0,
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uSpeed: { value: 0 },
      uVelocity: { value: new THREE.Vector2(0, 0) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // ── DOM mouse listener ────────────────────────────────────────────────────────
  // We listen on window so the shader tracks the cursor everywhere over the hero.
  const listenerAttached = useRef(false);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Attach listener once
    if (!listenerAttached.current) {
      listenerAttached.current = true;
      const canvas = state.gl.domElement;

      window.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = 1.0 - (e.clientY - rect.top) / rect.height;
        trackRef.current.current.set(
          Math.max(0, Math.min(1, x)),
          Math.max(0, Math.min(1, y))
        );
      });
    }

    const tr = trackRef.current;
    const mat = meshRef.current.material as THREE.ShaderMaterial;

    // Raw velocity this frame
    const rawVx = tr.current.x - tr.previous.x;
    const rawVy = tr.current.y - tr.previous.y;
    const rawSpeed = Math.sqrt(rawVx * rawVx + rawVy * rawVy) / Math.max(delta, 0.001);

    // Smooth speed – fast rise, slow decay
    tr.speed = rawSpeed > tr.speed
      ? THREE.MathUtils.lerp(tr.speed, rawSpeed, 0.5)      // fast attack
      : THREE.MathUtils.lerp(tr.speed, 0, delta * 1.8); // slow release

    // Smooth position
    mat.uniforms.uMouse.value.lerp(tr.current, 0.10);

    // Smooth velocity direction
    if (rawSpeed > 0.00001) {
      tr.velocity.set(rawVx / rawSpeed, rawVy / rawSpeed);
    }
    mat.uniforms.uVelocity.value.lerp(tr.velocity, 0.12);

    // Clamp speed to 0..1 to drive shader intensity
    mat.uniforms.uSpeed.value = Math.min(tr.speed * 6.0, 1.0);
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uResolution.value.set(size.width, size.height);

    // Save previous position
    tr.previous.copy(tr.current);
  });

  return (
    <mesh ref={meshRef} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
