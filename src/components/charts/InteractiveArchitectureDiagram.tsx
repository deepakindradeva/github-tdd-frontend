'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Layer {
  name: string;
  file_count: number;
  dirs: string[];
}

const LAYER_COLORS: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  Frontend: { bg: '#1e3a5f', border: '#3b82f6', text: '#93c5fd', glow: 'rgba(59,130,246,0.3)' },
  Backend: { bg: '#3b1e5f', border: '#8b5cf6', text: '#c4b5fd', glow: 'rgba(139,92,246,0.3)' },
  'Data Layer': { bg: '#0f3d3d', border: '#06b6d4', text: '#67e8f9', glow: 'rgba(6,182,212,0.3)' },
  Infrastructure: { bg: '#3d2f0f', border: '#f59e0b', text: '#fcd34d', glow: 'rgba(245,158,11,0.3)' },
  Testing: { bg: '#0f3d24', border: '#10b981', text: '#6ee7b7', glow: 'rgba(16,185,129,0.3)' },
  Configuration: { bg: '#3d0f2a', border: '#ec4899', text: '#f9a8d4', glow: 'rgba(236,72,153,0.3)' },
};

export default function InteractiveArchitectureDiagram({ layers }: { layers: Layer[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3">
        {layers.map((layer, i) => {
          const colors = LAYER_COLORS[layer.name] || { bg: '#1e293b', border: '#64748b', text: '#94a3b8', glow: 'rgba(100,116,139,0.2)' };
          const isHovered = hovered === i;
          const isExpanded = expanded === i;
          const maxFiles = Math.max(...layers.map((l) => l.file_count));
          const barWidth = (layer.file_count / maxFiles) * 100;

          return (
            <motion.div
              key={layer.name}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setExpanded(isExpanded ? null : i)}
              className="relative cursor-pointer rounded-2xl border-2 p-5 transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${colors.bg}, #0f172a)`,
                borderColor: isHovered || isExpanded ? colors.border : '#334155',
                boxShadow: isHovered || isExpanded
                  ? `0 8px 30px ${colors.glow}, 0 0 0 1px ${colors.border}`
                  : '0 4px 20px rgba(0,0,0,0.3)',
                transform: isHovered ? 'translateY(-2px) scale(1.01)' : 'translateY(0) scale(1)',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${colors.border}, ${colors.border}80)`,
                      boxShadow: `0 4px 12px ${colors.glow}`,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-base font-bold" style={{ color: colors.text }}>{layer.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{layer.file_count} files</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 rounded-full bg-slate-200 dark:bg-slate-700/50 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${barWidth}%` }}
                      transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${colors.border}, ${colors.text})` }}
                    />
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: isExpanded ? 'auto' : 0,
                  opacity: isExpanded ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-200 dark:border-slate-700/50">
                  {layer.dirs.map((dir) => (
                    <div key={dir} className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 rounded-lg bg-slate-100 dark:bg-slate-800/40 px-3 py-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: colors.border }} />
                      {dir}
                    </div>
                  ))}
                </div>
              </motion.div>

              {!isExpanded && (
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                  {layer.dirs.length} directories · Click to expand
                </p>
              )}
            </motion.div>
          );
        })}
      </div>
      <p className="text-center text-xs text-slate-500 mt-4">Click a layer to expand directories · Hover for glow effect</p>
    </div>
  );
}
