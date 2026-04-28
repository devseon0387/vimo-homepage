"use client";

import { useRef, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";
import { Logo3D } from "./Logo3D";

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function Coin() {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const offset = scroll.offset; // 0..1

    // 회전: 0.2..0.7 사이에 한 바퀴 (2π)
    const rotProg = easeInOutCubic(clamp01((offset - 0.2) / 0.5));
    const idleSpin = Math.sin(t * 0.22) * 0.18; // 아이들 좌우 흔들림 (회전 안 하는 구간)
    groupRef.current.rotation.y = rotProg * Math.PI * 2 + (1 - rotProg) * idleSpin;

    // 우측 이동 + 하단 섹션으로 내려옴 + 스케일 업
    const moveProg = easeInOutCubic(clamp01((offset - 0.5) / 0.35));
    groupRef.current.position.x = moveProg * 1.25;
    // y: -0.4 (초기 cosmos) → -0.7 (settled studio)  ← 분할선 아래로
    groupRef.current.position.y =
      THREE.MathUtils.lerp(-0.4, -0.7, moveProg) + Math.sin(t * 0.45) * 0.04;

    const scale = THREE.MathUtils.lerp(1.0, 1.3, moveProg);
    groupRef.current.scale.setScalar(scale);

    // 미세 X축 기울임 (회전 끝나면 정지)
    groupRef.current.rotation.x = (1 - rotProg) * Math.cos(t * 0.18) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, -0.4, 0]}>
      <Suspense fallback={null}>
        <Logo3D />
      </Suspense>
    </group>
  );
}
