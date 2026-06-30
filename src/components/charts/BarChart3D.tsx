'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface LangData {
  lang: string;
  count: number;
}

const COLORS = [
  { fill: '#3b82f6', dark: '#1e3a8a', glow: 'rgba(59,130,246,0.5)' },
  { fill: '#a855f7', dark: '#581c87', glow: 'rgba(168,85,247,0.5)' },
  { fill: '#10b981', dark: '#064e3b', glow: 'rgba(16,185,129,0.5)' },
  { fill: '#f59e0b', dark: '#78350f', glow: 'rgba(245,158,11,0.5)' },
  { fill: '#ec4899', dark: '#831843', glow: 'rgba(236,72,153,0.5)' },
  { fill: '#06b6d4', dark: '#164e63', glow: 'rgba(6,182,212,0.5)' },
  { fill: '#6366f1', dark: '#312e81', glow: 'rgba(99,102,241,0.5)' },
  { fill: '#f43f5e', dark: '#881337', glow: 'rgba(244,63,94,0.5)' },
];

export default function BarChart3D({ languages, totalFiles }: { languages: LangData[]; totalFiles: number }) {
  const [hovered, setHovered] = useState<number | null>(null);

  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 120;
  const innerRadius = 35;

  const maxCount = Math.max(...languages.map((l) => l.count), 1);
  const langs = languages.slice(0, 8);
  const angleStep = (Math.PI * 2) / langs.length;

  const slices = langs.map((lang, i) => {
    const startAngle = i * angleStep - Math.PI / 2;
    const endAngle = (i + 1) * angleStep - Math.PI / 2;
    const ratio = lang.count / maxCount;
    const outerRadius = innerRadius + ratio * (maxRadius - innerRadius);
    const pct = Math.round((lang.count / totalFiles) * 100);
    const colors = COLORS[i % COLORS.length];

    const midAngle = (startAngle + endAngle) / 2;

    const x1 = cx + innerRadius * Math.cos(startAngle);
    const y1 = cy + innerRadius * Math.sin(startAngle);
    const x2 = cx + outerRadius * Math.cos(startAngle);
    const y2 = cy + outerRadius * Math.sin(startAngle);
    const x3 = cx + outerRadius * Math.cos(endAngle);
    const y3 = cy + outerRadius * Math.sin(endAngle);
    const x4 = cx + innerRadius * Math.cos(endAngle);
    const y4 = cy + innerRadius * Math.sin(endAngle);

    const largeArc = angleStep > Math.PI ? 1 : 0;

    const path = `M ${x1} ${y1} L ${x2} ${y2} A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x3} ${y3} L ${x4} ${y4} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x1} ${y1} Z`;

    const labelX = cx + (outerRadius + 18) * Math.cos(midAngle);
    const labelY = cy + (outerRadius + 18) * Math.sin(midAngle);

    return { path, colors, name: lang.lang, pct, count: lang.count, labelX, labelY, midAngle, index: i, outerRadius };
  });

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <defs>
            {slices.map((s, i) => (
              <radialGradient key={i} id={`radial-grad-${i}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={s.colors.fill} stopOpacity={1} />
                <stop offset="100%" stopColor={s.colors.dark} stopOpacity={0.8} />
              </radialGradient>
            ))}
            <filter id="radial-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.5" />
            </filter>
            <filter id="radial-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Grid rings */}
          {[0.33, 0.66, 1].map((r, i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={innerRadius + r * (maxRadius - innerRadius)}
              fill="none"
              stroke="#334155"
              strokeWidth={0.5}
              strokeDasharray="3 4"
              opacity={0.4}
            />
          ))}

          {/* Slices */}
          {slices.map((s, i) => {
            const isHovered = hovered === i;
            const lift = isHovered ? 4 : 0;
            const tx = lift * Math.cos(s.midAngle);
            const ty = lift * Math.sin(s.midAngle);

            return (
              <motion.g
                key={i}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: 'backOut' }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer', transformOrigin: `${cx}px ${cy}px` }}
              >
                <path
                  d={s.path}
                  fill={`url(#radial-grad-${i})`}
                  stroke="#0f172a"
                  strokeWidth={2}
                  filter={isHovered ? 'url(#radial-glow)' : 'url(#radial-shadow)'}
                  style={{
                    transform: `translate(${tx}px, ${ty}px)`,
                    transition: 'transform 0.2s ease-out, filter 0.2s',
                    filter: isHovered ? 'brightness(1.25)' : 'none',
                  }}
                />
                {/* Gloss highlight on each slice */}
                <path
                  d={s.path}
                  fill="white"
                  opacity={isHovered ? 0.12 : 0.06}
                  style={{ transform: `translate(${tx}px, ${ty}px)`, pointerEvents: 'none' }}
                />
              </motion.g>
            );
          })}

          {/* Center circle */}
          <circle cx={cx} cy={cy} r={innerRadius - 2} fill="#0f172a" stroke="#334155" strokeWidth={1} />
          {hovered !== null ? (
            <>
              <text x={cx} y={cy - 8} textAnchor="middle" className="fill-white text-lg font-bold">
                {slices[hovered].count.toLocaleString()}
              </text>
              <text x={cx} y={cy + 8} textAnchor="middle" className="fill-slate-400 text-[10px] uppercase tracking-wider">
                {slices[hovered].name}
              </text>
              <text x={cx} y={cy + 22} textAnchor="middle" className="fill-blue-400 text-xs font-bold">
                {slices[hovered].pct}%
              </text>
            </>
          ) : (
            <>
              <text x={cx} y={cy - 4} textAnchor="middle" className="fill-white text-base font-bold">
                {langs.length}
              </text>
              <text x={cx} y={cy + 12} textAnchor="middle" className="fill-slate-400 text-[10px] uppercase tracking-wider">
                Languages
              </text>
            </>
          )}

          {/* Labels outside slices */}
          {slices.map((s, i) => {
            const isHovered = hovered === i;
            return (
              <text
                key={`label-${i}`}
                x={s.labelX}
                y={s.labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                className={`text-[10px] font-bold transition-opacity ${isHovered ? 'fill-white' : 'fill-slate-400'}`}
                style={{ pointerEvents: 'none', opacity: hovered !== null && !isHovered ? 0.3 : 1 }}
              >
                {s.name.length > 8 ? s.name.slice(0, 7) + '…' : s.name}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-2 mt-2 max-w-xs">
        {slices.map((s) => (
          <div
            key={s.index}
            className="flex items-center gap-1.5 cursor-pointer transition-opacity"
            style={{ opacity: hovered !== null && hovered !== s.index ? 0.35 : 1 }}
            onMouseEnter={() => setHovered(s.index)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: s.colors.fill, boxShadow: `0 0 6px ${s.colors.glow}` }} />
            <span className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">{s.name}</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-500 font-mono">{s.pct}%</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-2">Hover slices for details · Length = file count</p>
    </div>
  );
}
