"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
}

const FLAKE_DENSITY = 1 / 14000;

function createFlake(width: number, height: number, startAtTop: boolean): Flake {
  return {
    x: Math.random() * width,
    y: startAtTop ? -10 : Math.random() * height,
    radius: 1 + Math.random() * 2.4,
    speed: 0.25 + Math.random() * 0.6,
    drift: 0.3 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
  };
}

export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let flakes: Flake[] = [];
    let frameId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(width * height * FLAKE_DENSITY);
      flakes = Array.from({ length: count }, () => createFlake(width, height, false));
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(255, 252, 245, 0.9)";
      for (const flake of flakes) {
        flake.y += flake.speed;
        const x = flake.x + Math.sin(time / 1600 + flake.phase) * flake.drift * 6;
        if (flake.y > height + 10) {
          Object.assign(flake, createFlake(width, height, true));
        }
        context.beginPath();
        context.arc(x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      }
      frameId = window.requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    frameId = window.requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
