'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Node {
  id: string;
  label: string;
  group: string;
}

interface Edge {
  from: string;
  to: string;
}

interface Props {
  nodes: Node[];
  edges: Edge[];
}

const GROUP_COLORS: Record<string, string> = {
  Frontend: '#3b82f6',
  Backend: '#8b5cf6',
  'Data Layer': '#06b6d4',
  Infrastructure: '#f59e0b',
  Testing: '#10b981',
  Configuration: '#ec4899',
  Core: '#3b82f6',
  default: '#64748b',
};

export default function InteractiveForceGraph({ nodes, edges }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const width = 700;
  const height = 420;
  const cx = width / 2;
  const cy = height / 2;

  const positions = React.useMemo(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    const groups = Array.from(new Set(nodes.map((n) => n.group)));

    if (groups.length <= 1) {
      const radius = 140;
      nodes.forEach((n, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        pos[n.id] = { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
      });
    } else {
      const groupRadius = 160;
      groups.forEach((g, gi) => {
        const gAngle = (gi / groups.length) * Math.PI * 2 - Math.PI / 2;
        const gx = cx + groupRadius * Math.cos(gAngle);
        const gy = cy + groupRadius * Math.sin(gAngle);
        const groupNodes = nodes.filter((n) => n.group === g);
        groupNodes.forEach((n, ni) => {
          const nAngle = (ni / Math.max(groupNodes.length, 1)) * Math.PI * 2;
          const nRadius = groupNodes.length > 1 ? 50 : 0;
          pos[n.id] = {
            x: gx + nRadius * Math.cos(nAngle),
            y: gy + nRadius * Math.sin(nAngle),
          };
        });
      });
    }
    return pos;
  }, [nodes, edges, cx, cy]);

  const connectedNodes = React.useMemo(() => {
    if (!hovered && !selected) return null;
    const target = hovered || selected;
    const connected = new Set<string>([target!]);
    edges.forEach((e) => {
      if (e.from === target) connected.add(e.to);
      if (e.to === target) connected.add(e.from);
    });
    return connected;
  }, [hovered, selected, edges]);

  return (
    <div className="w-full overflow-x-auto">
      <svg width={width} height={height} className="mx-auto" style={{ maxWidth: '100%' }}>
        <defs>
          <filter id="node-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.5" />
          </filter>
          <filter id="edge-glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {edges.map((e, i) => {
          const from = positions[e.from];
          const to = positions[e.to];
          if (!from || !to) return null;
          const isActive = connectedNodes && (connectedNodes.has(e.from) || connectedNodes.has(e.to));
          const isDimmed = connectedNodes && !isActive;

          return (
            <motion.line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isActive ? '#3b82f6' : '#334155'}
              strokeWidth={isActive ? 2 : 1}
              strokeOpacity={isDimmed ? 0.15 : isActive ? 0.6 : 0.3}
              filter={isActive ? 'url(#edge-glow)' : undefined}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: i * 0.02, duration: 0.5 }}
            />
          );
        })}

        {nodes.map((n, i) => {
          const pos = positions[n.id];
          if (!pos) return null;
          const color = GROUP_COLORS[n.group] || GROUP_COLORS.default;
          const isActive = connectedNodes?.has(n.id);
          const isDimmed = connectedNodes && !isActive;
          const isHovered = hovered === n.id;
          const isSelected = selected === n.id;

          return (
            <motion.g
              key={n.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: isDimmed ? 0.3 : 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.4, ease: 'backOut' }}
              onMouseEnter={() => setHovered(n.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setSelected(isSelected ? null : n.id)}
              style={{ cursor: 'pointer' }}
            >
              {(isHovered || isSelected) && (
                <circle cx={pos.x} cy={pos.y} r={28} fill={color} opacity={0.15} />
              )}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isHovered || isSelected ? 20 : 16}
                fill={color}
                stroke="#0f172a"
                strokeWidth={2}
                filter="url(#node-shadow)"
                style={{ transition: 'r 0.2s ease-out' }}
              />
              <circle
                cx={pos.x - 4}
                cy={pos.y - 4}
                r={isHovered || isSelected ? 7 : 5}
                fill="white"
                opacity={0.3}
                style={{ transition: 'r 0.2s ease-out' }}
              />
              <text
                x={pos.x}
                y={pos.y + 34}
                textAnchor="middle"
                className="fill-slate-300 text-xs font-medium"
                style={{ pointerEvents: 'none' }}
              >
                {n.label.length > 18 ? n.label.slice(0, 16) + '…' : n.label}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <p className="text-center text-xs text-slate-500 mt-2">Click a node to highlight connections · Hover to preview</p>
    </div>
  );
}
