"use client";

import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Environment,
} from "@react-three/drei";

function LuxuryCube() {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={1}
    >
      <mesh>
        <boxGeometry args={[2, 2, 2]} />

        <meshStandardMaterial
          color="#C89B63"
          metalness={0.9}
          roughness={0.15}
        />

      </mesh>
    </Float>
  );
}

export default function ServicesScene() {
  return (
    <div className="w-full h-full bg-[#F8F6F2] rounded-[30px] overflow-hidden">

      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 50,
        }}
      >
        {/* Light Theme Lighting */}
        <ambientLight intensity={2} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={3}
          color="#ffffff"
        />

        <pointLight
          position={[-5, 5, 5]}
          intensity={2}
          color="#FFF8EF"
        />

        {/* HDR Environment */}
        <Environment preset="city" />

        {/* Object */}
        <LuxuryCube />

        {/* Controls */}
        <OrbitControls
          autoRotate
          autoRotateSpeed={1}
          enableZoom={false}
          enablePan={false}
        />

      </Canvas>

    </div>
  );
}