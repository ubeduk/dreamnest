
"use client";

import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Float,
  OrbitControls,
  Sparkles
} from "@react-three/drei";

function LuxuryRoom() {
  return (
    <>
      {/* Sofa */}
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[5, 1, 2]} />
        <meshStandardMaterial color="#4A2C1D" />
      </mesh>

      {/* Table */}
      <mesh position={[0, -2, 2]}>
        <boxGeometry args={[2, 0.3, 2]} />
        <meshStandardMaterial color="#8B5E3C" />
      </mesh>

      {/* Wall */}
      <mesh position={[0, 2, -5]}>
        <boxGeometry args={[20, 8, 0.2]} />
        <meshStandardMaterial color="#2A120A" />
      </mesh>

      {/* Gold Sphere */}
      <Float speed={3}>
        <mesh position={[3, 2, 0]}>
          <sphereGeometry args={[0.3]} />
          <meshStandardMaterial
            color="#F4C77A"
            emissive="#F4C77A"
            emissiveIntensity={3}
          />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 2, 10], fov: 45 }}>
      <fog attach="fog" args={["#0f0a07", 10, 30]} />

      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 10, 5]}
        intensity={4}
        castShadow
      />

      <pointLight
        position={[0, 5, 0]}
        intensity={20}
        color="#F4C77A"
      />

      <Sparkles
        count={500}
        scale={20}
        size={3}
        speed={0.3}
        color="#F4C77A"
      />

      <Environment preset="city" />

      <LuxuryRoom />

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.3}
        enableZoom={false}
        enablePan={false}
      />
    </Canvas>
  );
}