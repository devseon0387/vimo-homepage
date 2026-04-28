"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, ScrollControls } from "@react-three/drei";
import { Suspense } from "react";
import { Coin } from "./Coin";
import { ParticleField } from "./ParticleField";
import { CameraRig } from "./CameraRig";
import { PostFX } from "./PostFX";
import { SceneTone } from "./SceneTone";
import { Halo } from "./Halo";

export function LabScene() {
  return (
    <Canvas
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
      }}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.5], fov: 32, near: 0.1, far: 50 }}
      style={{ width: "100vw", height: "100vh" }}
    >
      <Suspense fallback={null}>
        {/* 환경맵은 정적 (반사용) */}
        <Environment preset="city" environmentIntensity={0.85} background={false} />

        <ScrollControls pages={4} damping={0.18}>
          {/* 조명·배경은 SceneTone이 스크롤 따라 매핑 */}
          <SceneTone />
          <CameraRig />
          <Halo />
          <Coin />
          <ParticleField />
        </ScrollControls>

        <PostFX />
      </Suspense>
    </Canvas>
  );
}
