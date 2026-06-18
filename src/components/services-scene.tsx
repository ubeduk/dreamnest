"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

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
          color="#F4C77A"
          metalness={1}
          roughness={0.1}
        />
      </mesh>
    </Float>
  );
}

export default function ServicesScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>

      <ambientLight intensity={1} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <LuxuryCube />

      <OrbitControls
        autoRotate
        autoRotateSpeed={1}
        enableZoom={false}
      />

    </Canvas>
  );
}