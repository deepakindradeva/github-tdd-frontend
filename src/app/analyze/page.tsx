'use client';

import { useEffect, useState } from 'react';
import NavBar from '@/components/NavBar';
import AnalysisResults from '@/components/AnalysisResults';
import { ArrowLeft, Download } from 'lucide-react';
import Link from 'next/link';

export default function AnalyzePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = sessionStorage.getItem('analysisData');
    if (raw) {
      try {
        setData(JSON.parse(raw));
      } catch {
        setData(null);
      }
    }
    setLoading(false);
  }, []);

  const handleDownload = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tdd-${data.repository.replace('/', '-')}-${data.branch}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="w-10 h-10 rounded-full border-4 border-slate-200 dark:border-slate-700 border-t-blue-500 dark:border-t-blue-500 animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="text-center space-y-4">
          <p className="text-lg text-slate-500 dark:text-slate-400">No analysis data found.</p>
          <Link
            href="/"
            className="btn-lift inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-white font-medium hover:bg-blue-600"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      <NavBar />

      {/* Sub-header with actions */}
      <div className="sticky top-12 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-700/50 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            New Analysis
          </Link>
          <button
            onClick={handleDownload}
            className="btn-lift inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2 text-white text-sm font-medium hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/25"
          >
            <Download className="w-4 h-4" />
            Export JSON
          </button>
        </div>
      </div>

      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[600px] h-[400px] bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-[500px] h-[400px] bg-purple-500/5 dark:bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* Results */}
      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-10">
        <AnalysisResults data={data} />
      </div>
    </main>
  );
}
