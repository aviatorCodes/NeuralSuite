"use client";

import { useEffect, useRef } from "react";
import styles from "./particle-orb.module.css";

export default function ParticleOrb() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const isMounted = useRef(false);

  const ORB_COUNT = 160;
  const MIN_SIZE = 2;
  const MAX_SIZE = 6;

  interface Orb {
    x: number;
    y: number;
    angle: number;
    radius: number;
    speed: number;
    size: number;
    hue: number;
    depth: number;
  }

  const orbsRef = useRef<Orb[]>([]);

  useEffect(() => {
    isMounted.current = true;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const buildOrbs = () => {
      if (!isMounted.current) return;

      const cssWidth = window.innerWidth;
      const cssHeight = window.innerHeight;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(cssWidth * dpr);
      canvas.height = Math.floor(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      orbsRef.current = [];

      const cols = Math.ceil(Math.sqrt(ORB_COUNT));
      const rows = Math.ceil(ORB_COUNT / cols);

      const cellW = cssWidth / cols;
      const cellH = cssHeight / rows;

      const gridWidth = cols * cellW;
      const gridHeight = rows * cellH;

      const offsetX = cssWidth / 2 - gridWidth / 2;
      const offsetY = cssHeight / 2 - gridHeight / 2;

      let index = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (index >= ORB_COUNT) break;

          const baseX = offsetX + c * cellW + cellW / 2;
          const baseY = offsetY + r * cellH + cellH / 2;

          const depth = (r / rows + c / cols) / 2;

          orbsRef.current.push({
            x: baseX + (Math.random() - 0.5) * cellW * 0.4,
            y: baseY + (Math.random() - 0.5) * cellH * 0.4,
            angle: Math.random() * Math.PI * 2,
            radius: 20 + Math.random() * 50,
            speed: 0.001 + Math.random() * 0.003,
            size: MIN_SIZE + Math.random() * (MAX_SIZE - MIN_SIZE),
            hue: 250 + Math.random() * 60,
            depth,
          });

          index++;
        }
      }
    };

    const animate = () => {
      if (!isMounted.current) return;

      const cssWidth = window.innerWidth;
      const cssHeight = window.innerHeight;
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      for (const orb of orbsRef.current) {
        orb.angle += orb.speed;

        const offsetX = Math.cos(orb.angle) * orb.radius * 0.4;
        const offsetY = Math.sin(orb.angle) * orb.radius * 0.4;

        const x = orb.x + offsetX;
        const y = orb.y + offsetY;

        const alpha = 0.10 + (1 - orb.depth) * 0.20;
        const blur = 8 + (1 - orb.depth) * 22; 

        const saturation = 70 + Math.sin(orb.angle * 2) * 15;
        const lightness = 60 + Math.cos(orb.angle * 1.5) * 15;

        const color = `hsla(${orb.hue}, ${saturation}%, ${lightness}%, ${alpha})`;

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.shadowBlur = blur;
        ctx.shadowColor = color;
        ctx.arc(x, y, orb.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    buildOrbs();
    animate();
    window.addEventListener("resize", buildOrbs);

    return () => {
      isMounted.current = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", buildOrbs);
    };
  }, []);

  return (
    <>
      <div className={styles.glowLayer} />
      <div className={styles.glowLayerMid} />
      <div className={styles.glowLayerTop} />
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden />
    </>
  );
}
