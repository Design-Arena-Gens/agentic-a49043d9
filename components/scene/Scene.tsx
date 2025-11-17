"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Grid, CameraControls, Lightformer, AccumulativeShadows, RandomizedLight } from "@react-three/drei";
import { Group, Vector3, Color, MathUtils } from "three";
import { useMemo, useRef } from "react";
import Structure from "./Structure";

export default function Scene() {
  const group = useRef<Group>(null);
  const t = useRef(0);
  const { camera } = useThree();

  const pathPoints = useMemo(() => {
    // Elliptical orbit control points around the building for a cinematic dolly
    const points: Vector3[] = [];
    const radiusX = 12;
    const radiusZ = 8;
    for (let i = 0; i < 240; i++) {
      const a = (i / 240) * Math.PI * 2;
      points.push(new Vector3(Math.cos(a) * radiusX, 4 + Math.sin(a * 2) * 0.8, Math.sin(a) * radiusZ));
    }
    return points;
  }, []);

  useFrame((state, delta) => {
    t.current = (t.current + delta * 0.07) % 1; // slow, cinematic speed
    const idx = Math.floor(t.current * pathPoints.length);
    const pos = pathPoints[idx];
    camera.position.lerp(pos, 0.05);
    camera.lookAt(0, 2.2, 0);
  });

  return (
    <group ref={group}>
      {/* Subtle city glow */}
      <hemisphereLight intensity={0.6} color={new Color("#cdd8ff")} groundColor={new Color("#0a0b10")} />
      <directionalLight intensity={1.0} position={[6, 10, 4]} color={"#e9f1ff"} castShadow shadow-mapSize={[2048, 2048]} />

      {/* Accent lights to mimic urban reflections */}
      <Lightformer intensity={2.5} color="#8ec5ff" position={[-8, 6, -6]} scale={[4, 6, 1]} rotation={[0, Math.PI / 4, 0]} />
      <Lightformer intensity={2.5} color="#ffd6a8" position={[8, 6, 6]} scale={[4, 6, 1]} rotation={[0, -Math.PI / 4, 0]} />

      {/* Ground grid and contact shadows */}
      <Grid
        args={[80, 80]}
        sectionColor={"#0e1629"}
        cellColor={"#0b1220"}
        sectionThickness={1.2}
        cellSize={1}
        position={[0, 0.001, 0]}
      />
      <AccumulativeShadows temporal frames={60} alphaTest={0.8} scale={24} position={[0, 0.001, 0]} color="#0c111b">
        <RandomizedLight amount={12} radius={6} intensity={0.65} ambient={0.4} position={[6, 8, -2]} bias={0.001} />
      </AccumulativeShadows>

      {/* The structure inspired by the Diamond Center */}
      <Structure />
    </group>
  );
}
