"use client";

import { useRef, useMemo, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);

  const earthMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLightDirection: {
          value: new THREE.Vector3(5, 3, 5).normalize(),
        },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec2 vUv;

        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uLightDirection;
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.5;
          for (int i = 0; i < 5; i++) {
            value += amplitude * noise(p);
            p *= 2.0;
            amplitude *= 0.5;
          }
          return value;
        }

        void main() {
          vec2 uv = vUv;
          float continent = fbm(uv * 6.0 + vec2(1.5, 0.8));
          continent = smoothstep(0.35, 0.55, continent);

          vec3 deepOcean = vec3(0.02, 0.06, 0.12);
          vec3 lowland = vec3(0.12, 0.22, 0.1);
          vec3 highland = vec3(0.18, 0.28, 0.12);
          vec3 mountain = vec3(0.35, 0.3, 0.2);

          float elevation = fbm(uv * 12.0 + vec2(3.0, 1.5));
          vec3 landColor = mix(lowland, highland, smoothstep(0.3, 0.6, elevation));
          landColor = mix(landColor, mountain, smoothstep(0.65, 0.85, elevation));

          float lat = abs(uv.y - 0.5) * 2.0;
          float ice = smoothstep(0.8, 0.95, lat);
          vec3 iceColor = vec3(0.85, 0.88, 0.9);

          vec3 baseColor = mix(deepOcean, landColor, continent);
          baseColor = mix(baseColor, iceColor, ice * 0.7);

          float diffuse = max(dot(vNormal, uLightDirection), 0.0);
          float ambient = 0.15;
          float lightIntensity = ambient + diffuse * 0.85;

          vec3 lit = baseColor * lightIntensity;

          vec3 viewDir = normalize(-vPosition);
          vec3 halfDir = normalize(uLightDirection + viewDir);
          float spec = pow(max(dot(vNormal, halfDir), 0.0), 64.0);
          float oceanMask = 1.0 - continent;
          lit += vec3(0.15, 0.2, 0.25) * spec * oceanMask * 0.5;

          float terminator = smoothstep(-0.1, 0.1, dot(vNormal, uLightDirection));
          lit *= mix(0.3, 1.0, terminator);

          gl_FragColor = vec4(lit, 1.0);
        }
      `,
    });
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.uTime.value += delta;
      }
    }
  });

  const setMeshRef = useCallback(
    (node: THREE.Mesh | null) => {
      meshRef.current = node;
      if (node) {
        node.material = earthMaterial;
      }
    },
    [earthMaterial]
  );

  return (
    <mesh ref={setMeshRef}>
      <sphereGeometry args={[2, 64, 64]} />
    </mesh>
  );
}
