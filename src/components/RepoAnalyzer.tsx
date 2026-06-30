'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, ChevronRight, ChevronLeft, Github, GitBranch, Sparkles, AlertCircle } from 'lucide-react';

const STEPS = [
  { id: 'repo', label: 'Repository', icon: Github },
  { id: 'branch', label: 'Branch', icon: GitBranch },
  { id: 'analyze', label: 'Analyze', icon: Sparkles },
] as const;

type Step = (typeof STEPS)[number]['id'];

export default function RepoAnalyzer() {
  const router = useRouter();
  const [repoUrl, setRepoUrl] = useState('https://github.com/vercel/next.js');
  const [branch, setBranch] = useState('');
  const [branches, setBranches] = useState<string[]>([]);
  const [step, setStep] = useState<Step>('repo');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFetchBranches = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setBranches([]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/branches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repo_url: repoUrl }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(body.detail || `Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setBranches(data.branches);
      if (data.branches.length > 0) {
        setBranch(data.branches[0]);
      }
      setStep('branch');
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyze = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repo_url: repoUrl, branch }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(body.detail || `Request failed with status ${response.status}`);
      }

      const data = await response.json();
      sessionStorage.setItem('analysisData', JSON.stringify(data));
      router.push('/analyze');
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const currentStepIndex = STEPS.findIndex((s) => s.id === step);

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6">
      {STEPS.map((s, index) => {
        const isActive = s.id === step;
        const isCompleted = index < currentStepIndex;
        const Icon = s.icon;
        return (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'bg-[#0071e3] dark:bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : isCompleted
                    ? 'bg-[#0071e3]/10 dark:bg-blue-500/15 text-[#0071e3] dark:text-blue-400'
                    : 'bg-[#f5f5f7] dark:bg-slate-800 text-[#86868b] dark:text-slate-500'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className={`text-xs font-medium transition-colors duration-300 ${isActive ? 'text-[#1d1d1f] dark:text-white' : 'text-[#86868b] dark:text-slate-500'}`}>
                {s.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div className="w-6 sm:w-10 h-[2px] rounded-full bg-[#e8e8ed] dark:bg-slate-700 mt-[-18px]">
                <div className={`h-full rounded-full bg-[#0071e3] transition-all duration-500 ${isCompleted ? 'w-full' : 'w-0'}`} />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="glass dark:glass-dark rounded-[1.75rem] shadow-[0_8px_60px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_60px_-12px_rgba(0,0,0,0.3)] p-6 sm:p-8">
        {renderStepIndicator()}

        {step === 'repo' && (
          <form onSubmit={handleFetchBranches} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="repoUrl" className="block text-sm font-semibold text-[#1d1d1f] dark:text-white">
                Public GitHub Repository URL
              </label>
              <input
                id="repoUrl"
                type="url"
                required
                value={repoUrl}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/owner/repo"
                className="w-full rounded-xl border border-[#d2d2d7] dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 px-4 py-3 text-[#1d1d1f] dark:text-white placeholder-[#86868b] dark:placeholder-slate-500 outline-none transition-all duration-200 focus:border-[#0071e3] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0071e3]/10 dark:focus:ring-blue-500/20"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-lift group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0071e3] dark:bg-blue-600 px-7 py-3 text-white text-sm font-medium hover:bg-[#0077ed] dark:hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25 focus:outline-none focus:ring-4 focus:ring-[#0071e3]/20 dark:focus:ring-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Loading branches...
                </>
              ) : (
                <>
                  Continue
                  <ChevronRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        )}

        {step === 'branch' && (
          <form
            onSubmit={(e) => { e.preventDefault(); setStep('analyze'); }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label htmlFor="branch" className="block text-sm font-semibold text-[#1d1d1f] dark:text-white">
                Select Branch
              </label>
              {branches.length > 0 ? (
                <div className="relative">
                  <select
                    id="branch"
                    value={branch}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setBranch(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#d2d2d7] dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 px-4 py-3 text-[#1d1d1f] dark:text-white outline-none transition-all duration-200 focus:border-[#0071e3] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0071e3]/10 dark:focus:ring-blue-500/20"
                  >
                    {branches.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868b] dark:text-slate-500 rotate-90 pointer-events-none" />
                </div>
              ) : (
                <input
                  id="branch"
                  type="text"
                  required
                  value={branch}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBranch(e.target.value)}
                  placeholder="main"
                  className="w-full rounded-xl border border-[#d2d2d7] dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 px-4 py-3 text-[#1d1d1f] dark:text-white placeholder-[#86868b] dark:placeholder-slate-500 outline-none transition-all duration-200 focus:border-[#0071e3] dark:focus:border-blue-500 focus:ring-4 focus:ring-[#0071e3]/10 dark:focus:ring-blue-500/20"
                />
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep('repo')}
                className="inline-flex items-center gap-2 rounded-full border border-[#d2d2d7] dark:border-slate-700 px-5 py-2.5 text-[#1d1d1f] dark:text-white text-sm font-medium transition-all duration-200 hover:bg-[#f5f5f7] dark:hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-[#0071e3]/10 dark:focus:ring-blue-500/20"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
              <button
                type="submit"
                className="btn-lift group inline-flex items-center gap-2 rounded-full bg-[#0071e3] dark:bg-blue-600 px-5 py-2.5 text-white text-sm font-medium hover:bg-[#0077ed] dark:hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25 focus:outline-none focus:ring-4 focus:ring-[#0071e3]/20 dark:focus:ring-blue-500/20"
              >
                Continue
                <ChevronRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        )}

        {step === 'analyze' && (
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div className="rounded-xl bg-[#f5f5f7] dark:bg-slate-800/60 p-4 border border-[#e8e8ed] dark:border-slate-700/50">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-[#86868b] dark:text-slate-400">Repository:</span>{' '}
                  <span className="font-semibold text-[#1d1d1f] dark:text-white">{repoUrl.replace('https://github.com/', '')}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <div>
                  <span className="text-[#86868b] dark:text-slate-400">Branch:</span>{' '}
                  <span className="font-semibold text-[#1d1d1f] dark:text-white">{branch}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep('branch')}
                className="inline-flex items-center gap-2 rounded-full border border-[#d2d2d7] dark:border-slate-700 px-5 py-2.5 text-[#1d1d1f] dark:text-white text-sm font-medium transition-all duration-200 hover:bg-[#f5f5f7] dark:hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-[#0071e3]/10 dark:focus:ring-blue-500/20"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-lift group inline-flex items-center gap-2 rounded-full bg-[#0071e3] dark:bg-blue-600 px-5 py-2.5 text-white text-sm font-medium hover:bg-[#0077ed] dark:hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25 focus:outline-none focus:ring-4 focus:ring-[#0071e3]/20 dark:focus:ring-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing repository...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Analyze Repository
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {isLoading && step === 'analyze' && (
        <div className="flex flex-col items-center justify-center gap-3 py-8">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-4 border-[#e8e8ed] dark:border-slate-700" />
            <div className="absolute inset-0 w-12 h-12 rounded-full border-4 border-[#0071e3] dark:border-blue-500 border-t-transparent animate-spin" />
          </div>
          <p className="text-sm text-[#86868b] dark:text-slate-400">Fetching files and analyzing code structure...</p>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-3 rounded-xl bg-red-50/80 dark:bg-red-900/20 border border-red-100 dark:border-red-800/30 p-4 text-red-800 dark:text-red-300">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-[#1d1d1f] dark:text-white">Error</p>
            <p className="text-sm text-[#424245] dark:text-red-300 mt-1">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}
