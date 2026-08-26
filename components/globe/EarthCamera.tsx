"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface EarthCameraProps {
  target?: [number, number, number];
}

export function EarthCamera({ target = [0, 0, 0] }: EarthCameraProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      const dir = new THREE.Vector3(...target).normalize();
      groupRef.current.lookAt(dir.multiplyScalar(5));
    }
  });

  return <group ref={groupRef} />;
}
