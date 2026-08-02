import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../data/portfolioData';
import { Code, Server, Globe, Cpu, Wrench, TrendingUp, Search, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const SkillsSection: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Frontend', 'CMS', 'Marketing'];

  const categoryIcons: Record<string, React.ReactNode> = {
    All: <Sparkles className="w-3.5 h-3.5" />,
    Frontend: <Code className="w-3.5 h-3.5" />,
    CMS: <Globe className="w-3.5 h-3.5" />,
    Marketing: <TrendingUp className="w-3.5 h-3.5" />,
  };

  const filteredSkills = SKILLS.filter((skill) => {
    const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="skills"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#090D16] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background ambient mesh */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#10B981]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className={`font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${
              isDark
                ? 'text-[#10B981] glass-card border-[#10B981]/30'
                : 'text-emerald-700 bg-emerald-100/80 border-emerald-300'
            }`}
          >
            Skills & Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mt-5 tracking-tighter uppercase">
            Core Expertise &{' '}
            <span className="text-gradient">
              Technical Matrix
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            Mastery focused on high-performance website development, custom WordPress CMS solutions, technical SEO, and ROI-driven digital marketing strategy.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div
          className={`flex flex-col md:flex-row items-center justify-between gap-4 mb-10 p-3 sm:p-4 rounded-2xl border backdrop-blur-xl ${
            isDark
              ? 'bg-[#111827]/80 border-white/10'
              : 'bg-white border-slate-200 shadow-md shadow-slate-200/50'
          }`}
        >
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#10B981] via-[#6366F1] to-[#F59E0B] text-slate-950 font-bold shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                    : isDark
                    ? 'text-gray-300 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {categoryIcons[cat]}
                <span>{cat}</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400' : 'text-slate-400'}`} />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs transition-colors focus:outline-none focus:border-[#10B981] ${
                isDark
                  ? 'bg-[#0B0F19] border-gray-800 text-white placeholder-gray-500'
                  : 'bg-slate-100 border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>
        </div>

        {/* Animated Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className={`group border rounded-2xl p-5 backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between ${
                isDark
                  ? 'bg-[#111827]/90 border-white/10 hover:border-[#10B981]/50'
                  : 'bg-white border-slate-200 hover:border-emerald-400 shadow-sm'
              }`}
            >
              <div>
                {/* Top Badge & Level % */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono uppercase tracking-wider ${
                      isDark
                        ? 'bg-white/5 border-white/10 text-gray-400'
                        : 'bg-slate-100 border-slate-200 text-slate-600'
                    }`}
                  >
                    {skill.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#10B981]">
                    {skill.level}%
                  </span>
                </div>

                {/* Skill Name */}
                <h3 className={`text-base font-bold transition-colors mb-1 ${isDark ? 'text-white group-hover:text-[#10B981]' : 'text-slate-900 group-hover:text-emerald-600'}`}>
                  {skill.name}
                </h3>
                <p className={`text-xs mb-4 line-clamp-2 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{skill.description}</p>
              </div>

              {/* Progress Bar */}
              <div>
                <div className={`w-full h-2 rounded-full overflow-hidden border p-[1px] ${isDark ? 'bg-[#0B0F19] border-gray-800' : 'bg-slate-100 border-slate-300'}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#10B981] via-[#6366F1] to-[#F59E0B]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-16 text-gray-500 font-mono text-sm">
            No matching skills found for &quot;{searchQuery}&quot;. Try another search keyword!
          </div>
        )}
      </div>
    </section>
  );
};

