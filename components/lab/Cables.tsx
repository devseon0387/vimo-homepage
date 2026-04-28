"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function Cables() {
  const tubes = useMemo(() => {
    // 좌상 → 중앙 교차점 → 우하 (화면 안에 X자 모두 보이도록 끝점 조절)
    const c1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.5, -0.45, 0),     // 코인 좌측 (코인이 y=-0.85에 있음)
      new THREE.Vector3(-0.4, -0.85, 0),
      new THREE.Vector3(-0.15, -1.4, 0),
      new THREE.Vector3(0.0, -1.75, 0),       // 교차점
      new THREE.Vector3(0.2, -2.1, 0),
      new THREE.Vector3(0.45, -2.5, 0),
      new THREE.Vector3(0.62, -2.85, 0),
    ]);

    const c2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.5, -0.45, 0),
      new THREE.Vector3(0.4, -0.85, 0),
      new THREE.Vector3(0.15, -1.4, 0),
      new THREE.Vector3(0.0, -1.75, 0),
      new THREE.Vector3(-0.2, -2.1, 0),
      new THREE.Vector3(-0.45, -2.5, 0),
      new THREE.Vector3(-0.62, -2.85, 0),
    ]);

    const t1 = new THREE.TubeGeometry(c1, 128, 0.0065, 8, false);
    const t2 = new THREE.TubeGeometry(c2, 128, 0.0065, 8, false);
    return [t1, t2];
  }, []);

  return (
    <group>
      {tubes.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshStandardMaterial
            color="#888"
            metalness={1}
            roughness={0.18}
            envMapIntensity={2.2}
          />
        </mesh>
      ))}
    </group>
  );
}
