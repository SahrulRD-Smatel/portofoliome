"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

export default function SkillRobotModel() {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // We use a shared material object to ensure it toggles smoothly across all parts
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#ffffff",
    emissive: "#00ffff", // Cyan glow
    emissiveIntensity: 0.2,
    transparent: true,
    opacity: 0.8,
  }), []);

  const eyeMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#ffffff",
    emissive: "#ffffff",
    emissiveIntensity: 2, // Always bright
  }), []);

  useFrame((state) => {
    // Floating and rotating parts
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.15 - 0.5;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.4;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      ringRef.current.rotation.y = state.clock.elapsedTime * 0.8;
    }

    // Toggle wireframe logic every 1.5 seconds
    const isWireframe = Math.floor(state.clock.elapsedTime / 1.5) % 2 === 0;

    // Apply the toggle to the shared material
    material.wireframe = isWireframe;
    material.emissiveIntensity = isWireframe ? 1.2 : 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
      <group ref={groupRef} scale={[1.2, 1.2, 1.2]}>
        
        {/* Head */}
        <mesh ref={headRef} position={[0, 1.5, 0]} material={material}>
          <boxGeometry args={[1.2, 1, 1.2]} />
          
          {/* Eyes (Nested inside head so they rotate with it) */}
          <mesh position={[-0.35, 0.1, 0.61]} material={eyeMaterial}>
            <boxGeometry args={[0.25, 0.15, 0.1]} />
          </mesh>
          <mesh position={[0.35, 0.1, 0.61]} material={eyeMaterial}>
            <boxGeometry args={[0.25, 0.15, 0.1]} />
          </mesh>
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.8, 0]} material={material}>
          <cylinderGeometry args={[0.3, 0.3, 0.5]} />
        </mesh>

        {/* Main Body */}
        <mesh position={[0, -0.4, 0]} material={material}>
          <boxGeometry args={[1.6, 1.8, 1.2]} />
        </mesh>

        {/* Floating Tech Ring */}
        <mesh ref={ringRef} position={[0, -0.4, 0]} material={material}>
          <torusGeometry args={[1.8, 0.05, 16, 100]} />
        </mesh>

        {/* Hover Base */}
        <mesh position={[0, -1.6, 0]} material={material}>
          <cylinderGeometry args={[0.8, 0.5, 0.6]} />
        </mesh>

      </group>
    </Float>
  );
}
