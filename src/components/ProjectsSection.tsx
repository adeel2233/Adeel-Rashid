import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ExternalLink, Github, Search, Sparkles, X, CheckCircle2, Layers } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { LazyImage } from './LazyImage';

export const ProjectsSection: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'Full Stack', 'AI & Automation', 'WordPress', 'UI/UX'];

  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesTab = activeTab === 'All' || proj.category === activeTab;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <section
      id="projects"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#090D16] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Ambient background mesh */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#10B981]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-[140px] pointer-events-none" />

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
            Selected Works
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mt-5 tracking-tighter uppercase">
            Featured Portfolio &{' '}
            <span className="text-gradient">
              Case Studies
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            Explore a selection of high-performance web applications, custom WordPress stores, and conversion marketing platforms.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 p-3 sm:p-4 rounded-2xl border backdrop-blur-xl ${
            isDark
              ? 'bg-[#111827]/80 border-white/10'
              : 'bg-white border-slate-200 shadow-md shadow-slate-200/50'
          }`}
        >
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                  activeTab === cat
                    ? 'bg-[#10B981] text-slate-950 font-bold shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                    : isDark
                    ? 'text-gray-300 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400' : 'text-slate-400'}`} />
            <input
              type="text"
              placeholder="Search projects or tech..."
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

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group border rounded-3xl overflow-hidden backdrop-blur-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 cursor-pointer ${
                isDark
                  ? 'bg-[#111827]/90 border-white/10 hover:border-[#00F5FF]/50 hover:shadow-[0_15px_35px_rgba(0,245,255,0.15)]'
                  : 'bg-white border-slate-200 hover:border-sky-400 shadow-md shadow-slate-200/50 hover:shadow-xl'
              }`}
              onClick={() => setSelectedProject(proj)}
            >
              {/* Image Container with Overlay */}
              <div className="relative h-52 overflow-hidden bg-slate-900">
                <LazyImage
                  src={proj.image}
                  alt={proj.title}
                  referrerPolicy="no-referrer"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 z-20 bg-gradient-to-t ${isDark ? 'from-[#111827]' : 'from-slate-950/70'} via-transparent to-transparent opacity-80 pointer-events-none`} />

                {/* Category Pill */}
                <div className="absolute top-4 left-4 z-30 px-3 py-1 rounded-full bg-[#0B0F19]/80 border border-white/10 text-[10px] font-mono text-[#00F5FF] backdrop-blur-md">
                  {proj.category}
                </div>

                {/* Featured Star */}
                {proj.featured && (
                  <div className="absolute top-4 right-4 z-30 px-2.5 py-1 rounded-full bg-[#8A2BE2]/80 border border-[#8A2BE2] text-[10px] font-mono text-white flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#00F5FF]" /> FEATURED
                  </div>
                )}
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    className={`text-xl font-bold transition-colors mb-2 ${
                      isDark ? 'text-white group-hover:text-[#00F5FF]' : 'text-slate-900 group-hover:text-sky-600'
                    }`}
                  >
                    {proj.title}
                  </h3>
                  <p className={`text-xs leading-relaxed mb-4 line-clamp-3 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                    {proj.description}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.tags.slice(0, 4).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono border ${
                          isDark
                            ? 'bg-white/5 border-white/5 text-gray-300'
                            : 'bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                    {proj.tags.length > 4 && (
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono ${isDark ? 'bg-white/5 text-gray-400' : 'bg-slate-100 text-slate-500'}`}>
                        +{proj.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Actions Footer */}
                  <div className={`pt-4 border-t flex items-center justify-between text-xs font-mono font-bold ${
                    isDark ? 'border-white/10 text-[#00F5FF]' : 'border-slate-200 text-sky-600'
                  }`}>
                    <span className="group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      View Case Study &rarr;
                    </span>
                    <div className="flex items-center gap-2 text-gray-400">
                      {proj.githubUrl && <Github className="w-4 h-4 hover:text-sky-500 transition-colors" />}
                      {proj.liveUrl && <ExternalLink className="w-4 h-4 hover:text-sky-500 transition-colors" />}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className={`text-center py-16 font-mono text-sm ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
            No projects matched your filter query.
          </div>
        )}
      </div>

      {/* Case Study Modal Popup */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full max-w-4xl max-h-[90vh] border rounded-3xl overflow-y-auto z-10 p-6 sm:p-8 shadow-2xl space-y-6 ${
                isDark ? 'bg-[#0B0F19] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className={`absolute top-6 right-6 p-2 rounded-full transition-colors ${
                  isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
                aria-label="Close Case Study"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Cover Image */}
              <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-gray-900">
                <LazyImage
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#00F5FF]/20 border border-[#00F5FF]/40 text-xs font-mono text-[#00F5FF]">
                    {selectedProject.category}
                  </span>
                  {selectedProject.completionYear && (
                    <span className="text-xs font-mono text-gray-300">
                      Completed: {selectedProject.completionYear}
                    </span>
                  )}
                </div>
              </div>

              {/* Header Title */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
                  {selectedProject.title}
                </h2>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                  {selectedProject.fullDescription || selectedProject.description}
                </p>
              </div>

              {/* Tech Stack Chips */}
              <div className="space-y-2">
                <h4 className={`text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  <Layers className={`w-3.5 h-3.5 ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`} /> Technology Stack Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                        isDark
                          ? 'bg-white/5 border-white/10 text-[#00F5FF]'
                          : 'bg-sky-50 border-sky-200 text-sky-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Problem & Solution Breakdown */}
              {selectedProject.problemStatement && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#111827] border-gray-800' : 'bg-slate-50 border-slate-200'}`}>
                    <h5 className="text-xs font-mono text-red-500 font-bold mb-2 uppercase">The Problem</h5>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{selectedProject.problemStatement}</p>
                  </div>
                  <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#111827] border-gray-800' : 'bg-slate-50 border-slate-200'}`}>
                    <h5 className={`text-xs font-mono font-bold mb-2 uppercase ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`}>The Solution</h5>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{selectedProject.solution}</p>
                  </div>
                </div>
              )}

              {/* Key Results */}
              {selectedProject.results && selectedProject.results.length > 0 && (
                <div className={`p-5 rounded-2xl border space-y-3 ${isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                  <h4 className={`text-xs font-mono font-bold uppercase tracking-wider ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                    Measurable Key Outcomes
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedProject.results.map((res, rIdx) => (
                      <div key={rIdx} className={`flex items-start gap-2 text-xs ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`} />
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className={`pt-4 border-t flex flex-wrap items-center justify-between gap-4 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                <div className="flex items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-[#00F5FF] hover:bg-[#00d8e6] text-black font-bold text-xs flex items-center gap-2 shadow-md"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-5 py-2.5 rounded-xl border font-bold text-xs flex items-center gap-2 ${
                        isDark ? 'bg-white/5 hover:bg-white/10 text-white border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                      }`}
                    >
                      <Github className="w-4 h-4" /> GitHub Repository
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className={`px-4 py-2 text-xs font-mono ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
