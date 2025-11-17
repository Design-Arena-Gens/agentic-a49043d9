"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo } from "react";
import { Environment, OrbitControls, StatsGl } from "@react-three/drei";
import { EffectComposer, Bloom, DepthOfField, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import Scene from "./scene/Scene";

export default function Viewer() {
  return (
    <div style={{ width: "100vw", height: "100vh", position: "fixed", inset: 0 }}>
      <Canvas
        gl={{ antialias: true, logarithmicDepthBuffer: true }}
        dpr={[1, 2]}
        camera={{ position: [8, 4.5, 12], fov: 40, near: 0.1, far: 200 }}
      >
        <color attach="background" args={["#05060a"]} />
        <fog attach="fog" args={["#05060a", 20, 120]} />

        <Suspense fallback={null}>
          <Scene />
          <Environment preset="city" resolution={256} background={false} />
        </Suspense>

        <EffectComposer>
          <Bloom intensity={1.2} luminanceThreshold={0.3} luminanceSmoothing={0.9} mipmapBlur />
          <DepthOfField focusDistance={0.015} focalLength={0.025} bokehScale={2.0} height={480} />
          <Vignette eskil={false} offset={0.22} darkness={0.9} blendFunction={BlendFunction.NORMAL} />
        </EffectComposer>

        <OrbitControls enableDamping enablePan={false} minDistance={6} maxDistance={30} />
        {/* <StatsGl /> */}
      </Canvas>
      <div
        style={{
          position: "absolute",
          left: 24,
          bottom: 24,
          fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto",
          color: "#d7e0ff",
          letterSpacing: 0.4,
          userSelect: "none",
          pointerEvents: "none",
          textShadow: "0 2px 12px rgba(0,0,0,0.6)"
        }}
      >
        <div style={{ fontSize: 12, opacity: 0.75 }}>Cinematic 3D Render</div>
        <div style={{ fontSize: 18, fontWeight: 600 }}>Diamond Center ? Antwerp, Belgium</div>
      </div>
    </div>
  );
}
