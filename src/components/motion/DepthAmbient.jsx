import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { prefersReducedMotion } from '../../hooks/prefersReducedMotion';

function GoldRing() {
  const ref = useRef(null);

  useFrame((state) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.12;
    ref.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <mesh ref={ref} position={[2.2, -0.5, -2]}>
      <torusGeometry args={[2.4, 0.018, 12, 64]} />
      <meshBasicMaterial color="#b89b5c" transparent opacity={0.22} />
    </mesh>
  );
}

/**
 * Lightweight Three.js depth — hero only, pointer-events none, lazy-loaded.
 */
export default function DepthAmbient() {
  if (prefersReducedMotion()) return null;

  return (
    <div
      className="hero-depth-ambient absolute inset-0 z-[4] pointer-events-none"
      aria-hidden
    >
      <Canvas
        dpr={[1, 1.25]}
        camera={{ position: [0, 0, 7], fov: 42 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      >
        <GoldRing />
      </Canvas>
    </div>
  );
}
