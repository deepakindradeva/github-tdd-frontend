'use client';

import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  themeVariables: {
    primaryColor: '#1e293b',
    primaryTextColor: '#f1f5f9',
    primaryBorderColor: '#3b82f6',
    lineColor: '#64748b',
    secondaryColor: '#0f172a',
    tertiaryColor: '#1e293b',
    background: '#0f172a',
    mainBkg: '#1e293b',
    secondBkg: '#0f172a',
    tertiaryBkg: '#1e293b',
    nodeBorder: '#3b82f6',
    clusterBkg: 'rgba(15, 23, 42, 0.6)',
    clusterBorder: '#334155',
    edgeLabelBackground: '#1e293b',
    fontFamily: 'Inter, -apple-system, sans-serif',
    fontSize: '14px',
    pieTitleTextSize: '18px',
    pieSectionTextColor: '#f1f5f9',
    pieLegendTextColor: '#94a3b8',
    pieStrokeColor: '#334155',
    pieStrokeWidth: '2px',
    quadrant1Fill: '#3b82f680',
    quadrant2Fill: '#8b5cf680',
    quadrant3Fill: '#06b6d480',
    quadrant4Fill: '#f59e0b80',
    quadrant1TextFill: '#f1f5f9',
    quadrant2TextFill: '#f1f5f9',
    quadrant3TextFill: '#f1f5f9',
    quadrant4TextFill: '#f1f5f9',
  },
  flowchart: {
    curve: 'basis',
    padding: 20,
    useMaxWidth: true,
    htmlLabels: true,
  },
  er: {
    useMaxWidth: true,
  },
});

let diagramCounter = 0;

interface MermaidDiagramProps {
  chart: string;
  className?: string;
}

export default function MermaidDiagram({ chart, className = '' }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!chart || !containerRef.current) return;

    const id = `mermaid-${diagramCounter++}`;

    mermaid
      .render(id, chart)
      .then((result) => {
        setSvg(result.svg);
        setError('');
      })
      .catch((err) => {
        setError(err.message || 'Failed to render diagram');
      });
  }, [chart]);

  if (error) {
    return (
      <div className={`rounded-xl bg-slate-800/50 border border-slate-700 p-6 text-sm text-slate-400 ${className}`}>
        <pre className="whitespace-pre-wrap font-mono text-xs">{chart}</pre>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`mermaid-container flex items-center justify-center overflow-x-auto ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
