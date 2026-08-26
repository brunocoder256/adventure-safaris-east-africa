"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MarkerProps {
  position: [number, number, number];
  label: string;
  color?: string;
}

function latLngToVector3(
  lat: number,
  lng: number,
  radius: number
): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return [x, y, z];
}

function Marker({ position, color = "#c9a84c" }: MarkerProps) {
  const ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      const scale = 1 + Math.sin(t * 2.5) * 0.25;
      ref.current.scale.setScalar(scale);
    }
    if (ringRef.current) {
      const ringScale = 1 + ((t * 0.8) % 2);
      ringRef.current.scale.setScalar(ringScale);
      const ringOpacity = Math.max(0, 1 - ((t * 0.8) % 2) / 2);
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity = ringOpacity * 0.6;
    }
  });

  const ringMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
      }),
    [color]
  );

  return (
    <group position={position}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={ringRef} material={ringMaterial} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.02, 0.04, 32]} />
      </mesh>
    </group>
  );
}

export function EastAfricaMarkers() {
  const destinations = [
    { name: "Uganda", lat: 1.3733, lng: 32.2903 },
    { name: "Kenya", lat: -0.0236, lng: 37.9062 },
    { name: "Tanzania", lat: -6.369, lng: 34.8888 },
    { name: "Rwanda", lat: -1.9403, lng: 29.8739 },
    { name: "South Sudan", lat: 4.8594, lng: 31.5713 },
    { name: "Western Congo", lat: 1.5, lng: 29.2 },
    { name: "Ethiopia", lat: 9.145, lng: 40.4897 },
  ];

  return (
    <group>
      {destinations.map((dest) => (
        <Marker
          key={dest.name}
          position={latLngToVector3(dest.lat, dest.lng, 2.03)}
          label={dest.name}
        />
      ))}
    </group>
  );
}
