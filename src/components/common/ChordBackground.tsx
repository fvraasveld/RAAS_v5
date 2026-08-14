import React, { useEffect, useRef } from 'react';
import { DOMAINS } from '../../data/domains';

interface Props { opacity?: number; }

// body=240°, mind=300°, connection=180°, purpose=0°, prosperity=120°, curiosity=60°
const DOMAIN_DEG = [240, 300, 180, 0, 120, 60];

const ChordBackground: React.FC<Props> = ({ opacity = 1 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>();
  const mouseRef = useRef({ x: -999, y: -999 });
  const isTouchRef = useRef(false);

  useEffect(() => {
    isTouchRef.current = window.matchMedia('(pointer: coarse)').matches;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let t = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const onMouse = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    if (!isTouchRef.current) window.addEventListener('mousemove', onMouse, { passive: true });

    const bezierPoint = (p0: number, p1: number, p2: number, p3: number, u: number) => {
      const v = 1 - u;
      return v*v*v*p0 + 3*v*v*u*p1 + 3*v*u*u*p2 + u*u*u*p3;
    };

    const draw = () => {
      t += 0.0045;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      // Keep the network visually present beside the hero copy instead of hiding beneath it.
      const desktop = W > 860;
      const cx = W * (desktop ? 0.72 : 0.55);
      const cy = H * 0.50;
      const r = Math.min(W * (desktop ? 0.42 : 0.72), H * 0.33);

      const nodes = DOMAIN_DEG.map((deg, i) => {
        const rad = deg * Math.PI / 180;
        return {
          x: cx + Math.cos(rad) * r,
          y: cy + Math.sin(rad) * r,
          colorRgb: DOMAINS[i].colorRgb,
        };
      });

      // Outer hex establishes the six-domain system immediately.
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const b = nodes[(i + 1) % nodes.length];
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(${a.colorRgb},${0.42 * opacity})`);
        grad.addColorStop(1, `rgba(${b.colorRgb},${0.42 * opacity})`);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      // Every domain is connected to every other domain. Each chord carries a moving
      // pulse in both directions, making the relationships read as reciprocal/flowing.
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const phase = t + i * 0.72 + j * 0.41;
          const alpha = (0.18 + 0.055 * Math.sin(phase)) * opacity;
          const pull = 0.36;
          const cp1x = a.x + (cx - a.x) * pull;
          const cp1y = a.y + (cy - a.y) * pull;
          const cp2x = b.x + (cx - b.x) * pull;
          const cp2y = b.y + (cy - b.y) * pull;

          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, `rgba(${a.colorRgb},${alpha})`);
          grad.addColorStop(0.5, `rgba(96,165,250,${alpha * 0.72})`);
          grad.addColorStop(1, `rgba(${b.colorRgb},${alpha})`);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, b.x, b.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.35;
          ctx.stroke();

          // Two small travelling signals, one in each direction.
          [((t * 0.17 + i * 0.09 + j * 0.035) % 1), 1 - ((t * 0.13 + i * 0.05 + j * 0.08) % 1)].forEach((u, k) => {
            const px = bezierPoint(a.x, cp1x, cp2x, b.x, u);
            const py = bezierPoint(a.y, cp1y, cp2y, b.y, u);
            ctx.beginPath();
            ctx.arc(px, py, 2.1, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${k === 0 ? a.colorRgb : b.colorRgb},${0.68 * opacity})`;
            ctx.fill();
          });
        }
      }

      // Larger, stronger domain nodes.
      nodes.forEach((n, i) => {
        const pulse = 0.5 + Math.sin(t * 1.45 + i * 1.07) * 0.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 15 + pulse * 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.colorRgb},${(0.09 + pulse * 0.045) * opacity})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.colorRgb},${0.9 * opacity})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.72 * opacity})`;
        ctx.fill();
      });

      // Subtle center hub reinforces one holistic system without becoming a seventh domain.
      ctx.beginPath();
      ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96,165,250,${0.42 * opacity})`;
      ctx.fill();

      if (!isTouchRef.current && mouseRef.current.x > 0) {
        const mx = mouseRef.current.x, my = mouseRef.current.y;
        const hexR = 56;
        const rot = t * 0.25;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i + rot;
          const px = mx + Math.cos(a) * hexR;
          const py = my + Math.sin(a) * hexR;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(96,165,250,${0.14 * opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      ro.disconnect();
      if (!isTouchRef.current) window.removeEventListener('mousemove', onMouse);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [opacity]);

  return (
    <canvas ref={canvasRef} style={{
      position: 'absolute', inset: 0,
      width: '100%', height: '100%',
      pointerEvents: 'none', zIndex: 0,
    }} />
  );
};

export default ChordBackground;
