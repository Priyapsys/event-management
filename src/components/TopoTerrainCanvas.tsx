"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function TerrainMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reduceMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(18, 11, 44, 28);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z =
        Math.sin(x * 0.55) * Math.cos(y * 0.65) * 0.65 +
        Math.sin(x * 1.15 + y * 0.8) * 0.25;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 0.25;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 0.18;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh || reduceMotion) return;
    const t = state.clock.getElapsedTime();
    mesh.rotation.x = -0.92 + pointer.current.y * 0.35 + Math.sin(t * 0.25) * 0.02;
    mesh.rotation.z = pointer.current.x * 0.35 + Math.cos(t * 0.18) * 0.03;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -0.8, -1.2]} rotation={[-0.92, 0, 0]}>
      <meshBasicMaterial color="#e2ffcc" wireframe transparent opacity={0.13} />
    </mesh>
  );
}

export function TopoTerrainCanvas() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.8, 5.4], fov: 48 }}
        gl={{ alpha: true, antialias: true }}
      >
        <TerrainMesh />
      </Canvas>
    </div>
  );
}
