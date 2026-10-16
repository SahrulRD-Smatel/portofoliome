"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Animated digital wave terrain — the cinematic centerpiece.         */
/*  One draw call, vertex-displaced in the shader.                     */
/* ------------------------------------------------------------------ */
function WaveTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color("#050510") },
      uGlowA: { value: new THREE.Color("#22d3ee") },
      uGlowB: { value: new THREE.Color("#8b5cf6") },
    }),
    []
  );

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        vertexShader: /* glsl */ `
          uniform float uTime;
          varying float vElevation;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float t = uTime * 0.55;
            float e = sin(pos.x * 0.32 + t) * 0.5
                    + sin(pos.y * 0.48 + t * 1.35) * 0.32
                    + sin((pos.x + pos.y) * 0.22 + t * 0.7) * 0.38
                    + sin(pos.x * 0.9 - t * 1.1) * 0.12;
            pos.z += e;
            vElevation = e;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uDeep;
          uniform vec3 uGlowA;
          uniform vec3 uGlowB;
          varying float vElevation;
          varying vec2 vUv;
          void main() {
            vec3 col = uDeep;
            // cyan glow on crests, violet in troughs
            float crest = smoothstep(0.15, 0.95, vElevation);
            float trough = smoothstep(-0.15, -0.95, vElevation);
            col = mix(col, uGlowA, crest * 0.38);
            col = mix(col, uGlowB, trough * 0.30);
            // thin luminous contour bands
            float band = abs(fract(vElevation * 2.2 + 0.5) - 0.5);
            float line = smoothstep(0.46, 0.5, band);
            col += mix(uGlowA, uGlowB, 0.5) * line * 0.35 * smoothstep(-0.6, 0.9, vElevation);
            // fade out toward plane edges so it melts into the background
            float fx = smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x);
            float fy = smoothstep(0.0, 0.30, vUv.y) * smoothstep(1.0, 0.70, vUv.y);
            float alpha = fx * fy;
            gl_FragColor = vec4(col, alpha * 0.95);
          }
        `,
      }),
    [uniforms]
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh
      ref={meshRef}
      material={material}
      rotation={[-Math.PI / 2.35, 0, 0]}
      position={[0, -1.6, -1]}
    >
      <planeGeometry args={[34, 22, 110, 80]} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating glowing geometric shapes                                  */
/* ------------------------------------------------------------------ */
function FloatingShapes() {
  return (
    <group>
      {/* Main icosahedron — right side */}
      <Float speed={1.6} rotationIntensity={0.7} floatIntensity={1.4}>
        <mesh position={[4.2, 1.4, -2.5]}>
          <icosahedronGeometry args={[1.0, 1]} />
          <meshStandardMaterial
            color="#0b0b1c"
            emissive="#22d3ee"
            emissiveIntensity={0.4}
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>
        <mesh position={[4.2, 1.4, -2.5]} scale={1.002}>
          <icosahedronGeometry args={[1.0, 1]} />
          <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>

      {/* Torus — left, violet */}
      <Float speed={1.2} rotationIntensity={0.9} floatIntensity={1.1}>
        <mesh position={[-4.4, 2.1, -3.5]} rotation={[0.6, 0.3, 0]}>
          <torusGeometry args={[0.85, 0.22, 20, 48]} />
          <meshStandardMaterial
            color="#0d0b1e"
            emissive="#8b5cf6"
            emissiveIntensity={0.55}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Small octahedron — foreground accent */}
      <Float speed={2.0} rotationIntensity={1.2} floatIntensity={1.8}>
        <mesh position={[-2.4, 0.4, 1.5]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#0b0b1c"
            emissive="#22d3ee"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      </Float>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Subtle mouse parallax on the camera                                */
/* ------------------------------------------------------------------ */
function CameraRig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x += (pointer.x * 1.4 - camera.position.x) * 0.035;
    camera.position.y += (2.3 + pointer.y * 0.7 - camera.position.y) * 0.035;
    camera.lookAt(0, 0.4, 0);
  });
  return null;
}

/* ------------------------------------------------------------------ */
export default function CinematicCanvas() {
  return (
    <Canvas
      dpr={[0.75, 1.25]}
      camera={{ position: [0, 2.3, 9.5], fov: 55 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#020208"]} />
      <fog attach="fog" args={["#020208", 10, 24]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[6, 5, 4]} color="#22d3ee" intensity={60} distance={20} />
      <pointLight position={[-6, 4, -1]} color="#8b5cf6" intensity={80} distance={22} />
      <WaveTerrain />
      <FloatingShapes />
      <Sparkles
        count={130}
        scale={[16, 7, 10]}
        position={[0, 2, -2]}
        size={2.4}
        speed={0.28}
        color="#8fd8ff"
        opacity={0.55}
      />
      <CameraRig />
    </Canvas>
  );
}
