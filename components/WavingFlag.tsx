"use client";
import { useEffect, useRef } from "react";

// Draws a waving US flag on a canvas using sine-wave deformation.
// Stripes are drawn as smooth wave-shaped paths (not per-slice rectangles)
// to avoid staircase aliasing at stripe boundaries.
export default function WavingFlag({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf: number;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      // setTransform resets before applying DPR scale (ctx.scale would accumulate)
      ctx!.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function draw(ms: number) {
      if (!canvas || !ctx) return;
      const t = ms / 1000;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      const STRIPES = 13;
      const stripeH = H / STRIPES;
      const cantonW = W * 0.4;
      const cantonH = stripeH * 7;

      const waveAmp = H * 0.04;
      const waveFreq = 2.5;
      const waveSpeed = 1.8;
      const shadingAmp = 0.18;
      const CURVE_SEGS = 150;

      function getPhase(x: number) {
        return (x / W) * Math.PI * 2 * waveFreq - t * waveSpeed;
      }
      function getYOff(x: number) {
        return Math.sin(getPhase(x)) * waveAmp;
      }
      function getShading(x: number) {
        return 1 - Math.sin(getPhase(x) + Math.PI / 2) * shadingAmp;
      }

      // Build a horizontal gradient that tracks the wave shading per-column
      function makeGrad(y: number, r: number, g: number, b: number, xMax: number): CanvasGradient {
        const grad = ctx!.createLinearGradient(0, y, xMax, y);
        const STOPS = 24;
        for (let i = 0; i <= STOPS; i++) {
          const x = (i / STOPS) * xMax;
          const sh = getShading(x);
          grad.addColorStop(
            i / STOPS,
            `rgb(${Math.round(r * sh)},${Math.round(g * sh)},${Math.round(b * sh)})`
          );
        }
        return grad;
      }

      // Draw each stripe as a smooth wave-shaped closed path (no staircase edges)
      for (let s = 0; s < STRIPES; s++) {
        const isRed = s % 2 === 0;
        const yTop = s * stripeH;
        const yBot = (s + 1) * stripeH;
        const [r, g, b] = isRed ? [178, 34, 52] : [255, 255, 255];

        ctx.beginPath();
        ctx.moveTo(0, yTop + getYOff(0));
        for (let i = 1; i <= CURVE_SEGS; i++) {
          const x = (i / CURVE_SEGS) * W;
          ctx.lineTo(x, yTop + getYOff(x));
        }
        for (let i = CURVE_SEGS; i >= 0; i--) {
          const x = (i / CURVE_SEGS) * W;
          ctx.lineTo(x, yBot + getYOff(x));
        }
        ctx.closePath();
        ctx.fillStyle = makeGrad(yTop + stripeH / 2, r, g, b, W);
        ctx.fill();
      }

      // Canton (blue union) — wave-shaped path
      ctx.beginPath();
      ctx.moveTo(0, getYOff(0));
      for (let i = 1; i <= CURVE_SEGS; i++) {
        const x = (i / CURVE_SEGS) * cantonW;
        ctx.lineTo(x, getYOff(x));
      }
      ctx.lineTo(cantonW, cantonH + getYOff(cantonW));
      for (let i = CURVE_SEGS - 1; i >= 0; i--) {
        const x = (i / CURVE_SEGS) * cantonW;
        ctx.lineTo(x, cantonH + getYOff(x));
      }
      ctx.closePath();
      ctx.fillStyle = makeGrad(cantonH / 2, 60, 59, 110, cantonW);
      ctx.fill();

      // Stars — sized relative to canton height; properly placed and waved
      // Official US flag spec: star diameter = 0.0616 × flag height → radius ≈ cantonH / 17.5
      const starR = Math.max(3, cantonH / 17.5);
      const starRows = 9;
      const rowOf6 = new Set([0, 2, 4, 6, 8]);
      const rowH = cantonH / (starRows + 1);
      const col6W = cantonW / 7;
      const col5W = cantonW / 6;

      for (let row = 0; row < starRows; row++) {
        const isRow6 = rowOf6.has(row);
        const cols = isRow6 ? 6 : 5;
        const colW = isRow6 ? col6W : col5W;
        const sy = (row + 1) * rowH;
        for (let col = 0; col < cols; col++) {
          const sx = (col + 1) * colW;
          const sh = getShading(sx);
          const bright = Math.round(255 * sh);
          ctx.fillStyle = `rgb(${bright},${bright},${bright})`;
          drawStar(ctx, sx, sy + getYOff(sx), starR);
        }
      }

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  const spikes = 5;
  const inner = r * 0.4;
  let rot = -Math.PI / 2; // start at top point
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const radius = i % 2 === 0 ? r : inner;
    ctx.lineTo(cx + Math.cos(rot) * radius, cy + Math.sin(rot) * radius);
    rot += Math.PI / spikes;
  }
  ctx.closePath();
  ctx.fill();
}
