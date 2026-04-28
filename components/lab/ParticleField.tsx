"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

const COUNT = 2200;
const ORANGE = new THREE.Color("#F84000");

const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPixelRatio;
  uniform float uExplode;   // 0..1 (스크롤 미드 피크)

  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec3 pos = position;

    // 천천히 위로 흐르는 드리프트 (explode 시 더 빨라짐)
    float driftSpeed = 0.04 + uExplode * 0.08;
    float drift = uTime * driftSpeed;
    pos.y += mod(drift + aSeed * 6.28, 5.0) - 2.5;
    pos.x += sin(uTime * 0.25 + aSeed * 12.0) * (0.02 + uExplode * 0.06);
    pos.z += cos(uTime * 0.2 + aSeed * 9.0) * (0.02 + uExplode * 0.06);

    // 마우스 척력 (약하게)
    vec2 toMouse = pos.xy - uMouse;
    float distMouse = length(toMouse);
    float repulse = smoothstep(0.7, 0.0, distMouse) * 0.18;
    pos.xy += normalize(toMouse + 0.0001) * repulse;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    // 사이즈가 explode 시 부풀어 오름
    gl_PointSize = aSize * uPixelRatio * (50.0 / -mvPos.z) * (1.0 + uExplode * 0.5);

    // 거리 기반 알파 + explode 시 알파 부스트
    float d = length(pos.xy);
    vAlpha = smoothstep(3.0, 0.4, d) * (0.45 + uExplode * 0.5);

    // explode 시 따뜻 입자 비율 ↑
    vWarm = step(0.7 - uExplode * 0.4, aSeed);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.3, d) * vAlpha;

    vec3 cold = vec3(0.55, 0.6, 0.65);
    vec3 color = mix(cold, uColor, vWarm);

    gl_FragColor = vec4(color, alpha);
  }
`;

export function ParticleField() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const scroll = useScroll();

  const { positions, sizes, seeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const r = 0.6 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3] = r * Math.cos(theta) * 0.9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.6 - 0.2;
      sizes[i] = 0.5 + Math.random() * 1.0;
      seeds[i] = Math.random();
    }
    return { positions, sizes, seeds };
  }, []);

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uMouse.value.set(
      state.mouse.x * state.viewport.width / 2,
      state.mouse.y * state.viewport.height / 2
    );

    // 스크롤 미드(0.5)에서 피크 — 삼각형 모양 (0→1→0)
    const offset = scroll.offset;
    const tri = 1 - Math.abs(offset - 0.5) * 2;
    const eased = Math.max(0, tri * tri * (3 - 2 * tri)); // smoothstep
    matRef.current.uniforms.uExplode.value = eased;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={{
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uColor: { value: ORANGE.clone() },
          uPixelRatio: {
            value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
          },
          uExplode: { value: 0 },
        }}
      />
    </points>
  );
}
