"use client";

import { useMemo, useRef } from "react";
import { Mesh, Shape, ExtrudeGeometry, Vector2, DoubleSide, Group, MeshPhysicalMaterial } from "three";
import { useFrame } from "@react-three/fiber";

function createFootprint(): Shape {
  // A stylized footprint reminiscent of a modern urban block
  const s = new Shape();
  s.moveTo(-3.5, -2.2);
  s.lineTo(3.8, -2.0);
  s.lineTo(4.2, 1.5);
  s.lineTo(1.8, 2.6);
  s.lineTo(-2.2, 2.3);
  s.lineTo(-3.5, -2.2);
  return s;
}

export default function Structure() {
  const group = useRef<Group>(null);

  const { podiumGeom, towerGeom, crownGeom } = useMemo(() => {
    // Podium
    const podium = new ExtrudeGeometry(createFootprint(), { depth: 1.2, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 4 });
    podium.center();

    // Tower: an extruded, slightly inset footprint
    const towerShape = createFootprint();
    towerShape.scale(0.72, 0.72);
    const tower = new ExtrudeGeometry(towerShape, { depth: 6.5, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 3 });
    tower.translate(0, 0, 1.2);
    tower.center();

    // Crown: a faceted prism resembling a diamond top
    const crown = new ExtrudeGeometry(towerShape, { depth: 0.8, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.22, bevelSegments: 6 });
    crown.translate(0, 0, 7.9);

    return { podiumGeom: podium, towerGeom: tower, crownGeom: crown };
  }, []);

  const glass = useMemo(() => new MeshPhysicalMaterial({
    color: 0x8aa6ff,
    roughness: 0.12,
    metalness: 0.6,
    reflectivity: 0.9,
    transmission: 0.6,
    ior: 1.4,
    thickness: 1.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.07,
    envMapIntensity: 1.2,
    side: DoubleSide
  }), []);

  const metal = useMemo(() => new MeshPhysicalMaterial({ color: 0xb9c2d8, roughness: 0.25, metalness: 0.9, clearcoat: 0.6, clearcoatRoughness: 0.15 }), []);
  const podiumMat = useMemo(() => new MeshPhysicalMaterial({ color: 0x111827, roughness: 0.8, metalness: 0.1 }), []);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.1; // subtle slow rotation for hero shot
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <mesh geometry={podiumGeom} material={podiumMat} castShadow receiveShadow />
      <mesh geometry={towerGeom} material={glass} castShadow receiveShadow />
      <mesh geometry={crownGeom} material={metal} castShadow receiveShadow />

      {/* Accent fins to echo diamond facets */}
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[0, 0.2, 1.2]} rotation={[0, (i / 6) * Math.PI * 2, 0]}
          castShadow receiveShadow>
          <boxGeometry args={[0.12, 0.08, 8.2]} />
          <meshPhysicalMaterial color={0x9fb7ff} roughness={0.15} metalness={0.7} clearcoat={0.9} clearcoatRoughness={0.1} />
        </mesh>
      ))}

      {/* Spire */}
      <mesh position={[0.4, 0.1, 8.6]} castShadow>
        <cylinderGeometry args={[0.04, 0.08, 1.0, 12]} />
        <meshPhysicalMaterial color={0xdfe8ff} roughness={0.2} metalness={1.0} />
      </mesh>
    </group>
  );
}
