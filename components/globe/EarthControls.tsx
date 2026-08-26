"use client";

import { OrbitControls } from "@react-three/drei";

interface EarthControlsProps {
  enableZoom?: boolean;
  enablePan?: boolean;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  minPolarAngle?: number;
  maxPolarAngle?: number;
}

export function EarthControls({
  enableZoom = false,
  enablePan = false,
  autoRotate = true,
  autoRotateSpeed = 0.3,
  minPolarAngle = Math.PI * 0.25,
  maxPolarAngle = Math.PI * 0.75,
}: EarthControlsProps) {
  return (
    <OrbitControls
      enableZoom={enableZoom}
      enablePan={enablePan}
      autoRotate={autoRotate}
      autoRotateSpeed={autoRotateSpeed}
      minPolarAngle={minPolarAngle}
      maxPolarAngle={maxPolarAngle}
      enableDamping
      dampingFactor={0.05}
      rotateSpeed={0.5}
      minDistance={3.5}
      maxDistance={8}
    />
  );
}
