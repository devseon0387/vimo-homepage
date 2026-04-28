"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uColorEdge;
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 c = vUv - 0.5;
    float d = length(c);

    // 부드러운 라디얼 페이드 (백릿 글로우 강화)
    float alpha = 1.0 - smoothstep(0.0, 0.5, d);
    alpha = pow(alpha, 1.6); // 더 부드러운 falloff (이전 2.2)

    // 색상: 중심은 따뜻한 오렌지, 외곽은 더 차가운 톤
    vec3 color = mix(uColor, uColorEdge, smoothstep(0.0, 0.5, d));

    // 매우 미세한 호흡
    float breath = 0.94 + sin(uTime * 0.35) * 0.06;
    gl_FragColor = vec4(color, alpha * uOpacity * breath);
  }
`;

/**
 * 로고 뒤 백릿 글로우 (스튜디오 키 라이트 느낌).
 * 강도와 크기를 키워 "다른 공간"임을 시각적으로 강력하게 표현.
 */
export function Halo() {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (!groupRef.current || !matRef.current) return;
    const offset = scroll.offset;

    // Coin과 동일한 이동 (싱크)
    const moveProg = easeInOutCubic(clamp01((offset - 0.5) / 0.35));
    groupRef.current.position.x = moveProg * 1.25;
    groupRef.current.position.y = THREE.MathUtils.lerp(-0.4, -0.7, moveProg);

    // 헤일로 스케일 — 로고 주변에 집중 (전체를 덮지 않게)
    const scale = THREE.MathUtils.lerp(0.5, 1.35, moveProg);
    groupRef.current.scale.setScalar(scale);

    // 페이드인: 60~95% — 강도 낮춰 절제
    const o = easeOut(clamp01((offset - 0.6) / 0.35));
    matRef.current.uniforms.uOpacity.value = o * 0.55;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <group ref={groupRef} position={[0, -0.4, -0.6]}>
      <mesh>
        <planeGeometry args={[3.6, 3.6]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={VERT}
          fragmentShader={FRAG}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uColor: { value: new THREE.Color("#ff5818") },
            uColorEdge: { value: new THREE.Color("#2a1206") },
            uOpacity: { value: 0 },
            uTime: { value: 0 },
          }}
        />
      </mesh>
    </group>
  );
}
