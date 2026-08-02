import React from 'react';
import { motion } from 'motion/react';
import { Github, GitCommit, Star, GitFork, ExternalLink, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const GithubActivity: React.FC = () => {
  // Generate a matrix of 12 weeks x 7 days for contribution graph visualization
  const weeks = 16;
  const daysPerWeek = 7;
  const contributionGrid: number[][] = [];

  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < daysPerWeek; d++) {
      // Create realistic density pattern
      const level = Math.random() > 0.3 ? Math.floor(Math.random() * 4) + 1 : 0;
      week.push(level);
    }
    contributionGrid.push(week);
  }

  const getColorClass = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-[#00F5FF]/30 border-[#00F5FF]/40';
      case 2:
        return 'bg-[#00F5FF]/60 border-[#00F5FF]/70';
      case 3:
        return 'bg-[#8A2BE2] border-[#8A2BE2]';
      case 4:
        return 'bg-[#FF0080] border-[#FF0080]';
      default:
        return 'bg-white/5 border-white/5';
    }
  };

  return (
    <section className="py-20 bg-[#050816] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#111827]/80 border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0B0F19] border border-[#00F5FF]/40 flex items-center justify-center">
                <Github className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>GitHub Open Source Activity</span>
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                </h3>
                <p className="text-xs text-gray-400 font-mono mt-0.5">
                  @adeelrashid • 520+ contributions in the last year
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-mono flex items-center gap-2 transition-all"
            >
              <ExternalLink className="w-4 h-4 text-[#00F5FF]" /> View GitHub Profile
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 text-center font-mono">
            <div className="p-3 rounded-xl bg-[#0B0F19] border border-gray-800">
              <div className="text-lg font-bold text-[#00F5FF]">45+</div>
              <div className="text-[11px] text-gray-400">Repositories</div>
            </div>
            <div className="p-3 rounded-xl bg-[#0B0F19] border border-gray-800">
              <div className="text-lg font-bold text-[#8A2BE2]">180+</div>
              <div className="text-[11px] text-gray-400">Stars Earned</div>
            </div>
            <div className="p-3 rounded-xl bg-[#0B0F19] border border-gray-800">
              <div className="text-lg font-bold text-[#FF0080]">850+</div>
              <div className="text-[11px] text-gray-400">Total Commits</div>
            </div>
            <div className="p-3 rounded-xl bg-[#0B0F19] border border-gray-800">
              <div className="text-lg font-bold text-green-400">99.2%</div>
              <div className="text-[11px] text-gray-400">Pass Rate</div>
            </div>
          </div>

          {/* Contribution Heatmap Representation */}
          <div className="p-4 rounded-2xl bg-[#0B0F19] border border-gray-800 overflow-x-auto">
            <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-3">
              <span>Contribution Matrix (Recent 16 Weeks)</span>
              <div className="flex items-center gap-1.5 text-[10px]">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded bg-white/5" />
                <div className="w-2.5 h-2.5 rounded bg-[#00F5FF]/30" />
                <div className="w-2.5 h-2.5 rounded bg-[#00F5FF]" />
                <div className="w-2.5 h-2.5 rounded bg-[#8A2BE2]" />
                <div className="w-2.5 h-2.5 rounded bg-[#FF0080]" />
                <span>More</span>
              </div>
            </div>

            <div className="flex gap-1.5 min-w-[500px]">
              {contributionGrid.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5 flex-1">
                  {week.map((level, dIdx) => (
                    <div
                      key={dIdx}
                      className={`h-3.5 rounded-[3px] border transition-transform hover:scale-125 ${getColorClass(
                        level
                      )}`}
                      title={`Activity level: ${level}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
