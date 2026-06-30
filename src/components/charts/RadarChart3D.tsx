'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ScoreItem {
  label: string;
  value: number;
  color: string;
}

export default function RadarChart3D({ scores, overall }: { scores: ScoreItem[]; overall: number }) {
  const [hovered, setHovered] = useState<number | null>(null);

  const size = 360;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 120;
  const levels = [0.2, 0.4, 0.6, 0.8, 1.0];
  const n = scores.length;
  const angleStep = (Math.PI * 2) / n;

  const pointAt = (angle: number, radius: number) => ({
    x: cx + radius * Math.cos(angle - Math.PI / 2),
    y: cy + radius * Math.sin(angle - Math.PI / 2),
  });

  const dataPoints = scores.map((s, i) => {
    const angle = i * angleStep;
    const radius = (s.value / 100) * maxRadius;
    return { ...pointAt(angle, radius), score: s, angle };
  });

  const dataPath = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  const overallColor = overall >= 70 ? '#10b981' : overall >= 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex flex-col lg:flex-row items-center gap-6 w-full">
      <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <defs>
            <radialGradient id="radar-fill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0.1} />
            </radialGradient>
            <filter id="radar-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.4" />
            </filter>
            <filter id="radar-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Grid rings (pentagons) */}
          {levels.map((level, li) => {
            const r = level * maxRadius;
            const points = scores.map((_, i) => {
              const angle = i * angleStep;
              const p = pointAt(angle, r);
              return `${p.x},${p.y}`;
            }).join(' ');
            return (
              <polygon
                key={li}
                points={points}
                fill="none"
                stroke="#334155"
                strokeWidth={0.5}
                strokeDasharray={li === levels.length - 1 ? '0' : '3 4'}
                opacity={0.4}
              />
            );
          })}

          {/* Axis lines */}
          {scores.map((_, i) => {
            const angle = i * angleStep;
            const p = pointAt(angle, maxRadius);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={p.x}
                y2={p.y}
                stroke="#334155"
                strokeWidth={0.5}
                strokeDasharray="2 4"
                opacity={0.3}
              />
            );
          })}

          {/* Data polygon */}
          <motion.polygon
            points={dataPoints.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="url(#radar-fill)"
            stroke="#3b82f6"
            strokeWidth={2}
            filter="url(#radar-shadow)"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'backOut' }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />

          {/* Data points */}
          {dataPoints.map((p, i) => {
            const isHovered = hovered === i;
            return (
              <motion.g
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer' }}
              >
                {isHovered && (
                  <circle cx={p.x} cy={p.y} r={12} fill={p.score.color} opacity={0.2} />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isHovered ? 7 : 5}
                  fill={p.score.color}
                  stroke="#0f172a"
                  strokeWidth={2}
                  filter={isHovered ? 'url(#radar-glow)' : undefined}
                  style={{ transition: 'r 0.2s, filter 0.2s' }}
                />
                <circle cx={p.x - 1.5} cy={p.y - 1.5} r={2} fill="white" opacity={0.4} style={{ pointerEvents: 'none' }} />
              </motion.g>
            );
          })}

          {/* Labels */}
          {scores.map((s, i) => {
            const angle = i * angleStep;
            const labelP = pointAt(angle, maxRadius + 28);
            const isHovered = hovered === i;
            return (
              <g key={`label-${i}`} style={{ pointerEvents: 'none' }}>
                <text
                  x={labelP.x}
                  y={labelP.y - 4}
                  textAnchor="middle"
                  className={`text-[10px] font-bold transition-all ${isHovered ? 'fill-white' : 'fill-slate-400'}`}
                  style={{ opacity: hovered !== null && !isHovered ? 0.4 : 1 }}
                >
                  {s.label}
                </text>
                <text
                  x={labelP.x}
                  y={labelP.y + 8}
                  textAnchor="middle"
                  className={`text-[10px] font-mono transition-all ${isHovered ? 'fill-white' : 'fill-slate-500'}`}
                  style={{ opacity: hovered !== null && !isHovered ? 0.3 : 1 }}
                >
                  {s.value}/100
                </text>
              </g>
            );
          })}

          {/* Center overall score */}
          <circle cx={cx} cy={cy} r={32} fill="#0f172a" stroke="#334155" strokeWidth={1} filter="url(#radar-shadow)" />
          <text x={cx} y={cy - 2} textAnchor="middle" className="fill-white text-xl font-bold">
            {overall}
          </text>
          <text x={cx} y={cy + 12} textAnchor="middle" className="fill-slate-400 text-[8px] uppercase tracking-wider">
            Overall
          </text>
        </svg>
      </div>

      {/* Score breakdown list */}
      <div className="flex flex-col gap-2 w-full max-w-xs">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${overallColor}, ${overallColor}80)`, boxShadow: `0 4px 12px ${overallColor}40` }}
          >
            {overall}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">Health Score</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {overall >= 70 ? 'Excellent' : overall >= 40 ? 'Fair' : 'Needs Attention'}
            </p>
          </div>
        </div>
        {scores.map((s, i) => (
          <div
            key={s.label}
            className="flex items-center gap-3 cursor-pointer transition-all rounded-lg px-2 py-1.5"
            style={{
              background: hovered === i ? `${s.color}15` : 'transparent',
              opacity: hovered !== null && hovered !== i ? 0.5 : 1,
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: s.color, boxShadow: `0 0 6px ${s.color}80` }} />
            <span className="text-xs text-slate-700 dark:text-slate-300 font-medium flex-1">{s.label}</span>
            <div className="w-20 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700/50 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${s.value}%` }}
                transition={{ delay: i * 0.08 + 0.3, duration: 0.6 }}
                className="h-full rounded-full"
                style={{ background: s.color }}
              />
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-8 text-right">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
