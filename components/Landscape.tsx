"use client";

import { useCallback, useEffect, useRef } from "react";
import Ocean from "./Ocean";

function paint(canvas: HTMLCanvasElement, foreground: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const near = foreground.getContext("2d");
  near?.setTransform(2, 0, 0, 2, 0, 0);
  near?.clearRect(0, 0, 1000, 260);
  const style = getComputedStyle(canvas);
  const ink = style.getPropertyValue("--mountain");
  const sun = style.getPropertyValue("--sunset");
  let seed = 13;
  const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32);
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 1000, 260);
  ctx.globalAlpha = 1;
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(636, 76, 27, 0, 2 * Math.PI);
  ctx.fill();

  // Successively finer variations break up the silhouettes like a dry brush.
  const peaks = [
    [132, 107, 78, 44, 80, 60, 111, 96, 124, 72, 86, 60, 99],
    [99, 81, 36, 88, 113, 78, 130, 143, 123, 106, 61, 108, 92],
    [87, 53, 101, 116, 99, 136, 138, 167, 148, 124, 109, 77, 81],
    [124, 85, 109, 141, 159, 155, 177, 194, 176, 144, 131, 112, 76],
    [99, 138, 154, 158, 186, 201, 209, 229, 218, 190, 162, 138, 131],
  ];
  for (const [layer, heights] of peaks.entries()) {
    const ridge = new Float32Array(1001);
    const base = 158 + layer * 12;
    const spacing = 1000 / (heights.length - 1);
    for (let step = spacing; step > 0.6; step /= 2) {
      const points = step === spacing
        ? heights
        : Array.from({ length: Math.ceil(1000 / step) + 1 }, () => (random() - 0.5) * step ** 0.72 * 2.25);
      for (let x = 0; x <= 1000; x++) {
        const i = Math.floor(x / step);
        ridge[x] += points[i] + ((points[i + 1] ?? points[i]) - points[i]) * (x / step - i);
      }
    }
    const brush = layer >= 3 && near ? near : ctx;
    brush.save();
    brush.beginPath();
    brush.moveTo(0, base);
    for (let x = 0; x <= 1000; x++) brush.lineTo(x, Math.min(base, ridge[x]));
    brush.lineTo(1000, base);
    brush.clip();
    brush.strokeStyle = ink;
    brush.globalAlpha = 0.12 + 0.07 * layer;
    const wash = brush.createLinearGradient(0, base - 66, 0, base);
    wash.addColorStop(0, ink);
    wash.addColorStop(1, "transparent");
    brush.fillStyle = wash;
    brush.fill();
    brush.fillStyle = ink;
    brush.lineWidth = 2.5;
    for (let i = 0; i < 48; i++) {
      const t = i / 48;
      brush.beginPath();
      for (let x = 0; x <= 1000; x += 2) {
        const y = ridge[x] + t * (base - ridge[x]);
        const drift = 28 * t * Math.sin(x * 0.022 + layer);
        brush.lineTo(x + drift, y + Math.sin(x / 19 + layer) * 7 * t);
      }
      brush.globalAlpha = 0.16 * (0.32 + layer / 6) * (1 - t);
      brush.stroke();
    }
    for (let i = 0; i < 8500; i++) {
      const x = Math.floor(random() * 1000);
      const depth = random() ** 2;
      brush.globalAlpha = (1 - depth) * random() * 0.36;
      brush.fillRect(x, ridge[x] + depth * (base - ridge[x]), random() * 2, random() * 3);
    }
    brush.restore();
  }

  ctx.fillStyle = ink;
  for (let i = 0; i < 460; i++) {
    const x = random() * 1000;
    const depth = random() ** 2;
    ctx.globalAlpha = random() * (1 - depth) * 0.35;
    ctx.fillStyle = Math.abs(x - 630) < 35 ? sun : ink;
    ctx.fillRect(x, 202 + depth * 52, random() * 39, random() * 1.3);
  }
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = ink;
  ctx.fill(new Path2D("M542 194q17 4 39 -1l-7 6h-24z M560 192l3 -26q-7 15 -14 24z M565 192l-1 -23 9 22z"));
  ctx.strokeStyle = ink;
  ctx.stroke(new Path2D("M455 55q6 0 8 5q1 -5 7 -7 M480 46q4 0 6 4q1 -4 6 -5 M490 66q5 0 7 3q1 -3 6 -5"));
}

export default function Landscape() {
  const wash = useRef<HTMLCanvasElement>(null);
  const foreground = useRef<HTMLCanvasElement>(null);
  const shiftRidge = useCallback((pixels: number) => {
    if (foreground.current) foreground.current.style.transform = `translateX(${pixels}px)`;
  }, []);

  useEffect(() => {
    if (wash.current && foreground.current) paint(wash.current, foreground.current);
  }, []);

  return (
    <div className="landscape">
      <div className="painting" role="img" aria-label="A sailboat between misty mountains under a copper sun">
        <canvas ref={wash} width={2000} height={520} style={{ opacity: 0.84 }} />
        <canvas ref={foreground} width={2000} height={520} />
      </div>
      <Ocean onShift={shiftRidge} />
    </div>
  );
}
