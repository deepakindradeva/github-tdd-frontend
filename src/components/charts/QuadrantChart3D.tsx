'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, FileSpreadsheet, Settings, FileCode, Box } from 'lucide-react';

interface Props {
  sourceFiles: number;
  testFiles: number;
  configFiles: number;
  docFiles: number;
  assetFiles: number;
  totalFiles: number;
}

interface Point {
  label: string;
  icon: React.ElementType;
  x: number;
  y: number;
  count: number;
  color: string;
  glow: string;
  quadrant: string;
}

export default function QuadrantChart3D({
  sourceFiles,
  testFiles,
  configFiles,
  docFiles,
  assetFiles,
  totalFiles,
}: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  const points: Point[] = [
    { label: 'Source', icon: Code2, x: 0.8, y: 0.8, count: sourceFiles, color: '#3b82f6', glow: 'rgba(59,130,246,0.4)', quadrant: 'Core source' },
    { label: 'Tests', icon: FileSpreadsheet, x: 0.6, y: 0.6, count: testFiles, color: '#10b981', glow: 'rgba(16,185,129,0.4)', quadrant: 'Tests & Docs' },
    { label: 'Config', icon: Settings, x: 0.5, y: 0.5, count: configFiles, color: '#f59e0b', glow: 'rgba(245,158,11,0.4)', quadrant: 'Configuration' },
    { label: 'Docs', icon: FileCode, x: 0.4, y: 0.4, count: docFiles, color: '#a855f7', glow: 'rgba(168,85,247,0.4)', quadrant: 'Tests & Docs' },
    { label: 'Assets', icon: Box, x: 0.2, y: 0.2, count: assetFiles, color: '#ec4899', glow: 'rgba(236,72,153,0.4)', quadrant: 'Assets' },
  ];

  const size = 440;
  const padding = 60;
  const plotSize = size - padding * 2;

  const toX = (v: number) => padding + v * plotSize;
  const toY = (v: number) => padding + (1 - v) * plotSize;

  const quadrants = [
    { label: 'Core source', x: padding + plotSize * 0.5, y: padding, w: plotSize * 0.5, h: plotSize * 0.5, color: 'rgba(59,130,246,0.06)', border: 'rgba(59,130,246,0.15)' },
    { label: 'Configuration', x: padding, y: padding, w: plotSize * 0.5, h: plotSize * 0.5, color: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.15)' },
    { label: 'Assets', x: padding, y: padding + plotSize * 0.5, w: plotSize * 0.5, h: plotSize * 0.5, color: 'rgba(236,72,153,0.06)', border: 'rgba(236,72,153,0.15)' },
    { label: 'Tests & Docs', x: padding + plotSize * 0.5, y: padding + plotSize * 0.5, w: plotSize * 0.5, h: plotSize * 0.5, color: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.15)' },
  ];

  return (
    <div className="flex flex-col items-center gap-4">
      <svg width={size} height={size} className="max-w-full">
        <defs>
          <filter id="quad-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.5" />
          </filter>
          <filter id="quad-glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="quad-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* Plot background */}
        <rect x={padding} y={padding} width={plotSize} height={plotSize} rx={12} fill="url(#quad-bg)" stroke="#334155" strokeWidth={1} />

        {/* Quadrant fills */}
        {quadrants.map((q, i) => (
          <motion.rect
            key={i}
            x={q.x}
            y={q.y}
            width={q.w}
            height={q.h}
            fill={q.color}
            stroke={q.border}
            strokeWidth={1}
            strokeDasharray="4 4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          />
        ))}

        {/* Quadrant labels */}
        {quadrants.map((q, i) => (
          <text
            key={`label-${i}`}
            x={q.x + q.w / 2}
            y={q.y + 20}
            textAnchor="middle"
            className="fill-slate-500 text-xs font-semibold uppercase tracking-wider"
            style={{ pointerEvents: 'none' }}
          >
            {q.label}
          </text>
        ))}

        {/* Axes */}
        <line x1={padding} y1={padding + plotSize / 2} x2={padding + plotSize} y2={padding + plotSize / 2} stroke="#334155" strokeWidth={1} strokeDasharray="2 4" />
        <line x1={padding + plotSize / 2} y1={padding} x2={padding + plotSize / 2} y2={padding + plotSize} stroke="#334155" strokeWidth={1} strokeDasharray="2 4" />

        {/* Axis labels */}
        <text x={padding + plotSize / 2} y={size - 15} textAnchor="middle" className="fill-slate-400 text-xs font-medium">
          ← Low Complexity · High Complexity →
        </text>
        <text x={20} y={padding + plotSize / 2} textAnchor="middle" className="fill-slate-400 text-xs font-medium" transform={`rotate(-90, 20, ${padding + plotSize / 2})`}>
          ← Low Priority · High Priority →
        </text>

        {/* Data points */}
        {points.map((p, i) => {
          const cx = toX(p.x);
          const cy = toY(p.y);
          const isHovered = hovered === p.label;
          const pct = Math.round((p.count / Math.max(totalFiles, 1)) * 100);
          const radius = 14 + (p.count / Math.max(totalFiles, 1)) * 20;

          return (
            <motion.g
              key={p.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: 'backOut' }}
              onMouseEnter={() => setHovered(p.label)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Glow ring */}
              {(isHovered) && (
                <circle cx={cx} cy={cy} r={radius + 10} fill={p.color} opacity={0.15} />
              )}

              {/* Shadow circle (3D depth) */}
              <ellipse cx={cx} cy={cy + 4} rx={radius} ry={radius * 0.7} fill="#000" opacity={0.3} filter="blur(4px)" />

              {/* Main bubble */}
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill={p.color}
                stroke="#0f172a"
                strokeWidth={2}
                filter="url(#quad-shadow)"
                style={{
                  transition: 'all 0.2s ease-out',
                  filter: isHovered ? 'url(#quad-glow) brightness(1.2)' : 'url(#quad-shadow)',
                }}
              />

              {/* Gloss highlight (3D effect) */}
              <ellipse
                cx={cx - radius * 0.3}
                cy={cy - radius * 0.35}
                rx={radius * 0.5}
                ry={radius * 0.3}
                fill="white"
                opacity={0.35}
                style={{ pointerEvents: 'none' }}
              />

              {/* Icon */}
              <p.icon
                className="text-white"
                style={{
                  position: 'absolute',
                  width: isHovered ? 22 : 18,
                  height: isHovered ? 22 : 18,
                  transition: 'all 0.2s',
                }}
              />

              {/* Label */}
              <text
                x={cx}
                y={cy + radius + 16}
                textAnchor="middle"
                className="fill-slate-300 text-xs font-bold"
                style={{ pointerEvents: 'none', opacity: isHovered ? 1 : 0.7 }}
              >
                {p.label}
              </text>

              {/* Hover tooltip */}
              {isHovered && (
                <motion.g
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <rect
                    x={cx - 45}
                    y={cy - radius - 38}
                    width={90}
                    height={28}
                    rx={8}
                    fill="#1e293b"
                    stroke={p.color}
                    strokeWidth={1}
                    filter="url(#quad-shadow)"
                  />
                  <text x={cx} y={cy - radius - 20} textAnchor="middle" className="fill-white text-xs font-bold">
                    {p.count} files · {pct}%
                  </text>
                </motion.g>
              )}
            </motion.g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-3 max-w-md">
        {points.map((p) => (
          <div
            key={p.label}
            className="flex items-center gap-2 cursor-pointer transition-opacity"
            style={{ opacity: hovered !== null && hovered !== p.label ? 0.4 : 1 }}
            onMouseEnter={() => setHovered(p.label)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="w-3 h-3 rounded-full" style={{ background: p.color, boxShadow: `0 0 8px ${p.glow}` }} />
            <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">{p.label}</span>
            <span className="text-xs text-slate-500 dark:text-slate-500 font-mono">{p.count}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500">Bubble size = file count · Hover for details</p>
    </div>
  );
}
