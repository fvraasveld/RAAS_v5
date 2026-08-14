import React from 'react';

interface Props { size?: number; }

const RaasLogo: React.FC<Props> = ({ size = 36 }) => {
  const cx = size / 2;
  const cy = size / 2;
  // Pull the hexagon inward so the left/right vertices clearly frame the wordmark
  // instead of visually touching it.
  const r = size * 0.42;
  const angles = [0, 60, 120, 180, 240, 300].map(d => d * Math.PI / 180);
  const pts = angles.map(a => [cx + Math.cos(a) * r, cy + Math.sin(a) * r]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" aria-label="RAAS">
      {/* Quiet monochrome connective frame */}
      {pts.map(([x1, y1], i) => {
        const [x2, y2] = pts[(i + 1) % 6];
        return (
          <line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="currentColor"
            strokeWidth={Math.max(0.9, size * 0.032)}
            strokeOpacity="0.28"
            strokeLinecap="round"
          />
        );
      })}

      {/* Larger corner nodes make the system mark recognizable at navbar size */}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={size * 0.065} fill="currentColor" />
      ))}

      {/* Wordmark deliberately smaller than before to preserve negative space */}
      <text
        x={cx}
        y={cy + size * 0.073}
        textAnchor="middle"
        fontFamily="Sora, sans-serif"
        fontWeight="700"
        fontSize={size * 0.225}
        letterSpacing="0.075em"
        fill="currentColor"
      >RAAS</text>
    </svg>
  );
};

export default RaasLogo;
