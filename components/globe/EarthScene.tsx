"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo } from "react";
import * as THREE from "three";
import { Earth } from "./Earth";
import { EarthAtmosphere } from "./EarthAtmosphere";
import { EarthControls } from "./EarthControls";
import { EastAfricaMarkers } from "./EastAfricaMarkers";
import type { QualityLevel } from "@/hooks/useDeviceQuality";

interface EarthSceneProps {
  quality: QualityLevel;
}

function Stars() {
  const geo = useMemo(() => {
    const positions = new Float32Array(600 * 3);
    const seededRandom = (i: number) => {
      const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    for (let i = 0; i < 600; i++) {
      positions[i * 3] = (seededRandom(i) - 0.5) * 100;
      positions[i * 3 + 1] = (seededRandom(i + 600) - 0.5) * 100;
      positions[i * 3 + 2] = (seededRandom(i + 1200) - 0.5) * 100;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    return geometry;
  }, []);

  return (
    <points geometry={geo}>
      <pointsMaterial
        size={0.15}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function EarthScene({ quality }: EarthSceneProps) {
  const showStars = quality === "high" || quality === "medium";

  return (
    <div
      className="absolute inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        gl={{
          antialias: quality !== "low",
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 100 }}
        dpr={
          quality === "high" ? [1, 2] :
          quality === "medium" ? [1, 1.5] :
          [1, 1]
        }
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.1} />
          <directionalLight position={[5, 3, 5]} intensity={1.2} color="#fff5e6" />
          <pointLight position={[-5, -3, -5]} intensity={0.3} color="#4a6fa5" />

          <Earth />
          <EarthAtmosphere />
          <EastAfricaMarkers />

          {showStars && <Stars />}

          <EarthControls
            autoRotate={quality !== "low"}
            autoRotateSpeed={quality === "high" ? 0.3 : 0.15}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
