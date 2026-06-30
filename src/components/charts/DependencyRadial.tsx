'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DepNode {
  id: string;
  label: string;
  category: string;
  type: string;
  connections: number;
}

interface Edge {
  from: string;
  to: string;
}

interface Props {
  nodes: DepNode[];
  edges: Edge[];
  rootName: string;
  categoryCounts: Record<string, number>;
}

const CATEGORY_COLORS: Record<string, string> = {
  Root: '#f59e0b',
  Frontend: '#3b82f6',
  Backend: '#8b5cf6',
  'Data Layer': '#06b6d4',
  Testing: '#10b981',
  Tooling: '#ec4899',
  Infrastructure: '#f97316',
  Configuration: '#a855f7',
  CLI: '#14b8a6',
  Library: '#64748b',
};

const CATEGORY_ICONS: Record<string, string> = {
  Root: '★',
  Frontend: '◆',
  Backend: '◇',
  'Data Layer': '◉',
  Testing: '✓',
  Tooling: '⚙',
  Infrastructure: '☁',
  Configuration: '⊞',
  CLI: '▶',
  Library: '○',
};

export default function DependencyRadial({ nodes, edges, rootName, categoryCounts }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const width = 760;
  const height = 520;
  const cx = width / 2;
  const cy = height / 2;

  const rootNode = nodes.find((n) => n.category === 'Root') || nodes[0];
  const depNodes = nodes.filter((n) => n.category !== 'Root').slice(0, 30);

  // Group nodes by category
  const grouped = useMemo(() => {
    const groups: Record<string, DepNode[]> = {};
    depNodes.forEach((n) => {
      if (!groups[n.category]) groups[n.category] = [];
      groups[n.category].push(n);
    });
    return groups;
  }, [depNodes]);

  // Calculate positions: categories in sectors, nodes within each sector
  const positions = useMemo(() => {
    const pos: Record<string, { x: number; y: number; angle: number }> = {};
    const categories = Object.keys(grouped);
    const totalDeps = depNodes.length;

    if (categories.length === 0) return pos;

    const sectorRadius = 190;
    const nodeRadius = 45;

    let startAngle = -Math.PI / 2;

    categories.forEach((cat) => {
      const catNodes = grouped[cat];
      const sectorAngle = (catNodes.length / totalDeps) * Math.PI * 2;
      const midAngle = startAngle + sectorAngle / 2;

      // Place category label position
      catNodes.forEach((node, i) => {
        const angleInSector = catNodes.length === 1
          ? midAngle
          : startAngle + (i / (catNodes.length - 1)) * sectorAngle;
        const r = sectorRadius + (i % 2 === 0 ? 0 : 25);
        pos[node.id] = {
          x: cx + r * Math.cos(angleInSector),
          y: cy + r * Math.sin(angleInSector),
          angle: angleInSector,
        };
      });

      startAngle += sectorAngle;
    });

    return pos;
  }, [grouped, depNodes, cx, cy]);

  // Connection highlighting
  const connectedSet = useMemo(() => {
    if (!hovered && !selected) return null;
    const target = hovered || selected;
    const connected = new Set<string>([target!]);
    edges.forEach((e) => {
      if (e.from === target) connected.add(e.to);
      if (e.to === target) connected.add(e.from);
    });
    return connected;
  }, [hovered, selected, edges]);

  // Category highlight
  const activeCategory = hoveredCategory || (hovered ? nodes.find((n) => n.id === hovered)?.category : null);

  // Max connections for sizing
  const maxConn = Math.max(...depNodes.map((n) => n.connections), 1);

  // Category arc paths
  const categoryArcs = useMemo(() => {
    const categories = Object.keys(grouped);
    const totalDeps = depNodes.length;
    const arcRadius = 130;
    let startAngle = -Math.PI / 2;
    const arcs: Array<{ cat: string; path: string; midAngle: number; count: number }> = [];

    categories.forEach((cat) => {
      const catNodes = grouped[cat];
      const sectorAngle = (catNodes.length / totalDeps) * Math.PI * 2;
      const midAngle = startAngle + sectorAngle / 2;

      const x1 = cx + arcRadius * Math.cos(startAngle);
      const y1 = cy + arcRadius * Math.sin(startAngle);
      const x2 = cx + arcRadius * Math.cos(startAngle + sectorAngle);
      const y2 = cy + arcRadius * Math.sin(startAngle + sectorAngle);
      const largeArc = sectorAngle > Math.PI ? 1 : 0;

      arcs.push({
        cat,
        path: `M ${x1} ${y1} A ${arcRadius} ${arcRadius} 0 ${largeArc} 1 ${x2} ${y2}`,
        midAngle,
        count: catNodes.length,
      });

      startAngle += sectorAngle;
    });

    return arcs;
  }, [grouped, depNodes, cx, cy]);

  return (
    <div className="w-full overflow-x-auto">
      <svg width={width} height={height} className="mx-auto" style={{ maxWidth: '100%' }}>
        <defs>
          <filter id="dep-node-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.4" />
          </filter>
          <filter id="dep-edge-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="root-gradient">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>
        </defs>

        {/* Category arcs */}
        {categoryArcs.map((arc) => {
          const color = CATEGORY_COLORS[arc.cat] || CATEGORY_COLORS.Library;
          const isActive = activeCategory === arc.cat;
          const labelX = cx + 105 * Math.cos(arc.midAngle);
          const labelY = cy + 105 * Math.sin(arc.midAngle);

          return (
            <g key={arc.cat}>
              <motion.path
                d={arc.path}
                fill="none"
                stroke={color}
                strokeWidth={isActive ? 4 : 2.5}
                strokeOpacity={isActive ? 0.8 : 0.3}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredCategory(arc.cat)}
                onMouseLeave={() => setHoveredCategory(null)}
              />
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-600 dark:fill-slate-400"
                style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  pointerEvents: 'none',
                  opacity: isActive ? 1 : 0.6,
                }}
              >
                {arc.cat} ({arc.count})
              </text>
            </g>
          );
        })}

        {/* Edges (curved bezier) */}
        {edges.map((e, i) => {
          const from = e.from === rootNode?.id ? { x: cx, y: cy } : positions[e.from];
          const to = positions[e.to];
          if (!from || !to) return null;

          const isActive = connectedSet && (connectedSet.has(e.from) || connectedSet.has(e.to));
          const isDimmed = connectedSet && !isActive;
          const isCategoryActive = activeCategory && (
            nodes.find((n) => n.id === e.from)?.category === activeCategory ||
            nodes.find((n) => n.id === e.to)?.category === activeCategory
          );

          // Curved path
          const mx = (from.x + to.x) / 2;
          const my = (from.y + to.y) / 2;
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const curveOffset = dist * 0.15;
          const perpX = -dy / dist * curveOffset;
          const perpY = dx / dist * curveOffset;

          const path = `M ${from.x} ${from.y} Q ${mx + perpX} ${my + perpY} ${to.x} ${to.y}`;
          const color = isActive ? '#3b82f6' : isCategoryActive ? CATEGORY_COLORS[activeCategory] : '#334155';

          return (
            <motion.path
              key={i}
              d={path}
              fill="none"
              stroke={color}
              strokeWidth={isActive ? 2.5 : 1}
              strokeOpacity={isDimmed ? 0.08 : isActive ? 0.7 : isCategoryActive ? 0.4 : 0.2}
              filter={isActive ? 'url(#dep-edge-glow)' : undefined}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: i * 0.015, duration: 0.6 }}
            />
          );
        })}

        {/* Root node */}
        {rootNode && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'backOut' }}
            onMouseEnter={() => setHovered(rootNode.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setSelected(selected === rootNode.id ? null : rootNode.id)}
            style={{ cursor: 'pointer' }}
          >
            {(hovered === rootNode.id || selected === rootNode.id) && (
              <circle cx={cx} cy={cy} r={42} fill="#f59e0b" opacity={0.15} />
            )}
            <circle
              cx={cx}
              cy={cy}
              r={hovered === rootNode.id || selected === rootNode.id ? 34 : 30}
              fill="url(#root-gradient)"
              stroke="#0f172a"
              strokeWidth={2.5}
              filter="url(#dep-node-shadow)"
              style={{ transition: 'r 0.2s ease-out' }}
            />
            <text
              x={cx}
              y={cy - 2}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-white"
              style={{ fontSize: '9px', fontWeight: 700, pointerEvents: 'none' }}
            >
              {rootName.length > 14 ? rootName.slice(0, 12) + '…' : rootName}
            </text>
            <text
              x={cx}
              y={cy + 8}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-white/70"
              style={{ fontSize: '7px', pointerEvents: 'none' }}
            >
              ROOT
            </text>
          </motion.g>
        )}

        {/* Dependency nodes */}
        {depNodes.map((n, i) => {
          const pos = positions[n.id];
          if (!pos) return null;
          const color = CATEGORY_COLORS[n.category] || CATEGORY_COLORS.Library;
          const isActive = connectedSet?.has(n.id);
          const isDimmed = connectedSet && !isActive;
          const isHovered = hovered === n.id;
          const isSelected = selected === n.id;
          const isCategoryHighlighted = activeCategory === n.category;
          const nodeSize = 12 + (n.connections / maxConn) * 8;

          return (
            <motion.g
              key={n.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: isDimmed ? 0.25 : 1, scale: 1 }}
              transition={{ delay: i * 0.025, duration: 0.4, ease: 'backOut' }}
              onMouseEnter={() => { setHovered(n.id); setHoveredCategory(n.category); }}
              onMouseLeave={() => { setHovered(null); setHoveredCategory(null); }}
              onClick={() => setSelected(isSelected ? null : n.id)}
              style={{ cursor: 'pointer' }}
            >
              {(isHovered || isSelected) && (
                <circle cx={pos.x} cy={pos.y} r={nodeSize + 8} fill={color} opacity={0.15} />
              )}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isHovered || isSelected ? nodeSize + 3 : nodeSize}
                fill={color}
                stroke="#0f172a"
                strokeWidth={2}
                filter="url(#dep-node-shadow)"
                style={{ transition: 'r 0.2s ease-out' }}
              />
              {/* Highlight ring for category */}
              {isCategoryHighlighted && !isHovered && !isSelected && (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={nodeSize + 4}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.5}
                  strokeOpacity={0.5}
                  strokeDasharray="3 3"
                />
              )}
              <circle
                cx={pos.x - nodeSize * 0.3}
                cy={pos.y - nodeSize * 0.3}
                r={nodeSize * 0.3}
                fill="white"
                opacity={0.3}
                style={{ pointerEvents: 'none' }}
              />
              <text
                x={pos.x}
                y={pos.y + nodeSize + 12}
                textAnchor="middle"
                className="fill-slate-700 dark:fill-slate-300"
                style={{
                  fontSize: '9px',
                  fontWeight: 500,
                  pointerEvents: 'none',
                }}
              >
                {n.label.length > 16 ? n.label.slice(0, 14) + '…' : n.label}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-3 mt-3 px-4">
        {Object.entries(categoryCounts).map(([cat, count]) => (
          <div
            key={cat}
            className="flex items-center gap-1.5 cursor-pointer transition-opacity"
            style={{ opacity: activeCategory && activeCategory !== cat ? 0.4 : 1 }}
            onMouseEnter={() => setHoveredCategory(cat)}
            onMouseLeave={() => setHoveredCategory(null)}
          >
            <span
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{
                background: CATEGORY_COLORS[cat] || CATEGORY_COLORS.Library,
                boxShadow: `0 0 6px ${CATEGORY_COLORS[cat] || CATEGORY_COLORS.Library}80`,
              }}
            />
            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">{cat}</span>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">{count}</span>
          </div>
        ))}
      </div>

      {/* Hover detail tooltip */}
      <AnimatePresence>
        {hovered && hovered !== rootNode?.id && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="mt-3 mx-auto max-w-sm rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 px-4 py-2.5 text-center"
          >
            {(() => {
              const node = depNodes.find((n) => n.id === hovered);
              if (!node) return null;
              const color = CATEGORY_COLORS[node.category] || CATEGORY_COLORS.Library;
              return (
                <>
                  <p className="text-sm font-mono font-semibold text-slate-900 dark:text-white">{node.label}</p>
                  <div className="flex items-center justify-center gap-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
                    <span style={{ color }}>{CATEGORY_ICONS[node.category] || '○'} {node.category}</span>
                    <span>{node.type === 'dev' ? 'devDependency' : 'dependency'}</span>
                    <span>{node.connections} connection{node.connections !== 1 ? 's' : ''}</span>
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-center text-xs text-slate-500 dark:text-slate-500 mt-2">
        Hover a category arc or node to highlight · Click to pin selection
      </p>
    </div>
  );
}
