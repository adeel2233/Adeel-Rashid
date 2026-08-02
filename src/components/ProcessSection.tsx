import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-[#050816] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00F5FF] font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full glass-card border-[#00F5FF]/30">
            Development Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white mt-5 tracking-tighter uppercase">
            The 7-Step Executional{' '}
            <span className="text-gradient">
              Development Process
            </span>
          </h2>
          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            A structured engineering framework ensuring every project is delivered on schedule with sub-second speeds.
          </p>
        </div>

        {/* Process Horizontal & Vertical Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((stepItem, idx) => (
            <motion.div
              key={stepItem.step}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onMouseEnter={() => soundFx.playHover()}
              className="relative bg-[#111827]/80 border border-white/10 hover:border-[#00F5FF]/50 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,245,255,0.15)] flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
                    {stepItem.step}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#00F5FF] group-hover:animate-ping" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#00F5FF] transition-colors mb-2">
                  {stepItem.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">{stepItem.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>Phase {idx + 1} of 7</span>
                <span className="text-[#00F5FF]">Verified</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
