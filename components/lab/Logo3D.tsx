"use client";

import { useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

const ORANGE = "#f94000";

type ExtrudedPath = {
  geometry: THREE.ExtrudeGeometry;
  isOrange: boolean;
};

export function Logo3D() {
  const data = useLoader(SVGLoader, "/logo.svg");

  const { meshes, centerOffset } = useMemo(() => {
    const result: ExtrudedPath[] = [];
    const overallBox = new THREE.Box3();
    let initialized = false;

    data.paths.forEach((path, pathIdx) => {
      const styleFill = path.userData?.style?.fill as string | undefined;
      const fillHex = styleFill || (path.color ? "#" + path.color.getHexString() : "");
      const detected =
        fillHex.toLowerCase().includes("f94000") ||
        fillHex.toLowerCase().includes("f84000");
      // 비모 SVG: path[0]=검정(오른쪽), path[1]=오렌지(왼쪽, cls-1)
      const isOrange = detected || pathIdx === 1;

      const shapes = SVGLoader.createShapes(path);
      shapes.forEach((shape) => {
        const geometry = new THREE.ExtrudeGeometry(shape, {
          depth: 28,           // 더 두꺼운 extrude (입체감 강조)
          bevelEnabled: true,
          bevelThickness: 7,
          bevelSize: 4,
          bevelSegments: 6,    // 부드러운 베벨 가장자리
          curveSegments: 16,
        });
        geometry.computeBoundingBox();
        if (geometry.boundingBox) {
          if (!initialized) {
            overallBox.copy(geometry.boundingBox);
            initialized = true;
          } else {
            overallBox.union(geometry.boundingBox);
          }
        }
        result.push({ geometry, isOrange });
      });
    });

    const center = new THREE.Vector3();
    overallBox.getCenter(center);
    return { meshes: result, centerOffset: center };
  }, [data]);

  // 코인 없어졌으니 로고를 크게 — 약 1.4 x 1.13 world units
  const SCALE = 0.0028;

  return (
    <group
      position={[-centerOffset.x * SCALE, centerOffset.y * SCALE, 0]}
      scale={[SCALE, -SCALE, SCALE]}
    >
      {meshes.map((m, i) => (
        <mesh key={i} geometry={m.geometry} castShadow receiveShadow>
          {m.isOrange ? (
            // 오렌지: 무광에 가깝지만 살짝 발광 (네온 페인트 톤)
            <meshStandardMaterial
              color={ORANGE}
              metalness={0.15}
              roughness={0.42}
              envMapIntensity={1.3}
              emissive={ORANGE}
              emissiveIntensity={0.22}
            />
          ) : (
            // 검정: 폴리시드 다크 메탈, 환경 반사 잘 보이게 살짝 밝힘
            <meshStandardMaterial
              color="#1d1d1d"
              metalness={1.0}
              roughness={0.18}
              envMapIntensity={3.6}
            />
          )}
        </mesh>
      ))}
    </group>
  );
}
