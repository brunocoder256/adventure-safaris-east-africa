"use client";

import { useSyncExternalStore } from "react";

export type QualityLevel = "high" | "medium" | "low" | "fallback";

function detectQuality(): QualityLevel {
  if (typeof window === "undefined") return "high";

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");

    if (!gl) return "fallback";

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
      : "";

    const lowKeywords = ["swiftshader", "llvmpipe", "softpipe", "mesa", "apple"];
    const isLowGPU = lowKeywords.some((k) =>
      renderer.toLowerCase().includes(k)
    );

    const dpr = window.devicePixelRatio || 1;
    const isSmallScreen = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

    if (isSmallScreen || isLowGPU) return "low";
    if (isTablet || dpr > 2) return "medium";
    return "high";
  } catch {
    return "fallback";
  }
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    return !!gl;
  } catch {
    return false;
  }
}

function noopSubscribe(): () => void {
  return () => {};
}

export function useDeviceQuality(): QualityLevel {
  return useSyncExternalStore(
    noopSubscribe,
    detectQuality,
    () => "high" as QualityLevel
  );
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(noopSubscribe, detectWebGL, () => true);
}
