'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  name: string;
  value: number;
  color: string;
}

export default function DonutChart3D({ data }: { data: DataPoint[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const size = 300;
  const radius = 100;
  const innerRadius = 58;
  const cx = size / 2;
  const cy = size / 2;

  let cumulativeAngle = -90;

  const segments = data.map((d, i) => {
    const angle = (d.value / total) * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle = endAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);
    const x3 = cx + innerRadius * Math.cos(endRad);
    const y3 = cy + innerRadius * Math.sin(endRad);
    const x4 = cx + innerRadius * Math.cos(startRad);
    const y4 = cy + innerRadius * Math.sin(startRad);

    const largeArc = angle > 180 ? 1 : 0;

    const path = `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`;

    const midAngle = (startAngle + endAngle) / 2;
    const midRad = (midAngle * Math.PI) / 180;
    const labelX = cx + (radius + 20) * Math.cos(midRad);
    const labelY = cy + (radius + 20) * Math.sin(midRad);

    const pct = Math.round((d.value / total) * 100);

    return { path, color: d.color, name: d.name, value: d.value, pct, labelX, labelY, midAngle, index: i };
  });

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
          <defs>
            {segments.map((s, i) => (
              <linearGradient key={i} id={`donut-grad-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={s.color} stopOpacity={1} />
                <stop offset="100%" stopColor={s.color} stopOpacity={0.5} />
              </linearGradient>
            ))}
            <filter id="donut-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.5" />
            </filter>
          </defs>

          {segments.map((s, i) => {
            const isHovered = hovered === i;
            const lift = isHovered ? 5 : 0;
            const midRad = (s.midAngle * Math.PI) / 180;
            const tx = lift * Math.cos(midRad);
            const ty = lift * Math.sin(midRad);

            return (
              <motion.g
                key={i}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: 'easeOut' }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer', transformOrigin: `${cx}px ${cy}px` }}
              >
                <path
                  d={s.path}
                  fill={`url(#donut-grad-${i})`}
                  stroke="#0f172a"
                  strokeWidth={2}
                  filter="url(#donut-shadow)"
                  style={{
                    transform: `translate(${tx}px, ${ty}px)`,
                    transition: 'transform 0.2s ease-out',
                    filter: isHovered ? 'brightness(1.25)' : 'none',
                  }}
                />
                {s.pct >= 5 && (
                  <text
                    x={s.labelX + tx}
                    y={s.labelY + ty}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-200 text-xs font-bold"
                    style={{ pointerEvents: 'none' }}
                  >
                    {s.pct}%
                  </text>
                )}
              </motion.g>
            );
          })}

          <text x={cx} y={cy - 6} textAnchor="middle" className="fill-white text-xl font-bold">
            {total.toLocaleString()}
          </text>
          <text x={cx} y={cy + 12} textAnchor="middle" className="fill-slate-400 text-[10px] uppercase tracking-wider">
            Total Files
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full max-w-xs">
        {segments.map((s) => (
          <div
            key={s.index}
            className="flex items-center gap-2 cursor-pointer transition-opacity"
            style={{ opacity: hovered !== null && hovered !== s.index ? 0.35 : 1 }}
            onMouseEnter={() => setHovered(s.index)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: s.color }} />
            <span className="text-xs text-slate-700 dark:text-slate-300 font-medium truncate">{s.name}</span>
            <span className="text-xs text-slate-500 dark:text-slate-500 ml-auto font-mono flex-shrink-0">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
