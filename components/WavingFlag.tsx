"use client";
import { useEffect, useRef } from "react";

// Draws a waving US flag on a canvas using sine-wave slice deformation.
// Each vertical slice is shifted by a time-varying sine offset, creating
// a convincing fabric-wave effect without any external dependencies.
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
      ctx!.scale(window.devicePixelRatio, window.devicePixelRatio);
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

      const SLICES = 100;
      const sliceW = W / SLICES;

      // Flag proportions (official US flag ratio is 1.9:1)
      const flagH = H;
      const flagW = W;
      const STRIPES = 13;
      const stripeH = flagH / STRIPES;
      const cantonW = flagW * 0.4;
      const cantonH = stripeH * 7;

      // Wave parameters
      const waveAmp = flagH * 0.04;   // vertical displacement amplitude
      const waveFreq = 2.5;           // wave cycles across the flag
      const waveSpeed = 1.8;          // radians per second
      const shadingAmp = 0.18;        // brightness modulation for fabric shading

      for (let i = 0; i < SLICES; i++) {
        const x = i * sliceW;
        const phase = (i / SLICES) * Math.PI * 2 * waveFreq - t * waveSpeed;
        const yOff = Math.sin(phase) * waveAmp;
        const shading = 1 - Math.sin(phase + Math.PI / 2) * shadingAmp;

        ctx.save();
        ctx.translate(x, yOff);

        // Clip to this vertical slice
        ctx.beginPath();
        ctx.rect(0, -flagH, sliceW + 1, flagH * 3);
        ctx.clip();

        // Draw 13 stripes
        for (let s = 0; s < STRIPES; s++) {
          const isRed = s % 2 === 0;
          const [r, g, b] = isRed ? [178, 34, 52] : [255, 255, 255];
          ctx.fillStyle = `rgb(${Math.round(r * shading)},${Math.round(g * shading)},${Math.round(b * shading)})`;
          ctx.fillRect(0, s * stripeH, sliceW + 1, stripeH + 0.5);
        }

        // Draw canton (blue union) if this slice overlaps it
        if (x < cantonW) {
          const [r, g, b] = [60, 59, 110];
          ctx.fillStyle = `rgb(${Math.round(r * shading)},${Math.round(g * shading)},${Math.round(b * shading)})`;
          const cw = Math.min(sliceW + 1, cantonW - x);
          ctx.fillRect(0, 0, cw, cantonH);

          // 50 stars: 5 rows of 6, 4 rows of 5, alternating
          const starR = Math.max(1.5, flagH / 160);
          const starRows = 9;
          const rowOf6 = [0, 2, 4, 6, 8];
          const colsFor = (row: number) => rowOf6.includes(row) ? 6 : 5;
          const rowH = cantonH / (starRows + 1);
          const col6W = cantonW / 7;
          const col5W = cantonW / 6;

          ctx.fillStyle = `rgb(${Math.round(255 * shading)},${Math.round(255 * shading)},${Math.round(255 * shading)})`;
          for (let row = 0; row < starRows; row++) {
            const cols = colsFor(row);
            const colW = cols === 6 ? col6W : col5W;
            const sy = (row + 1) * rowH;
            for (let col = 0; col < cols; col++) {
              const sx = (col + 1) * colW - x;
              if (sx >= 0 && sx <= cw) {
                drawStar(ctx, sx, sy, starR);
              }
            }
          }
        }

        ctx.restore();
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
  let rot = (-Math.PI / 2) + (Math.PI / spikes);
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const radius = i % 2 === 0 ? r : inner;
    ctx.lineTo(cx + Math.cos(rot) * radius, cy + Math.sin(rot) * radius);
    rot += Math.PI / spikes;
  }
  ctx.closePath();
  ctx.fill();
}
