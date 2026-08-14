import React, { useEffect, useRef } from 'react';

interface Props {
  colorRgb?: string;
  opacity?: number;
}

interface Cell {
  x: number; y: number;
  size: number;
  phase: number;
  speed: number;
  active: boolean;
  alpha: number;
  targetAlpha: number;
}

const HexBackground: React.FC<Props> = ({ colorRgb = '59,130,246', opacity = 1 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>();
  const cellsRef = useRef<Cell[]>([]);
  const mouseRef = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;

    const HEX_SIZE = 38;
    const HEX_H = HEX_SIZE * Math.sqrt(3);
    const COL_W = HEX_SIZE * 1.5;

    const hexPath = (x: number, y: number, s: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 180) * (60 * i - 30);
        const px = x + s * Math.cos(angle);
        const py = y + s * Math.sin(angle);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const buildGrid = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const cols = Math.ceil(canvas.width / COL_W) + 2;
      const rows = Math.ceil(canvas.height / HEX_H) + 2;
      cellsRef.current = [];
      for (let col = -1; col < cols; col++) {
        for (let row = -1; row < rows; row++) {
          const x = col * COL_W;
          const y = row * HEX_H + (col % 2 === 0 ? 0 : HEX_H / 2);
          cellsRef.current.push({
            x, y,
            size: HEX_SIZE - 2,
            phase: Math.random() * Math.PI * 2,
            speed: 0.003 + Math.random() * 0.006,
            active: Math.random() < 0.06,
            alpha: 0,
            targetAlpha: 0,
          });
        }
      }
    };

    const ro = new ResizeObserver(buildGrid);
    ro.observe(canvas);
    buildGrid();

    const onMouse = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    window.addEventListener('mousemove', onMouse);

    let frame = 0;
    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      cellsRef.current.forEach(cell => {
        cell.phase += cell.speed;

        // Mouse proximity activation
        const dx = cell.x - mouseRef.current.x;
        const dy = cell.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const nearMouse = dist < 120;

        // Random activation flicker
        if (frame % 180 === 0 && Math.random() < 0.02) {
          cell.active = !cell.active;
        }

        cell.targetAlpha = nearMouse
          ? 0.18 + (1 - dist / 120) * 0.25
          : cell.active ? 0.04 + Math.sin(cell.phase) * 0.03 : 0.018;

        cell.alpha += (cell.targetAlpha - cell.alpha) * 0.06;

        const a = cell.alpha * opacity;
        if (a < 0.004) return;

        // Hex fill
        hexPath(cell.x, cell.y, cell.size);
        ctx.fillStyle = `rgba(${colorRgb},${a})`;
        ctx.fill();

        // Hex stroke — slightly brighter
        hexPath(cell.x, cell.y, cell.size);
        ctx.strokeStyle = `rgba(${colorRgb},${a * 2.5})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();

        // Center dot on active cells
        if (cell.active || nearMouse) {
          ctx.beginPath();
          ctx.arc(cell.x, cell.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${colorRgb},${a * 4})`;
          ctx.fill();
        }
      });

      // Connection lines between nearby active cells
      const active = cellsRef.current.filter(c => c.alpha > 0.05);
      for (let i = 0; i < active.length; i++) {
        for (let j = i + 1; j < active.length; j++) {
          const dx = active[i].x - active[j].x;
          const dy = active[i].y - active[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < HEX_SIZE * 2.2) {
            ctx.beginPath();
            ctx.moveTo(active[i].x, active[i].y);
            ctx.lineTo(active[j].x, active[j].y);
            ctx.strokeStyle = `rgba(${colorRgb},${Math.min(active[i].alpha, active[j].alpha) * 1.5 * opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      ro.disconnect();
      window.removeEventListener('mousemove', onMouse);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [colorRgb, opacity]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
    />
  );
};

export default HexBackground;
