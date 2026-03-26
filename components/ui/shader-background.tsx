"use client";

import { MeshGradient } from "@paper-design/shaders-react";

export function ShaderBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[-1] h-[100dvh] w-full"
      aria-hidden
    >
      <MeshGradient
        colors={["#0f0e0c", "#1a1208", "#2a1f0e", "#0f0f0f"]}
        distortion={0.6}
        speed={0.3}
        fit="cover"
        swirl={0.08}
        grainMixer={0}
        grainOverlay={0}
        className="h-full w-full"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
