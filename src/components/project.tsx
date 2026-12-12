import * as React from 'react';
import { useState } from 'react';
import type { Project } from './types';
import FadeInSection from './FadeInSection'; // ✅ Import the animation wrapper
interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [grid, setGrid] = useState(false);

  return (
    <section className="my-12 px-4 sm:px-6 bg-mobilebg sm:bg-desktopbg">
      <a href="/" className="inline-block text-sm text-blue-600 hover:underline mb-4">
        Back to Home Page ←
      </a>

      <h1 className="text-3xl font-bold text-center mb-6 text-gray-100">Projects</h1>

      {/* Flagship Top-Tier Interactive Project: Cyber Range Lite */}
      <div id="cyber-range-lite" className="mb-10 scroll-mt-12">
        <FadeInSection>
          <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
              Flagship Interactive Build
            </div>

            <div className="mb-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 rounded-md text-xs font-mono border border-cyan-500/30">React</span>
                <span className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 rounded-md text-xs font-mono border border-cyan-500/30">Vite</span>
                <span className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 rounded-md text-xs font-mono border border-cyan-500/30">Tailwind CSS</span>
                <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 rounded-md text-xs font-mono border border-rose-500/30">AppSec</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Cyber Range Lite</h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                A browser-based security training range offering hands-on browser scenarios (phishing detection, login/SQL injection, and sandboxed XSS labs). Designed with secure iframe execution architecture and real-time payload feedback.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
              <a
                href="https://cyberrangelite.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-lg shadow-md transition flex items-center gap-1.5"
              >
                Launch Live App ↗
              </a>
              <a
                href="https://github.com/brickey-cypher/cyber-range-lite"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-gray-200 font-semibold text-xs sm:text-sm rounded-lg border border-slate-700 transition flex items-center gap-1.5"
              >
                Source Code 📂
              </a>
              <a
                href="/behind-the-scenes#xss-sandboxing"
                className="px-4 py-2.5 bg-purple-900/60 hover:bg-purple-800/80 text-purple-200 font-semibold text-xs sm:text-sm rounded-lg border border-purple-500/40 transition flex items-center gap-1.5 ml-auto"
              >
                Security Architecture / Debug Story →
              </a>
            </div>
          </div>
        </FadeInSection>
      </div>

      <div className="flex items-center justify-between my-8 border-t border-gray-700/60 pt-6">
        <h2 className="text-xl font-semibold text-gray-200">Certification & Incident Reports</h2>
        <button
          aria-label={grid ? 'Switch to scroll view' : 'Switch to grid view'}
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition text-sm"
          onClick={() => setGrid(!grid)}
        >
          {grid ? 'Scroll View' : 'Grid View'}
        </button>
      </div>

      <div
        className={`transition-all ${
          grid
            ? 'grid grid-cols-2 md:grid-cols-3 gap-4 w-full text-[0.75rem] sm:text-sm'
            : 'flex flex-col space-y-4 pb-4 w-full'
        }`}
      >
        {projects.map((p) => (
          <FadeInSection key={p.title}>
            <div
              className={`bg-white rounded-xl shadow-lg p-4 sm:p-6 flex flex-col justify-between ${
                grid ? 'min-w-0' : 'min-w-[90%] sm:min-w-[45%] snap-start shrink-0'
              }`}
            >
              <div>
                <h2 className="text-base sm:text-xl font-semibold mb-2 text-gray-900">{p.title}</h2>
                <p className="text-gray-700 mb-4 text-xs sm:text-sm">{p.description}</p>
              </div>
              <a
                href={p.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block px-3 py-2 bg-blue-600 text-white text-xs sm:text-sm rounded hover:bg-blue-700 transition"
              >
                View Details
              </a>
            </div>
          </FadeInSection>
        ))}
      </div>
    </section>
  );
}

