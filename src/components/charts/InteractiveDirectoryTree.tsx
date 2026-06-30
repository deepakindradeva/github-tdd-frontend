'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, FileCode, ChevronRight } from 'lucide-react';

interface TreeNode {
  name: string;
  file_count: number;
  subdir_count: number;
  subdirs: string[];
}

const TREE_COLORS = [
  { border: '#3b82f6', glow: 'rgba(59,130,246,0.25)', bg: '#1e3a5f' },
  { border: '#8b5cf6', glow: 'rgba(139,92,246,0.25)', bg: '#3b1e5f' },
  { border: '#06b6d4', glow: 'rgba(6,182,212,0.25)', bg: '#0f3d3d' },
  { border: '#f59e0b', glow: 'rgba(245,158,11,0.25)', bg: '#3d2f0f' },
  { border: '#10b981', glow: 'rgba(16,185,129,0.25)', bg: '#0f3d24' },
  { border: '#ec4899', glow: 'rgba(236,72,153,0.25)', bg: '#3d0f2a' },
  { border: '#6366f1', glow: 'rgba(99,102,241,0.25)', bg: '#1e1b4b' },
  { border: '#f43f5e', glow: 'rgba(244,63,94,0.25)', bg: '#3f0f1a' },
];

export default function InteractiveDirectoryTree({ tree }: { tree: TreeNode[] }) {
  const [expanded, setExpanded] = useState<number | null>(0);

  const maxFiles = Math.max(...tree.map((t) => t.file_count));

  return (
    <div className="space-y-3">
      {tree.map((item, i) => {
        const colors = TREE_COLORS[i % TREE_COLORS.length];
        const isExpanded = expanded === i;
        const barWidth = (item.file_count / maxFiles) * 100;

        return (
          <div key={i}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              onClick={() => setExpanded(isExpanded ? null : i)}
              className="cursor-pointer rounded-2xl border-2 p-4 transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${colors.bg}, #0f172a)`,
                borderColor: isExpanded ? colors.border : '#334155',
                boxShadow: isExpanded ? `0 8px 30px ${colors.glow}` : '0 2px 10px rgba(0,0,0,0.2)',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: `${colors.border}20`, border: `1px solid ${colors.border}40` }}
                  >
                    <Folder className="w-4 h-4" style={{ color: colors.border }} />
                  </div>
                  <span className="text-sm font-semibold font-mono text-slate-800 dark:text-slate-200">{item.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex items-center gap-2">
                    <div className="w-24 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700/50 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${barWidth}%` }}
                        transition={{ delay: i * 0.05 + 0.2, duration: 0.6 }}
                        className="h-full rounded-full"
                        style={{ background: colors.border }}
                      />
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{item.file_count} files</span>
                  <ChevronRight
                    className="w-4 h-4 text-slate-400 dark:text-slate-500 transition-transform duration-300"
                    style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
                  />
                </div>
              </div>
            </motion.div>

            <AnimatePresence>
              {isExpanded && item.subdirs.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 pl-4">
                    {item.subdirs.map((sd) => {
                      const shortName = sd.split('/').slice(1).join('/') || sd;
                      return (
                        <div
                          key={sd}
                          className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 rounded-lg bg-slate-100 dark:bg-slate-800/40 px-3 py-2 border border-slate-200 dark:border-slate-700/40 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                        >
                          <FileCode className="w-3 h-3 flex-shrink-0" style={{ color: colors.border }} />
                          <span className="truncate">{shortName}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <p className="text-center text-xs text-slate-500">Click a directory to expand subdirectories</p>
    </div>
  );
}
