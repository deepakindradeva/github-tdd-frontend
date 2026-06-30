import RepoAnalyzer from '@/components/RepoAnalyzer';
import NavBar from '@/components/NavBar';
import { ScanLine, FileCode, GitBranch, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="h-screen bg-white dark:bg-slate-950 flex flex-col overflow-hidden transition-colors duration-300">
      <NavBar />

      {/* ---------- Hero + Generator side-by-side ---------- */}
      <section className="relative flex-1 flex items-center overflow-hidden">
        {/* Background orbs */}
        <div className="absolute inset-0 -z-10">
          <div className="orb absolute top-1/4 left-1/4 w-[500px] h-[400px] rounded-full bg-gradient-to-r from-blue-100/40 via-purple-100/30 to-pink-100/20 dark:from-blue-500/10 dark:via-purple-500/8 dark:to-pink-500/5 blur-3xl" />
          <div className="orb orb-delay absolute bottom-1/4 right-1/4 w-[400px] h-[300px] rounded-full bg-gradient-to-r from-cyan-100/25 to-blue-100/15 dark:from-cyan-500/8 dark:to-blue-500/5 blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* Left: Hero copy */}
          <div className="hidden lg:flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0071e3]/8 dark:bg-blue-500/10 px-4 py-1.5 w-fit">
              <ScanLine className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
              <span className="text-sm font-medium text-[#0071e3] dark:text-blue-400">No AI · Pure code analysis</span>
            </div>

            <h1 className="text-5xl xl:text-6xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white leading-[1.05]">
              GitHub TDD
              <span className="block gradient-text mt-1">Generator</span>
            </h1>

            <p className="text-lg text-[#86868b] dark:text-slate-400 max-w-md leading-relaxed">
              Automatically analyze any public GitHub repository and generate
              Technical Design Documents with interactive diagrams.
            </p>

            <div className="flex gap-5 pt-2">
              <div className="flex items-center gap-2 text-sm text-[#86868b] dark:text-slate-400">
                <div className="w-8 h-8 rounded-lg bg-[#0071e3]/8 dark:bg-blue-500/10 flex items-center justify-center">
                  <FileCode className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
                </div>
                12 analysis types
              </div>
              <div className="flex items-center gap-2 text-sm text-[#86868b] dark:text-slate-400">
                <div className="w-8 h-8 rounded-lg bg-[#0071e3]/8 dark:bg-blue-500/10 flex items-center justify-center">
                  <GitBranch className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
                </div>
                Branch-aware
              </div>
              <div className="flex items-center gap-2 text-sm text-[#86868b] dark:text-slate-400">
                <div className="w-8 h-8 rounded-lg bg-[#0071e3]/8 dark:bg-blue-500/10 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
                </div>
                Mermaid diagrams
              </div>
            </div>
          </div>

          {/* Right: Wizard card */}
          <div className="w-full">
            {/* Mobile hero (only shows on small screens) */}
            <div className="lg:hidden text-center mb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0071e3]/8 dark:bg-blue-500/10 px-4 py-1.5 mb-4">
                <ScanLine className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
                <span className="text-sm font-medium text-[#0071e3] dark:text-blue-400">No AI · Pure code analysis</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white leading-[1.05]">
                GitHub TDD
                <span className="block gradient-text mt-1">Generator</span>
              </h1>
              <p className="text-base text-[#86868b] dark:text-slate-400 max-w-sm mx-auto mt-3 leading-relaxed">
                Analyze any public GitHub repo and generate interactive TDD diagrams.
              </p>
            </div>

            <RepoAnalyzer />
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="px-6 py-2.5 bg-[#f5f5f7] dark:bg-slate-900 border-t border-[#d2d2d7]/50 dark:border-slate-700/50 flex-shrink-0 transition-colors duration-300">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs text-[#86868b] dark:text-slate-500">
            Built with Next.js, FastAPI & Mermaid — No AI, no cloud, no API keys.
          </p>
        </div>
      </footer>
    </main>
  );
}
