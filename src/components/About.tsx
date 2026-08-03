import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, STATS, EDUCATION_DATA } from '../data/portfolioData';
import { GraduationCap, Target, Eye, CheckCircle, Github, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { LazyImage } from './LazyImage';

export const About: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="about"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#090D16] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#10B981]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={`font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${
              isDark
                ? 'text-[#10B981] glass-card border-[#10B981]/30'
                : 'text-emerald-700 bg-emerald-100/80 border-emerald-300'
            }`}
          >
            About Story
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mt-5 tracking-tighter uppercase">
            Analytical Physics Rigor Meets{' '}
            <span className="text-gradient">
              Web & Digital Marketing Strategy
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            Discover the mindset, technical precision, and marketing insight driving every high-converting digital platform I build.
          </p>
        </div>

        {/* Main Grid: Profile & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Profile Card & Physics Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl p-1.5 bg-gradient-to-b from-[#10B981]/50 via-[#6366F1]/40 to-[#F59E0B]/40 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
              <div className={`rounded-[22px] p-4 overflow-hidden relative ${isDark ? 'bg-[#0B0F19]' : 'bg-white'}`}>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden rounded-xl border border-white/10 group block cursor-pointer"
                  title="Click to view GitHub Profile (@adeelrashid)"
                >
                  <LazyImage
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.fullName}
                    referrerPolicy="no-referrer"
                    containerClassName="w-full h-[420px]"
                    className="w-full h-[420px] object-cover object-top rounded-xl shadow-2xl transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Hover Overlay with GitHub Link Prompt */}
                  <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[3px] flex flex-col items-center justify-center gap-2.5 text-white p-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#10B981]/20 border border-[#10B981] flex items-center justify-center text-[#10B981] shadow-lg">
                      <Github className="w-6 h-6 animate-bounce" />
                    </div>
                    <span className="font-display font-bold text-base tracking-wide text-white">
                      Visit GitHub Profile
                    </span>
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 bg-black/40 px-3 py-1 rounded-full border border-emerald-500/30">
                      github.com/adeelrashid <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>

                  {/* Floating Top GitHub Verified Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-[#0B0F19]/90 border border-[#10B981]/60 backdrop-blur-md text-emerald-400 text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-lg group-hover:border-[#10B981] transition-colors">
                    <Github className="w-3.5 h-3.5 text-white" />
                    <span>GitHub @adeelrashid</span>
                  </div>
                </a>

                {/* Physics Foundation Floating Badge */}
                <div
                  className={`mt-4 p-4 rounded-xl border backdrop-blur-md flex items-center gap-3 ${
                    isDark
                      ? 'bg-[#111827]/90 border-[#10B981]/30 text-white'
                      : 'bg-slate-100/90 border-slate-300 text-slate-900'
                  }`}
                >
                  <div className="w-12 h-12 rounded-lg bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-[#10B981]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{EDUCATION_DATA.degree}</h4>
                    <p className={`text-xs font-mono mt-0.5 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                      {EDUCATION_DATA.focus}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Professional Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div
              className={`border rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-xl ${
                isDark
                  ? 'bg-[#111827]/80 border-white/10 text-gray-300'
                  : 'bg-white border-slate-200 text-slate-700 shadow-slate-200/50'
              }`}
            >
              <h3 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                <span>The Story & Strategy</span>
                <span className="w-8 h-[2px] bg-[#10B981]" />
              </h3>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed">
                <p>
                  I am <strong className={isDark ? 'text-white' : 'text-slate-900'}>{PERSONAL_INFO.fullName}</strong>, a Full Stack Web Developer, WordPress Specialist, and Digital Marketing Strategist based in <span className="text-[#10B981] font-semibold">Pakistan</span>.
                </p>
                <p>
                  My foundational academic background in <strong className={isDark ? 'text-white font-medium' : 'text-slate-900 font-medium'}>Physics (MPhil)</strong> equipped me with advanced mathematical modeling, quantitative analysis, and systematic logic. I apply these analytical principles directly to web architecture, data optimization, and conversion-driven marketing funnels.
                </p>
                <p>
                  Whether engineering custom React and Next.js web platforms, crafting high-converting WordPress & WooCommerce portals, or leading technical SEO and digital brand campaigns, my focus is always on sub-second load times, search engine dominance, and measurable business growth.
                </p>
              </div>

              {/* Core Values Bullets */}
              <div className={`mt-6 pt-6 border-t grid grid-cols-1 sm:grid-cols-2 gap-3 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                {PERSONAL_INFO.values.map((val, idx) => (
                  <div key={idx} className={`flex items-center gap-2 text-xs font-mono ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                    <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={`p-5 rounded-2xl border transition-colors ${isDark ? 'bg-[#0B0F19] border-gray-800 hover:border-[#10B981]/50' : 'bg-white border-slate-200 hover:border-emerald-400 shadow-sm'}`}>
                <div className="flex items-center gap-2 text-[#10B981] font-bold text-sm mb-2">
                  <Target className="w-4 h-4" /> Mission
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{PERSONAL_INFO.mission}</p>
              </div>

              <div className={`p-5 rounded-2xl border transition-colors ${isDark ? 'bg-[#0B0F19] border-gray-800 hover:border-[#6366F1]/50' : 'bg-white border-slate-200 hover:border-indigo-400 shadow-sm'}`}>
                <div className="flex items-center gap-2 text-[#6366F1] font-bold text-sm mb-2">
                  <Eye className="w-4 h-4" /> Vision
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{PERSONAL_INFO.vision}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Banner */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-5 rounded-2xl border text-center transition-all hover:scale-[1.03] group ${
                isDark
                  ? 'bg-[#111827]/90 border-white/10 hover:border-[#10B981]/50'
                  : 'bg-white border-slate-200 hover:border-emerald-400 shadow-sm'
              }`}
            >
              <div className={`text-3xl sm:text-4xl font-extrabold font-mono transition-colors ${isDark ? 'text-white group-hover:text-[#10B981]' : 'text-slate-900 group-hover:text-emerald-600'}`}>
                {stat.value}
                <span className="text-[#F59E0B]">{stat.suffix}</span>
              </div>
              <div className={`text-xs font-bold mt-1 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{stat.label}</div>
              <div className={`text-[11px] mt-0.5 hidden sm:block ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

