"use client";

import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function CameraRig() {
  const target = useRef(new THREE.Vector3(0, 0, 5.5));
  const scroll = useScroll();

  useFrame((state) => {
    const { camera, mouse } = state;
    const offset = scroll.offset; // 0..1

    // Phase A 0..0.4: 카메라 줌인 5.5 → 2.6
    // Phase B 0.4..0.8: 정착 위치로 후퇴 2.6 → 4.2
    // Phase C 0.8..1.0: 그대로 유지
    const zoomProg = easeInOutCubic(clamp01(offset / 0.4));
    const settleProg = easeInOutCubic(clamp01((offset - 0.4) / 0.4));
    const zoomZ = THREE.MathUtils.lerp(5.5, 2.6, zoomProg);
    const finalZ = THREE.MathUtils.lerp(zoomZ, 4.2, settleProg);

    // 마우스 패럴럭스 (스크롤 거리에 비례해 살짝 줄어듦)
    const parallaxScale = 1 - settleProg * 0.4;
    const tx = mouse.x * 0.45 * parallaxScale;
    const ty = mouse.y * 0.28 * parallaxScale;

    // 정착 단계에서 카메라가 살짝 좌측으로 이동 (코인은 우측 이동, 텍스트가 좌측 등장 자리 만들기)
    const camShiftX = -settleProg * 0.6;

    target.current.set(tx + camShiftX, ty, finalZ);
    camera.position.lerp(target.current, 0.08);
    camera.lookAt(camShiftX * 0.6, -0.1, 0);
  });

  return null;
}
