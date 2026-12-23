import { useEffect, useRef } from "react";

// Project a grid over the lake. Rows crowd together at the shore and
// spread apart towards the viewer. The crests carry the copper reflection.
function lake(ctx: CanvasRenderingContext2D, t: number, xPointer: number, depth: number, ink: string, sun: string) {
  ctx.clearRect(0, 0, 1000, 300);
  for (let j = 0; j < 36; j++) {
    const z = j / 35;
    const scale = 1 / (1.65 - 0.65 * z);
    const distance = z * scale;
    const swell = Math.sin(Math.PI * distance);
    const radius = scale * 1.32;
    ctx.globalAlpha = 0.62 * Math.sqrt(swell);
    const gleam = 636 + Math.sin(j * 2 + t) * (5 + 20 * distance);
    ctx.fillStyle = ink;
    ctx.beginPath();
    for (let i = -135; i <= 135; i++) {
      const x = 500 + i * 6.2 * scale;
      if (x < 0 || x > 1000) continue;
      const phase = x * 0.016 + 6 * z - 1.25 * t;
      const wave = Math.sin(phase) * 10 + Math.cos(x * 0.023 - 4 * z + t) * 6;
      const dx = (x - xPointer) / 85;
      const ripple = depth * Math.exp(-dx * dx) * (21 + 7 * Math.cos(8 * z - 3 * t));
      const y = 202 + distance * 93 + swell * (wave - ripple);
      if (Math.abs(x - gleam) < 8 + distance * 18) {
        ctx.fillStyle = sun;
        ctx.fillRect(x, y, 2.7 * scale, 1.8 * scale);
        ctx.fillStyle = ink;
      } else {
        ctx.moveTo(x + radius, y);
        ctx.arc(x, y, radius, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export default function Ocean({ onShift }: { onShift: (pixels: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!surface || !ctx) return;

    const width = 1000;
    ctx.setTransform(surface.width / width, 0, 0, surface.height / 300, 0, 0);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1, depth: 0, focus: width / 2 };
    let visible = false;
    let frame = 0;
    let last = 0;
    let time = 0;

    function draw() {
      if (!ctx || !surface) return;
      const style = getComputedStyle(surface);
      onShift(pointer.depth * (width / 2 - pointer.focus) * 0.035);
      lake(ctx, time, pointer.focus, pointer.depth, style.color, style.getPropertyValue("--sunset"));
    }
    function tick(now: number) {
      if (now - last >= 1000 / 30) {
        time += Math.min(60, now - last) / 1000;
        last = now;
        if (pointer.x >= 0) pointer.focus += (pointer.x - pointer.focus) * 0.18;
        pointer.depth += ((pointer.x < 0 ? 0 : 1) - pointer.depth) * 0.2;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(surface);
    function move(e: PointerEvent) {
      if (!surface) return;
      const rect = surface.getBoundingClientRect();
      const scale = Math.max(rect.width / width, rect.height / 300);
      pointer.x = (e.clientX - rect.left - rect.width / 2) / scale + width / 2;
    }
    function leave() {
      pointer.x = -1;
    }
    surface.addEventListener("pointermove", move);
    surface.addEventListener("pointerleave", leave);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    draw();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerleave", leave);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [onShift]);

  return (
    <div className="lake">
      <canvas ref={canvas} width={2000} height={600} aria-hidden="true" />
    </div>
  );
}
