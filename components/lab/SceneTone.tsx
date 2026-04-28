"use client";

import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// 비모 톤 시퀀스 — 3 스톱
const BG_START = new THREE.Color("#050507"); // 0% 검정 우주
const BG_MID = new THREE.Color("#180a04");   // 50% 따뜻한 오렌지 그림자 (스튜디오 조명 켜짐)
const BG_END = new THREE.Color("#0e0908");   // 100% 차콜 정착

const KEY_START = new THREE.Color("#7ec8e3"); // 0% 시안
const KEY_MID = new THREE.Color("#c0a890");   // 50% 따뜻한 옐로우-화이트
const KEY_END = new THREE.Color("#a8acb2");   // 100% 차콜 화이트

/**
 * 스크롤 진행도(0..1)에 따라 씬의 배경색·라이트 컬러·강도를 시퀀싱.
 * Phase A 0..0.5: 시작 → 미드 (오렌지 글로우 강화)
 * Phase B 0.5..1.0: 미드 → 정착 (차콜 코지)
 */
export function SceneTone() {
  const scroll = useScroll();
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const fillRef = useRef<THREE.DirectionalLight>(null);
  const rimRef = useRef<THREE.PointLight>(null);
  const ambRef = useRef<THREE.AmbientLight>(null);

  const bgWork = useRef(new THREE.Color());
  const keyWork = useRef(new THREE.Color());

  useFrame((state) => {
    const offset = scroll.offset; // 0..1
    const half = offset < 0.5;
    const t = easeInOutCubic(half ? offset / 0.5 : (offset - 0.5) / 0.5);

    // 배경색
    if (half) bgWork.current.copy(BG_START).lerp(BG_MID, t);
    else bgWork.current.copy(BG_MID).lerp(BG_END, t);
    state.scene.background = bgWork.current;

    // 키 라이트 (시안 → 따뜻 → 중립)
    let keyIntensity: number;
    if (half) {
      keyIntensity = THREE.MathUtils.lerp(1.8, 2.6, t);
      keyWork.current.copy(KEY_START).lerp(KEY_MID, t);
    } else {
      keyIntensity = THREE.MathUtils.lerp(2.6, 1.2, t);
      keyWork.current.copy(KEY_MID).lerp(KEY_END, t);
    }
    if (keyRef.current) {
      keyRef.current.intensity = keyIntensity;
      keyRef.current.color.copy(keyWork.current);
    }

    // 필 라이트 (반대로 미드에서 살짝 약화 — 드라마 위해)
    let fillIntensity: number;
    if (half) fillIntensity = THREE.MathUtils.lerp(0.9, 0.45, t);
    else fillIntensity = THREE.MathUtils.lerp(0.45, 1.0, t);
    if (fillRef.current) fillRef.current.intensity = fillIntensity;

    // 림 (오렌지) — 50% 지점에서 피크
    let rimIntensity: number;
    if (half) rimIntensity = THREE.MathUtils.lerp(0.6, 2.4, t);
    else rimIntensity = THREE.MathUtils.lerp(2.4, 0.8, t);
    if (rimRef.current) rimRef.current.intensity = rimIntensity;

    // 앰비언트 — 미드에서 살짝 dip (어둡고 강렬)
    let ambIntensity: number;
    if (half) ambIntensity = THREE.MathUtils.lerp(0.12, 0.05, t);
    else ambIntensity = THREE.MathUtils.lerp(0.05, 0.18, t);
    if (ambRef.current) ambRef.current.intensity = ambIntensity;
  });

  return (
    <>
      <directionalLight
        ref={keyRef}
        position={[-4, 3, 3]}
        intensity={1.8}
        color="#7ec8e3"
      />
      <directionalLight
        ref={fillRef}
        position={[3.5, 2.5, 2]}
        intensity={0.9}
        color="#dde3ea"
      />
      <pointLight
        ref={rimRef}
        position={[2, -1.5, -1]}
        intensity={0.6}
        color="#F84000"
        distance={5}
      />
      <ambientLight ref={ambRef} intensity={0.12} />
    </>
  );
}
