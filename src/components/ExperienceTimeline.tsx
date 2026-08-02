import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { Briefcase, GraduationCap, MapPin, Sparkles, CheckCircle2, TrendingUp, ShieldCheck, Zap, Layers, Grid } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ExperienceTimeline: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [filter, setFilter] = useState<'all' | 'work' | 'education'>('all');
  const [activeId, setActiveId] = useState<string>(EXPERIENCE_TIMELINE[0].id);
  const [viewMode, setViewMode] = useState<'cards' | 'tabbed'>('cards');

  const filteredItems = EXPERIENCE_TIMELINE.filter(item => {
    if (filter === 'work') return item.type === 'work';
    if (filter === 'education') return item.type === 'education';
    return true;
  });

  const activeExperience = EXPERIENCE_TIMELINE.find(item => item.id === activeId) || EXPERIENCE_TIMELINE[0];

  const STATS = [
    { label: 'Web Apps Shipped', value: '35+', icon: Zap, color: 'text-emerald-400' },
    { label: 'Lighthouse Score Avg', value: '95+', icon: ShieldCheck, color: 'text-indigo-400' },
    { label: 'SEO Traffic Growth', value: '200%+', icon: TrendingUp, color: 'text-amber-400' },
  ];

  return (
    <section
      id="experience"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#090D16] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background ambient glow circles */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[30rem] h-[30rem] bg-[#10B981]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className={`font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border inline-block mb-3 ${
              isDark
                ? 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30'
                : 'text-emerald-700 bg-emerald-100/80 border-emerald-300'
            }`}
          >
            Career Roadmap & Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tighter uppercase">
            Professional Experience &{' '}
            <span className="text-gradient">
              Milestones
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            A proven record bridging full-stack web engineering, custom CMS architecture, technical SEO, and analytical physics.
          </p>
        </div>

        {/* Top Key Performance Metrics Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
          {STATS.map((stat, sIdx) => {
            const IconComp = stat.icon;
            return (
              <div
                key={sIdx}
                className={`p-5 rounded-2xl border backdrop-blur-xl flex items-center justify-between transition-all duration-300 ${
                  isDark
                    ? 'bg-[#111827]/80 border-white/10 hover:border-emerald-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.1)]'
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  <div className={`text-2xl sm:text-3xl font-extrabold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {stat.value}
                  </div>
                  <div className={`text-xs font-mono mt-0.5 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    {stat.label}
                  </div>
                </div>
                <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'}`}>
                  <IconComp className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter & View Mode Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 max-w-5xl mx-auto">
          {/* Filter Categories */}
          <div className={`p-1.5 rounded-2xl border flex items-center gap-1 ${isDark ? 'bg-[#111827] border-white/10' : 'bg-slate-200/70 border-slate-300'}`}>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-[#10B981] text-slate-950 shadow-md shadow-[#10B981]/20'
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({EXPERIENCE_TIMELINE.length})
            </button>
            <button
              onClick={() => setFilter('work')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 flex items-center gap-1.5 ${
                filter === 'work'
                  ? 'bg-[#10B981] text-slate-950 shadow-md shadow-[#10B981]/20'
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Work & Strategy
            </button>
            <button
              onClick={() => setFilter('education')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 flex items-center gap-1.5 ${
                filter === 'education'
                  ? 'bg-[#10B981] text-slate-950 shadow-md shadow-[#10B981]/20'
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Academic
            </button>
          </div>

          {/* Layout Toggle (Grid vs Tabbed) */}
          <div className={`p-1.5 rounded-2xl border flex items-center gap-1 ${isDark ? 'bg-[#111827] border-white/10' : 'bg-slate-200/70 border-slate-300'}`}>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'cards'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Grid className="w-3.5 h-3.5" /> Cards View
            </button>
            <button
              onClick={() => setViewMode('tabbed')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'tabbed'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Detailed View
            </button>
          </div>
        </div>

        {/* View Mode 1: Bento Cards Grid */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className={`group relative rounded-3xl p-7 border backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                      isDark
                        ? 'bg-[#111827]/90 border-white/10 hover:border-[#10B981]/50 hover:shadow-[0_15px_40px_rgba(16,185,129,0.15)]'
                        : 'bg-white border-slate-200 hover:border-emerald-400 shadow-sm hover:shadow-xl'
                    }`}
                  >
                    {/* Gradient Accent Bar */}
                    <div className="absolute top-0 left-8 right-8 h-[3px] bg-gradient-to-r from-[#10B981] via-[#6366F1] to-[#F59E0B] rounded-full opacity-70 group-hover:opacity-100 transition-opacity" />

                    <div>
                      {/* Top Meta Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pt-1">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-mono font-bold border flex items-center gap-1.5 ${
                            item.type === 'education'
                              ? isDark
                                ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                                : 'bg-indigo-50 border-indigo-200 text-indigo-800'
                              : isDark
                              ? 'bg-[#10B981]/10 border-[#10B981]/30 text-[#10B981]'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          }`}
                        >
                          {item.type === 'education' ? (
                            <GraduationCap className="w-3.5 h-3.5" />
                          ) : (
                            <Briefcase className="w-3.5 h-3.5" />
                          )}
                          {item.period}
                        </span>

                        <span className={`text-xs font-mono flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                          <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                          {item.location}
                        </span>
                      </div>

                      {/* Title & Role */}
                      <h3
                        className={`text-xl sm:text-2xl font-bold font-display tracking-tight transition-colors ${
                          isDark ? 'text-white group-hover:text-[#10B981]' : 'text-slate-900 group-hover:text-emerald-600'
                        }`}
                      >
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-2 mt-1 mb-5 flex-wrap">
                        <span className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-[#6366F1]' : 'text-indigo-600'}`}>
                          {item.role}
                        </span>
                        <span className={isDark ? 'text-gray-600' : 'text-slate-300'}>•</span>
                        <span className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                          {item.companyOrContext}
                        </span>
                      </div>

                      {/* Bullet Highlights */}
                      <div className="space-y-2.5 mb-6">
                        {item.description.map((desc, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-[#10B981]' : 'text-emerald-600'}`} />
                            <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>
                              {desc}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Key Outcome Highlight */}
                      {item.highlight && (
                        <div
                          className={`p-3.5 rounded-xl border text-xs font-mono flex items-start gap-2.5 mb-6 ${
                            isDark
                              ? 'bg-[#0B0F19] border-[#10B981]/30 text-emerald-300 shadow-inner'
                              : 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                          }`}
                        >
                          <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                          <span className="font-semibold leading-relaxed">{item.highlight}</span>
                        </div>
                      )}
                    </div>

                    {/* Tech Badges */}
                    <div className={`flex flex-wrap gap-1.5 pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                      {item.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                            isDark
                              ? 'bg-white/5 text-gray-300 border-white/5 hover:border-[#10B981]/40 hover:text-white'
                              : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* View Mode 2: Master-Detail Interactive Split View */}
        {viewMode === 'tabbed' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
            {/* Left Column: Role Selector Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {filteredItems.map((item) => {
                const isSelected = item.id === activeExperience.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 relative ${
                      isSelected
                        ? isDark
                          ? 'bg-[#111827] border-[#10B981] shadow-[0_0_25px_rgba(16,185,129,0.2)]'
                          : 'bg-white border-emerald-500 shadow-lg'
                        : isDark
                        ? 'bg-[#111827]/40 border-white/5 hover:bg-[#111827]/80 hover:border-white/20'
                        : 'bg-slate-100 border-slate-200 hover:bg-white'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-[#10B981] rounded-r-full" />
                    )}
                    <div className="flex items-center justify-between gap-2 text-xs font-mono mb-1.5">
                      <span className={`font-bold ${isSelected ? 'text-[#10B981]' : isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {item.period}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full border border-white/10 opacity-70">
                        {item.type === 'education' ? 'Academic' : 'Experience'}
                      </span>
                    </div>
                    <h4 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {item.title}
                    </h4>
                    <p className={`text-xs mt-1 truncate ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                      {item.role} • {item.companyOrContext}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Selected Role Details Display */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExperience.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`p-8 rounded-3xl border backdrop-blur-xl ${
                    isDark ? 'bg-[#111827] border-white/10' : 'bg-white border-slate-200 shadow-xl'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30">
                      {activeExperience.period}
                    </span>
                    <span className={`text-xs font-mono flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                      {activeExperience.location}
                    </span>
                  </div>

                  <h3 className={`text-2xl sm:text-3xl font-extrabold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {activeExperience.title}
                  </h3>

                  <div className="flex items-center gap-2 mt-2 mb-6 text-sm font-semibold text-[#6366F1]">
                    <span>{activeExperience.role}</span>
                    <span>•</span>
                    <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>{activeExperience.companyOrContext}</span>
                  </div>

                  <div className="space-y-3 mb-6">
                    {activeExperience.description.map((desc, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-3 text-sm leading-relaxed">
                        <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                        <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>{desc}</span>
                      </div>
                    ))}
                  </div>

                  {activeExperience.highlight && (
                    <div className="p-4 rounded-2xl bg-[#0B0F19] border border-[#10B981]/30 text-emerald-300 text-xs font-mono flex items-start gap-3 mb-6">
                      <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{activeExperience.highlight}</span>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10">
                    <div className="text-xs font-mono uppercase text-gray-400 mb-2.5">Key Skills & Tools</div>
                    <div className="flex flex-wrap gap-2">
                      {activeExperience.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                            isDark ? 'bg-[#111827] border-white/10 text-gray-200' : 'bg-slate-100 border-slate-200 text-slate-800'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

