'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Cpu, Database, Layers, Cloud, GitBranch, Box, Zap, FileCode,
  Server, Container, Settings, Code2, FolderTree, BarChart3,
  Network, FileSpreadsheet, TrendingUp, Hash, AlertTriangle,
  CheckCircle, Wrench, StickyNote, Activity, Gauge,
  Shield, ShieldAlert, ShieldCheck, Lock, Eye, FileText,
  Sparkles, Skull, Meh, ThumbsUp, Coffee,
} from 'lucide-react';
import MermaidDiagram from './MermaidDiagram';
import DonutChart3D from './charts/DonutChart3D';
import BarChart3D from './charts/BarChart3D';
import DependencyRadial from './charts/DependencyRadial';
import InteractiveArchitectureDiagram from './charts/InteractiveArchitectureDiagram';
import InteractiveDirectoryTree from './charts/InteractiveDirectoryTree';
import QuadrantChart3D from './charts/QuadrantChart3D';
import RadarChart3D from './charts/RadarChart3D';

interface AnalysisData {
  repository: string;
  branch: string;
  file_count: number;
  analyzed_files: number;
  tech_stack: {
    languages: string[];
    frameworks: string[];
    databases: string[];
    infrastructure: string[];
    libraries: string[];
    package_details: Record<string, any>;
  };
  architecture: {
    layers: Array<{ name: string; dirs: string[]; file_count: number }>;
    mermaid_diagram: string;
    total_files: number;
    total_dirs: number;
  };
  api_endpoints: {
    endpoints: Array<{ path: string; methods: string[]; file: string; framework: string }>;
    total: number;
  };
  data_models: {
    models: Array<{ name: string; fields: Array<{ name: string; type: string }>; source: string; orm: string }>;
    total: number;
    mermaid_diagram: string;
  };
  deployment: {
    platforms: string[];
    containerization: string | null;
    ci_cd: string | null;
    build_steps: string[];
    env_vars: string[];
    mermaid_diagram: string;
  };
  file_distribution: {
    extensions: Array<{ ext: string; count: number }>;
    languages: Array<{ lang: string; count: number }>;
    mermaid_pie: string;
  };
  directory_tree: {
    tree: Array<{ name: string; file_count: number; subdir_count: number; subdirs: string[] }>;
    total_dirs: number;
    mermaid_mindmap: string;
  };
  code_stats: {
    total_files: number;
    test_files: number;
    config_files: number;
    doc_files: number;
    source_files: number;
    asset_files: number;
    avg_path_depth: number;
    max_depth: number;
    unique_dirs: number;
    mermaid_quadrant: string;
  };
  dependency_graph: {
    nodes: string[];
    edges: Array<{ from: string; to: string }>;
    total_dependencies: number;
    mermaid_graph: string;
    root_name: string;
    categorized_nodes: Array<{ id: string; label: string; category: string; type: string; connections: number }>;
    category_counts: Record<string, number>;
  };
  tech_debt: {
    todos: Array<{ file: string; line: number; message: string }>;
    fixmes: Array<{ file: string; line: number; message: string }>;
    hacks: Array<{ file: string; line: number; message: string }>;
    notes: Array<{ file: string; line: number; message: string }>;
    total_todos: number;
    total_fixmes: number;
    total_hacks: number;
    total_notes: number;
    total_markers: number;
    total_comments: number;
  };
  complexity: {
    files: Array<{ file: string; lines: number; complexity: number; max_nesting: number }>;
    avg_complexity: number;
    total_complexity: number;
    total_lines: number;
    analyzed_files: number;
  };
  health_score: {
    scores: Array<{ label: string; value: number; color: string }>;
    overall: number;
  };
  security: {
    findings: Array<{ file: string; line: number; type: string; severity: string; category: string }>;
    total_findings: number;
    critical: number;
    high: number;
    medium: number;
    risk_level: string;
    files_scanned: number;
  };
  documentation: {
    total_code_files: number;
    documented_files: number;
    files_with_docstrings: number;
    total_lines: number;
    comment_lines: number;
    comment_ratio: number;
    file_coverage: number;
    docstring_coverage: number;
    score: number;
    grade: string;
  };
  vibe_coding: {
    signals: Array<{ label: string; detail: string; weight: number }>;
    vibe_score: number;
    verdict: string;
    emoji: string;
    total_signals: number;
  };
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const METHOD_COLORS: Record<string, string> = {
  GET: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  POST: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  PUT: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  PATCH: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  DELETE: 'bg-red-500/15 text-red-400 border-red-500/30',
};

const DONUT_COLORS = ['#3b82f6', '#a855f7', '#06b6d4', '#f59e0b', '#ec4899', '#10b981', '#6366f1', '#f43f5e', '#84cc16', '#eab308'];

const STAT_ICONS = [
  { icon: Code2, label: 'Source', key: 'source_files', color: 'text-blue-400', bg: 'bg-blue-500/10', ring: 'ring-blue-500/20' },
  { icon: FileSpreadsheet, label: 'Test', key: 'test_files', color: 'text-emerald-400', bg: 'bg-emerald-500/10', ring: 'ring-emerald-500/20' },
  { icon: Settings, label: 'Config', key: 'config_files', color: 'text-amber-400', bg: 'bg-amber-500/10', ring: 'ring-amber-500/20' },
  { icon: FileCode, label: 'Docs', key: 'doc_files', color: 'text-purple-400', bg: 'bg-purple-500/10', ring: 'ring-purple-500/20' },
  { icon: Box, label: 'Assets', key: 'asset_files', color: 'text-pink-400', bg: 'bg-pink-500/10', ring: 'ring-pink-500/20' },
  { icon: TrendingUp, label: 'Max Depth', key: 'max_depth', color: 'text-cyan-400', bg: 'bg-cyan-500/10', ring: 'ring-cyan-500/20' },
] as const;

export default function AnalysisResults({ data }: { data: AnalysisData }) {
  const donutData = data.file_distribution.extensions.slice(0, 10).map((e, i) => ({
    name: e.ext,
    value: e.count,
    color: DONUT_COLORS[i % DONUT_COLORS.length],
  }));

  const archGraphNodes = data.architecture.layers.map((l) => ({
    id: l.name,
    label: l.name,
    group: l.name,
  }));
  const archGraphEdges = data.architecture.layers.slice(1).map((l) => ({
    from: data.architecture.layers[0].name,
    to: l.name,
  }));

  const depGraphNodes = data.dependency_graph.categorized_nodes || data.dependency_graph.nodes.slice(0, 25).map((n) => ({
    id: n,
    label: n,
    category: 'Library',
    type: 'prod',
    connections: 1,
  }));
  const depGraphEdges = data.dependency_graph.edges
    .filter((e) => depGraphNodes.some((n) => n.id === e.from) && depGraphNodes.some((n) => n.id === e.to))
    .slice(0, 40);

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-8">

      {/* ========== HERO SUMMARY ========== */}
      <motion.div variants={fadeUp}>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-8 sm:p-10 shadow-2xl border border-slate-200 dark:border-slate-200 dark:border-slate-700/50">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-blue-400 to-transparent" />
              <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-[0.2em]">Analysis Report</p>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">
              {data.repository}
            </h1>
            <div className="flex flex-wrap items-center gap-6">
              <HeroStat icon={GitBranch} label="Branch" value={data.branch} />
              <HeroStat icon={FileCode} label="Files" value={data.file_count.toLocaleString()} />
              <HeroStat icon={Server} label="Analyzed" value={data.analyzed_files.toString()} />
              <HeroStat icon={FolderTree} label="Directories" value={data.code_stats.unique_dirs.toLocaleString()} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* ========== CODE STATS CARDS ========== */}
      <motion.div variants={fadeUp}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {STAT_ICONS.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 p-5 ring-1 ${stat.ring}`}
            >
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {(data.code_stats as any)[stat.key].toLocaleString()}
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ========== FILE DISTRIBUTION ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={BarChart3} title="File Distribution" subtitle="Interactive 3D charts — hover and click for details">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="flex flex-col">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">File Type Breakdown</h4>
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6 flex-1 flex items-center justify-center">
                <DonutChart3D data={donutData} />
              </div>
            </div>
            <div className="flex flex-col">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Language Distribution</h4>
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6 flex-1 flex items-center justify-center">
                <BarChart3D languages={data.file_distribution.languages} totalFiles={data.file_count} />
              </div>
            </div>
          </div>
          <div className="mt-6">
            <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">File Category Quadrant</h4>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6">
              <QuadrantChart3D
                sourceFiles={data.code_stats.source_files}
                testFiles={data.code_stats.test_files}
                configFiles={data.code_stats.config_files}
                docFiles={data.code_stats.doc_files}
                assetFiles={data.code_stats.asset_files}
                totalFiles={data.code_stats.total_files}
              />
            </div>
          </div>
        </SectionCard>
      </motion.div>

      {/* ========== DIRECTORY STRUCTURE ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={FolderTree} title="Directory Structure" subtitle={`${data.directory_tree.total_dirs} directories — click to expand`}>
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6">
            <InteractiveDirectoryTree tree={data.directory_tree.tree} />
          </div>
        </SectionCard>
      </motion.div>

      {/* ========== TECH STACK ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={Cpu} title="Technology Stack" subtitle="Languages, frameworks, databases, and tools">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {([
              { key: 'languages', label: 'Languages', icon: Code2, color: 'text-blue-400', bg: 'bg-blue-500/10' },
              { key: 'frameworks', label: 'Frameworks', icon: Layers, color: 'text-purple-400', bg: 'bg-purple-500/10' },
              { key: 'databases', label: 'Databases', icon: Database, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
              { key: 'infrastructure', label: 'Infrastructure', icon: Cloud, color: 'text-amber-400', bg: 'bg-amber-500/10' },
              { key: 'libraries', label: 'Libraries', icon: Box, color: 'text-pink-400', bg: 'bg-pink-500/10' },
            ] as const).map(({ key, label, icon: Icon, color, bg }) => {
              const items = data.tech_stack[key];
              if (!items || items.length === 0) return null;
              return (
                <div key={key} className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{label}</h4>
                    <span className="ml-auto text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-200/60 dark:bg-slate-800/60 rounded-full px-2.5 py-0.5 border border-slate-200 dark:border-slate-700/50">{items.length}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className="inline-flex items-center rounded-lg bg-slate-200/60 dark:bg-slate-800/60 px-3 py-1.5 text-sm font-medium text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/50">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {Object.keys(data.tech_stack.package_details).length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Package Dependencies</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(data.tech_stack.package_details).map(([mgr, details]) => (
                  <div key={mgr} className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">{mgr}</h5>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{(details.dependencies || []).length} packages</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(details.dependencies || []).slice(0, 20).map((dep: string) => (
                        <span key={dep} className="inline-flex items-center rounded-md bg-slate-200/60 dark:bg-slate-800/60 px-2 py-1 text-xs font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/40">
                          {dep}
                        </span>
                      ))}
                      {(details.dependencies || []).length > 20 && (
                        <span className="text-xs text-slate-500 py-1">+{(details.dependencies || []).length - 20} more</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </SectionCard>
      </motion.div>

      {/* ========== DEPENDENCY GRAPH ========== */}
      {data.dependency_graph.total_dependencies > 0 && (
        <motion.div variants={fadeUp}>
          <SectionCard icon={Network} title="Dependency Graph" subtitle={`${data.dependency_graph.total_dependencies} dependencies across ${Object.keys(data.dependency_graph.category_counts || {}).length} categories`}>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6 mb-6">
              <DependencyRadial
                nodes={depGraphNodes}
                edges={depGraphEdges}
                rootName={data.dependency_graph.root_name || 'project'}
                categoryCounts={data.dependency_graph.category_counts || {}}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {data.dependency_graph.nodes.slice(0, 30).map((node) => (
                <span key={node} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-200/60 dark:bg-slate-800/60 px-3 py-1.5 text-xs font-mono text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/50">
                  <Hash className="w-3 h-3 text-blue-400" />
                  {node}
                </span>
              ))}
            </div>
          </SectionCard>
        </motion.div>
      )}

      {/* ========== ARCHITECTURE ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={Layers} title="Architecture Overview" subtitle={`${data.architecture.total_dirs} directories · ${data.architecture.total_files} files — click layers to expand`}>
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6 mb-6">
            <InteractiveArchitectureDiagram layers={data.architecture.layers} />
          </div>
        </SectionCard>
      </motion.div>

      {/* ========== API ENDPOINTS ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={Zap} title="API Endpoints" subtitle={`${data.api_endpoints.total} endpoint(s) detected`}>
          {data.api_endpoints.endpoints.length > 0 ? (
            <>
              <div className="flex flex-wrap gap-3 mb-6">
                {(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as const).map((method) => {
                  const count = data.api_endpoints.endpoints.filter((ep) => ep.methods.includes(method)).length;
                  if (count === 0) return null;
                  return (
                    <div key={method} className="flex items-center gap-2">
                      <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-bold border ${METHOD_COLORS[method]}`}>{method}</span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{count}</span>
                    </div>
                  );
                })}
              </div>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700/50">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-200/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/50">
                      <th className="text-left font-semibold text-slate-700 dark:text-slate-300 px-5 py-3.5">Methods</th>
                      <th className="text-left font-semibold text-slate-700 dark:text-slate-300 px-5 py-3.5">Path</th>
                      <th className="text-left font-semibold text-slate-700 dark:text-slate-300 px-5 py-3.5 hidden sm:table-cell">Framework</th>
                      <th className="text-left font-semibold text-slate-700 dark:text-slate-300 px-5 py-3.5 hidden lg:table-cell">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.api_endpoints.endpoints.map((ep, i) => (
                      <tr key={i} className="border-b border-slate-200 dark:border-slate-800/40 hover:bg-slate-100 dark:bg-slate-800/30 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex gap-1.5">
                            {ep.methods.map((m) => (
                              <span key={m} className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold border ${METHOD_COLORS[m] || 'bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-600'}`}>
                                {m}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-5 py-3 font-mono text-blue-400 font-medium">{ep.path}</td>
                        <td className="px-5 py-3 text-slate-500 dark:text-slate-400 hidden sm:table-cell">{ep.framework}</td>
                        <td className="px-5 py-3 font-mono text-xs text-slate-500 hidden lg:table-cell">{ep.file}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <EmptyState message="No API endpoints detected. This repository may not expose HTTP routes, or they use a non-standard pattern." />
          )}
        </SectionCard>
      </motion.div>

      {/* ========== DATA MODELS ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={Database} title="Data Models" subtitle={`${data.data_models.total} model(s) detected`}>
          {data.data_models.models.length > 0 ? (
            <>
              {data.data_models.mermaid_diagram && (
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6 mb-6 overflow-x-auto">
                  <MermaidDiagram chart={data.data_models.mermaid_diagram} />
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.data_models.models.map((model, i) => (
                  <div key={i} className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{model.name}</h4>
                      <span className="text-xs font-medium text-blue-400 bg-blue-500/10 rounded-full px-3 py-1 border border-blue-500/20">
                        {model.orm}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {model.fields.slice(0, 10).map((field, j) => (
                        <div key={j} className="flex items-center justify-between text-sm py-1 border-b border-slate-200 dark:border-slate-800/60 last:border-0">
                          <span className="font-mono text-slate-800 dark:text-slate-200 font-medium">{field.name}</span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 bg-slate-200/60 dark:bg-slate-800/60 rounded px-2 py-0.5 border border-slate-200 dark:border-slate-700/40">{field.type}</span>
                        </div>
                      ))}
                      {model.fields.length > 10 && (
                        <div className="text-xs text-slate-500 pt-1">+{model.fields.length - 10} more fields</div>
                      )}
                    </div>
                    <div className="mt-4 text-xs text-slate-500 font-mono truncate">{model.source}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <EmptyState message="No data models detected. The repository may not use an ORM or schema definitions." />
          )}
        </SectionCard>
      </motion.div>

      {/* ========== DEPLOYMENT ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={Cloud} title="Deployment Strategy" subtitle="Infrastructure, CI/CD, and deployment configuration">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <InfoTile icon={Container} label="Containerization" value={data.deployment.containerization || 'Not detected'} />
            <InfoTile icon={GitBranch} label="CI/CD" value={data.deployment.ci_cd || 'Not detected'} />
            <InfoTile icon={Cloud} label="Platforms" value={data.deployment.platforms.length > 0 ? data.deployment.platforms.join(', ') : 'Not detected'} />
          </div>

          {data.deployment.mermaid_diagram && (
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6 mb-6 overflow-x-auto">
              <MermaidDiagram chart={data.deployment.mermaid_diagram} />
            </div>
          )}

          {data.deployment.build_steps.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Build & Deploy Steps</h4>
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700/50 p-6 overflow-x-auto">
                <div className="space-y-2">
                  {data.deployment.build_steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm font-mono">
                      <span className="text-slate-400 dark:text-slate-600 select-none flex-shrink-0">$</span>
                      <span className="text-slate-700 dark:text-slate-300">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {data.deployment.env_vars.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Environment Variables ({data.deployment.env_vars.length})</h4>
              <div className="flex flex-wrap gap-2">
                {data.deployment.env_vars.map((v) => (
                  <span key={v} className="inline-flex items-center rounded-lg bg-slate-200/60 dark:bg-slate-800/60 px-3 py-2 text-xs font-mono text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/50">
                    <Settings className="w-3 h-3 mr-2 text-slate-500" />
                    {v}
                  </span>
                ))}
              </div>
            </div>
          )}

          {data.deployment.platforms.length === 0 && !data.deployment.containerization && !data.deployment.ci_cd && data.deployment.build_steps.length === 0 && (
            <EmptyState message="No deployment configuration detected." />
          )}
        </SectionCard>
      </motion.div>

      {/* ========== HEALTH SCORE RADAR ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={Gauge} title="Repository Health Score" subtitle="Multi-dimensional codebase quality assessment">
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-6">
            <RadarChart3D scores={data.health_score.scores} overall={data.health_score.overall} />
          </div>
        </SectionCard>
      </motion.div>

      {/* ========== TECHNICAL DEBT ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={AlertTriangle} title="Technical Debt & Code Quality" subtitle={`${data.tech_debt.total_markers} markers found across ${data.complexity.analyzed_files} analyzed files`}>
          {/* Summary cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <DebtStat icon={AlertTriangle} label="TODOs" count={data.tech_debt.total_todos} color="text-amber-400" bg="bg-amber-500/10" border="border-amber-500/20" />
            <DebtStat icon={Wrench} label="FIXMEs" count={data.tech_debt.total_fixmes} color="text-red-400" bg="bg-red-500/10" border="border-red-500/20" />
            <DebtStat icon={Activity} label="Hacks" count={data.tech_debt.total_hacks} color="text-orange-400" bg="bg-orange-500/10" border="border-orange-500/20" />
            <DebtStat icon={StickyNote} label="Notes" count={data.tech_debt.total_notes} color="text-blue-400" bg="bg-blue-500/10" border="border-blue-500/20" />
          </div>

          {/* TODO list */}
          {data.tech_debt.todos.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                TODO Items ({data.tech_debt.total_todos})
              </h4>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {data.tech_debt.todos.map((todo, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-lg bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/40 px-4 py-2.5 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors">
                    <span className="text-xs font-mono text-amber-400 flex-shrink-0 mt-0.5">TODO</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-800 dark:text-slate-200 truncate">{todo.message || '(no description)'}</p>
                      <p className="text-xs font-mono text-slate-500 mt-0.5">{todo.file}:{todo.line}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FIXME list */}
          {data.tech_debt.fixmes.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider flex items-center gap-2">
                <Wrench className="w-4 h-4 text-red-400" />
                FIXME Items ({data.tech_debt.total_fixmes})
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {data.tech_debt.fixmes.map((fixme, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-lg bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/40 px-4 py-2.5 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors">
                    <span className="text-xs font-mono text-red-400 flex-shrink-0 mt-0.5">FIXME</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-800 dark:text-slate-200 truncate">{fixme.message || '(no description)'}</p>
                      <p className="text-xs font-mono text-slate-500 mt-0.5">{fixme.file}:{fixme.line}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Complexity hotspots */}
          {data.complexity.files.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider flex items-center gap-2">
                <Activity className="w-4 h-4 text-purple-400" />
                Complexity Hotspots — Top {data.complexity.files.length} Files
              </h4>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700/50">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-200/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700/50">
                      <th className="text-left font-semibold text-slate-700 dark:text-slate-300 px-5 py-3">File</th>
                      <th className="text-right font-semibold text-slate-700 dark:text-slate-300 px-5 py-3">Lines</th>
                      <th className="text-right font-semibold text-slate-700 dark:text-slate-300 px-5 py-3">Complexity</th>
                      <th className="text-right font-semibold text-slate-700 dark:text-slate-300 px-5 py-3 hidden sm:table-cell">Max Nesting</th>
                      <th className="text-left font-semibold text-slate-700 dark:text-slate-300 px-5 py-3">Risk</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.complexity.files.map((file, i) => {
                      const risk = file.complexity > 50 ? { label: 'High', color: 'text-red-400 bg-red-500/10 border-red-500/20' } :
                                   file.complexity > 20 ? { label: 'Medium', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' } :
                                   { label: 'Low', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
                      return (
                        <tr key={i} className="border-b border-slate-200 dark:border-slate-800/40 hover:bg-slate-100 dark:bg-slate-800/30 transition-colors">
                          <td className="px-5 py-3 font-mono text-xs text-slate-700 dark:text-slate-300 truncate max-w-xs">{file.file}</td>
                          <td className="px-5 py-3 text-right font-mono text-slate-500 dark:text-slate-400">{file.lines}</td>
                          <td className="px-5 py-3 text-right font-mono text-slate-800 dark:text-slate-200 font-semibold">{file.complexity}</td>
                          <td className="px-5 py-3 text-right font-mono text-slate-500 dark:text-slate-400 hidden sm:table-cell">{file.max_nesting}</td>
                          <td className="px-5 py-3">
                            <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold border ${risk.color}`}>
                              {risk.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center gap-6 mt-4 text-xs text-slate-500 dark:text-slate-400">
                <span>Avg Complexity: <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">{data.complexity.avg_complexity}</span></span>
                <span>Total Lines: <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">{data.complexity.total_lines.toLocaleString()}</span></span>
                <span>Files Analyzed: <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">{data.complexity.analyzed_files}</span></span>
              </div>
            </div>
          )}

          {data.tech_debt.total_markers === 0 && data.complexity.files.length === 0 && (
            <EmptyState message="No technical debt markers or complexity data found in analyzed files." />
          )}
        </SectionCard>
      </motion.div>

      {/* ========== SECURITY AUDIT ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={Shield} title="Security Audit" subtitle={`${data.security.total_findings} findings across ${data.security.files_scanned} scanned files`}>
          {/* Risk level banner */}
          <div className={`flex items-center gap-3 rounded-2xl p-5 mb-6 border ${
            data.security.risk_level === 'Critical' ? 'bg-red-500/10 border-red-500/20' :
            data.security.risk_level === 'High' ? 'bg-orange-500/10 border-orange-500/20' :
            data.security.risk_level === 'Medium' ? 'bg-amber-500/10 border-amber-500/20' :
            'bg-emerald-500/10 border-emerald-500/20'
          }`}>
            {data.security.risk_level === 'Low' ? (
              <ShieldCheck className="w-8 h-8 text-emerald-400 flex-shrink-0" />
            ) : (
              <ShieldAlert className={`w-8 h-8 flex-shrink-0 ${
                data.security.risk_level === 'Critical' ? 'text-red-400' :
                data.security.risk_level === 'High' ? 'text-orange-400' : 'text-amber-400'
              }`} />
            )}
            <div>
              <p className="text-lg font-bold text-slate-900 dark:text-white">Risk Level: {data.security.risk_level}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {data.security.critical} critical · {data.security.high} high · {data.security.medium} medium
              </p>
            </div>
          </div>

          {/* Findings list */}
          {data.security.findings.length > 0 ? (
            <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
              {data.security.findings.map((finding, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/40 px-4 py-2.5">
                  <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold border flex-shrink-0 ${
                    finding.severity === 'critical' ? 'text-red-400 bg-red-500/10 border-red-500/20' :
                    finding.severity === 'high' ? 'text-orange-400 bg-orange-500/10 border-orange-500/20' :
                    'text-amber-400 bg-amber-500/10 border-amber-500/20'
                  }`}>
                    {finding.severity.toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">{finding.type}</p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-500 mt-0.5">
                      {finding.file}{finding.line > 0 ? `:${finding.line}` : ''}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">
                    {finding.category === 'secret' ? <Lock className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No security issues detected in scanned files. Keep it up!" />
          )}
        </SectionCard>
      </motion.div>

      {/* ========== DOCUMENTATION COVERAGE ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={FileText} title="Documentation Coverage" subtitle={data.documentation.grade}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/40 p-5 text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{data.documentation.score}</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Doc Score</p>
            </div>
            <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/40 p-5 text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{data.documentation.file_coverage}%</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Files with Comments</p>
            </div>
            <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/40 p-5 text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{data.documentation.comment_ratio}%</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Comment-to-Code Ratio</p>
            </div>
          </div>

          {/* Progress bars */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">File Coverage</span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{data.documentation.documented_files}/{data.documentation.total_code_files} files</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700/50 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500" style={{ width: `${data.documentation.file_coverage}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Docstring Coverage</span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{data.documentation.docstring_coverage}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700/50 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: `${data.documentation.docstring_coverage}%` }} />
              </div>
            </div>
          </div>
        </SectionCard>
      </motion.div>

      {/* ========== VIBE CODING DETECTOR ========== */}
      <motion.div variants={fadeUp}>
        <SectionCard icon={Sparkles} title="Vibe Coding Detector" subtitle="AI-assisted coding pattern analysis — how likely was this vibe-coded?">
          {/* Vibe score gauge */}
          <div className="flex items-center gap-6 mb-6">
            <div className="relative flex-shrink-0">
              <div className={`w-24 h-24 rounded-3xl flex items-center justify-center text-4xl font-bold ${
                data.vibe_coding.vibe_score >= 70 ? 'bg-red-500/10 border border-red-500/20' :
                data.vibe_coding.vibe_score >= 45 ? 'bg-orange-500/10 border border-orange-500/20' :
                data.vibe_coding.vibe_score >= 25 ? 'bg-amber-500/10 border border-amber-500/20' :
                'bg-emerald-500/10 border border-emerald-500/20'
              }`}>
                <span className={`${
                  data.vibe_coding.vibe_score >= 70 ? 'text-red-400' :
                  data.vibe_coding.vibe_score >= 45 ? 'text-orange-400' :
                  data.vibe_coding.vibe_score >= 25 ? 'text-amber-400' : 'text-emerald-400'
                }`}>{data.vibe_coding.vibe_score}</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                {data.vibe_coding.emoji === 'skull' && <Skull className="w-5 h-5 text-red-400" />}
                {data.vibe_coding.emoji === 'warning' && <AlertTriangle className="w-5 h-5 text-orange-400" />}
                {data.vibe_coding.emoji === 'meh' && <Meh className="w-5 h-5 text-amber-400" />}
                {data.vibe_coding.emoji === 'check' && <ThumbsUp className="w-5 h-5 text-emerald-400" />}
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">{data.vibe_coding.verdict}</h4>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {data.vibe_coding.total_signals} signal(s) detected · Score: {data.vibe_coding.vibe_score}/100
              </p>
            </div>
          </div>

          {/* Vibe score bar */}
          <div className="mb-6">
            <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-700/50 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${data.vibe_coding.vibe_score}%`,
                  background: data.vibe_coding.vibe_score >= 70
                    ? 'linear-gradient(90deg, #ef4444, #f97316)'
                    : data.vibe_coding.vibe_score >= 45
                    ? 'linear-gradient(90deg, #f97316, #f59e0b)'
                    : data.vibe_coding.vibe_score >= 25
                    ? 'linear-gradient(90deg, #f59e0b, #eab308)'
                    : 'linear-gradient(90deg, #10b981, #06b6d4)',
                }}
              />
            </div>
            <div className="flex justify-between mt-1.5 text-xs text-slate-400 dark:text-slate-500">
              <span>Hand-Crafted</span>
              <span>Vibe Coded</span>
            </div>
          </div>

          {/* Signals list */}
          {data.vibe_coding.signals.length > 0 ? (
            <div className="space-y-2">
              {data.vibe_coding.signals.map((signal, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/40 px-4 py-2.5">
                  <div className="flex-shrink-0 mt-0.5">
                    {signal.weight >= 15 ? (
                      <AlertTriangle className="w-4 h-4 text-orange-400" />
                    ) : signal.weight >= 10 ? (
                      <Coffee className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-blue-400" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">{signal.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{signal.detail}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500 flex-shrink-0">+{signal.weight}</span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No vibe coding signals detected. This looks like a well-crafted codebase!" />
          )}
        </SectionCard>
      </motion.div>
    </motion.div>
  );
}

function SectionCard({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-slate-100 dark:bg-slate-800/30 rounded-3xl border border-slate-200 dark:border-slate-700/50 overflow-hidden backdrop-blur-sm">
      <div className="flex items-center gap-4 border-b border-slate-200 dark:border-slate-700/50 bg-slate-100 dark:bg-slate-800/40 px-6 py-5">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Icon className="w-5 h-5 text-slate-900 dark:text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">{title}</h3>
          {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function HeroStat({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-blue-400" />
      <span className="text-sm text-slate-500 dark:text-slate-400">{label}:</span>
      <span className="text-sm font-semibold text-slate-900 dark:text-white">{value}</span>
    </div>
  );
}

function InfoTile({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 p-5">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-base font-semibold text-slate-900 dark:text-slate-100">{value}</p>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700/30 p-10 text-center">
      <p className="text-base text-slate-500 dark:text-slate-400">{message}</p>
    </div>
  );
}

function DebtStat({ icon: Icon, label, count, color, bg, border }: { icon: React.ElementType; label: string; count: number; color: string; bg: string; border: string }) {
  return (
    <div className={`rounded-2xl ${bg} border ${border} p-4`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">{label}</span>
      </div>
      <p className={`text-2xl font-bold ${color}`}>{count}</p>
    </div>
  );
}
