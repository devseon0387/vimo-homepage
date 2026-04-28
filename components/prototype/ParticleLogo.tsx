"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec3 aRandom;
  attribute float aSize;
  attribute float aDelay;

  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uMouse;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vForm;

  void main() {
    // 입자별 미세한 타이밍 차이로 응집·분산을 자연스럽게
    float t = clamp((uProgress - aDelay) / max(1.0 - aDelay, 0.001), 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t); // smoothstep

    vec3 pos = mix(aRandom, aTarget, t);

    // 호흡 진동 매우 약하게 (살아있는 느낌 제거)
    float drift = 0.004;
    pos.x += sin(uTime * 0.3 + aTarget.y * 4.0) * drift * t;
    pos.y += cos(uTime * 0.3 + aTarget.x * 4.0) * drift * t;

    // 마우스 척력 — 응집된 상태에서만 작동, 강도 약화
    vec2 toMouse = pos.xy - uMouse;
    float distMouse = length(toMouse);
    float repulse = smoothstep(0.5, 0.0, distMouse) * 0.25 * t;
    pos.xy += normalize(toMouse + 0.0001) * repulse;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aSize * uPixelRatio * (140.0 / -mvPos.z);

    vAlpha = mix(0.08, 0.85, t);
    vForm = t;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vForm;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;

    // 선명한 가장자리 — 글로우 제거
    float alpha = smoothstep(0.5, 0.42, d) * vAlpha;

    // 거의 흰색에 빨강 살짝만 (영화 먼지/필름 입자 느낌)
    vec3 white = vec3(0.94, 0.93, 0.94);
    vec3 color = mix(white, uColor, 0.18);

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function ParticleLogo() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ─── Scene / Camera / Renderer ───────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ─── 텍스트 픽셀 샘플링 ──────────────────────────────────
    const SAMPLE_W = 1800;
    const SAMPLE_H = 520;
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = SAMPLE_W;
    sampleCanvas.height = SAMPLE_H;
    const ctx = sampleCanvas.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.font = "800 200px 'Pretendard', 'Apple SD Gothic Neo', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("비디오모먼트", SAMPLE_W / 2, SAMPLE_H / 2);

    const imgData = ctx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
    const STEP = 4;
    const whitePixels: Array<[number, number]> = [];
    let xMin = Infinity,
      xMax = -Infinity,
      yMin = Infinity,
      yMax = -Infinity;
    for (let y = 0; y < SAMPLE_H; y += STEP) {
      for (let x = 0; x < SAMPLE_W; x += STEP) {
        if (imgData[(y * SAMPLE_W + x) * 4 + 3] > 128) {
          whitePixels.push([x, y]);
          if (x < xMin) xMin = x;
          if (x > xMax) xMax = x;
          if (y < yMin) yMin = y;
          if (y > yMax) yMax = y;
        }
      }
    }

    const count = whitePixels.length;
    const TARGET_WORLD_W = 3.5;
    const scale = TARGET_WORLD_W / (xMax - xMin);
    const cx = (xMin + xMax) / 2;
    const cy = (yMin + yMax) / 2;

    // ─── BufferGeometry 생성 ─────────────────────────────────
    const targets = new Float32Array(count * 3);
    const randoms = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const delays = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const [px, py] = whitePixels[i];
      targets[i * 3] = (px - cx) * scale;
      targets[i * 3 + 1] = -(py - cy) * scale;
      targets[i * 3 + 2] = 0;

      // 랜덤 시작점: 큰 구 분포
      const r = 4 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      randoms[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      randoms[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      randoms[i * 3 + 2] = r * Math.cos(phi) - 2; // 카메라 뒤쪽으로도 흩어짐

      sizes[i] = 0.9 + Math.random() * 0.7;
      delays[i] = Math.random() * 0.4;
    }

    const geometry = new THREE.BufferGeometry();
    // position은 three가 frustum culling에 쓰므로 target과 동일하게
    geometry.setAttribute("position", new THREE.BufferAttribute(targets, 3));
    geometry.setAttribute("aTarget", new THREE.BufferAttribute(targets, 3));
    geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aDelay", new THREE.BufferAttribute(delays, 1));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20); // culling 안전

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uMouse: { value: new THREE.Vector2(-100, -100) },
        uColor: { value: new THREE.Color("#e63946") },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // ─── 마우스 → 월드 좌표 변환 ─────────────────────────────
    const mouse = new THREE.Vector2(-100, -100);
    function computeMouseWorld(clientX: number, clientY: number) {
      const ndcX = (clientX / window.innerWidth) * 2 - 1;
      const ndcY = -((clientY / window.innerHeight) * 2 - 1);
      const fov = (camera.fov * Math.PI) / 180;
      const visibleH = 2 * camera.position.z * Math.tan(fov / 2);
      const visibleW = visibleH * camera.aspect;
      mouse.set((ndcX * visibleW) / 2, (ndcY * visibleH) / 2);
    }
    const onMouseMove = (e: MouseEvent) => computeMouseWorld(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) computeMouseWorld(e.touches[0].clientX, e.touches[0].clientY);
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    // ─── 리사이즈 ────────────────────────────────────────────
    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener("resize", onResize);

    // ─── 애니메이션 루프 ─────────────────────────────────────
    const start = performance.now();
    let frameId = 0;

    function tick() {
      const t = (performance.now() - start) / 1000;

      // 사이클을 좀 더 차분하게: 응집(2.5s) → 유지(4.0s) → 분산(2.0s) → 휴식(1.5s) = 10s
      const CYCLE = 10.0;
      const c = t % CYCLE;
      let progress = 0;
      if (c < 2.5) progress = c / 2.5;
      else if (c < 6.5) progress = 1;
      else if (c < 8.5) progress = 1 - (c - 6.5) / 2.0;
      else progress = 0;

      material.uniforms.uTime.value = t;
      material.uniforms.uProgress.value = progress;
      material.uniforms.uMouse.value.copy(mouse);

      // 회전은 거의 정지에 가깝게
      points.rotation.y = Math.sin(t * 0.08) * 0.015;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      {/* 매우 은은한 광원 (이전보다 약하게) */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center z-0">
        <div className="w-[50vw] h-[30vh] bg-[#e63946]/[0.04] rounded-full blur-[180px]" />
      </div>

      {/* 캔버스 */}
      <div ref={containerRef} className="fixed inset-0 z-10" />

      {/* 라벨 */}
      <div className="absolute top-8 left-8 z-20 pointer-events-none">
        <div className="text-[#e63946]/80 text-xs tracking-[0.3em] uppercase mb-1">
          Prototype
        </div>
        <div className="text-white/40 text-xs tracking-widest">
          Particle · Logo Formation
        </div>
      </div>

      <div className="absolute bottom-8 left-8 z-20 pointer-events-none">
        <div className="text-white/30 text-xs tracking-wider">
          마우스를 움직이면 입자가 반응합니다 · 자동 반복
        </div>
      </div>

      <div className="absolute bottom-8 right-8 z-20 pointer-events-none">
        <div className="text-white/20 text-[10px] tracking-widest uppercase">
          experiment / media-art-redesign
        </div>
      </div>
    </div>
  );
}
