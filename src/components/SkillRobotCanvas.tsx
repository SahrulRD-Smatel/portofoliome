"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, ContactShadows, Stars } from "@react-three/drei";
import SkillRobotModel from "./SkillRobotModel";
import { Suspense } from "react";

export default function SkillRobotCanvas() {
  return (
    <div className="w-full h-full min-h-screen cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        
        {/* Reduced star count for better performance */}
        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={0.3} />

        <Suspense fallback={null}>
          <Environment preset="city" />
          
          <SkillRobotModel />
          
          <ContactShadows 
            position={[0, -2.5, 0]} 
            opacity={0.5} 
            scale={20} 
            blur={2} 
            far={4} 
            color="#000000"
          />

          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate 
            autoRotateSpeed={0.5} 
            maxPolarAngle={Math.PI / 2 + 0.2} 
            minPolarAngle={Math.PI / 3}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
