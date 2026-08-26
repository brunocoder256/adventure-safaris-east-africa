"use client";

import { useRef } from "react";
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

  useFrame(({ clock }) => {
    if (ref.current) {
      const scale = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.2;
      ref.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.03, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

export function EastAfricaMarkers() {
  const destinations = [
    { name: "Uganda", lat: 1.3733, lng: 32.2903 },
    { name: "Kenya", lat: -0.0236, lng: 37.9062 },
    { name: "Tanzania", lat: -6.369, lng: 34.8888 },
    { name: "Rwanda", lat: -1.9403, lng: 29.8739 },
  ];

  return (
    <group>
      {destinations.map((dest) => (
        <Marker
          key={dest.name}
          position={latLngToVector3(dest.lat, dest.lng, 2.02)}
          label={dest.name}
        />
      ))}
    </group>
  );
}
