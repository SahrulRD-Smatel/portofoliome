"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function RobotModel() {
  const groupRef = useRef<THREE.Group>(null);
  
  // You should download a robot.glb and place it in the public folder.
  // Until you do, this will try to load it. If it fails, we catch it.
  let scene;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const gltf = useGLTF("/robot.glb");
    scene = gltf.scene;

    // Apply a cool wireframe material to the model to mimic the screenshot
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: "#ffffff",
          wireframe: true,
          emissive: "#ffffff",
          emissiveIntensity: 0.5,
          transparent: true,
          opacity: 0.8
        });
      }
    });
  } catch {
    scene = null;
  }

  // Animation logic
  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating and bobbing
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
      // Gentle breathing scale
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
      groupRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
      <group ref={groupRef} position={[0, -1, 0]} scale={[1.5, 1.5, 1.5]}>
        {scene ? (
          <primitive object={scene} />
        ) : (
          // Fallback placeholder if robot.glb is not found
          <mesh>
            <torusKnotGeometry args={[1.5, 0.4, 128, 32]} />
            <meshStandardMaterial 
              color="#ffffff" 
              wireframe={true} 
              emissive="#ffffff" 
              emissiveIntensity={0.5} 
            />
          </mesh>
        )}
      </group>
    </Float>
  );
}

// Preload the model if it exists
try {
  useGLTF.preload("/robot.glb");
} catch {}
