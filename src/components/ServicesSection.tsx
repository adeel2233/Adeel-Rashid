import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/portfolioData';
import { Service } from '../types';
import { Code, Globe, Cpu, Server, TrendingUp, Layout, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ServicesSectionProps {
  onSelectService: (service: Service) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className={`w-6 h-6 ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`} />;
      case 'Globe':
        return <Globe className={`w-6 h-6 ${isDark ? 'text-[#8A2BE2]' : 'text-purple-600'}`} />;
      case 'Bot':
        return <Cpu className={`w-6 h-6 ${isDark ? 'text-[#FF0080]' : 'text-pink-600'}`} />;
      case 'Server':
        return <Server className={`w-6 h-6 ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`} />;
      case 'TrendingUp':
        return <TrendingUp className={`w-6 h-6 ${isDark ? 'text-[#8A2BE2]' : 'text-purple-600'}`} />;
      default:
        return <Layout className={`w-6 h-6 ${isDark ? 'text-[#FF0080]' : 'text-pink-600'}`} />;
    }
  };

  return (
    <section
      id="services"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#050816] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#8A2BE2]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00F5FF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={`font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${
              isDark
                ? 'text-[#FF0080] glass-card border-[#FF0080]/30'
                : 'text-pink-700 bg-pink-100/80 border-pink-300'
            }`}
          >
            Services & Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mt-5 tracking-tighter uppercase">
            High-Impact Digital Solutions{' '}
            <span className="text-gradient">
              Tailored for Growth
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            From bespoke full-stack platforms to 100/100 speed-tuned WordPress stores and autonomous Gemini AI bots.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((serv, idx) => (
            <motion.div
              key={serv.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group relative border rounded-3xl p-7 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 ${
                isDark
                  ? 'bg-[#111827]/90 border-white/10 hover:border-[#00F5FF]/50 hover:shadow-[0_15px_35px_rgba(0,245,255,0.15)]'
                  : 'bg-white border-slate-200 hover:border-sky-400 shadow-md shadow-slate-200/50 hover:shadow-xl'
              }`}
            >
              {/* Popular Badge */}
              {serv.popular && (
                <div
                  className={`absolute top-6 right-6 px-3 py-1 rounded-full border text-[10px] font-mono font-bold flex items-center gap-1 ${
                    isDark
                      ? 'bg-gradient-to-r from-[#00F5FF]/20 to-[#8A2BE2]/20 border-[#00F5FF]/40 text-[#00F5FF]'
                      : 'bg-sky-50 border-sky-300 text-sky-700'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-[#FF0080]" /> POPULAR
                </div>
              )}

              <div>
                {/* Icon Circle */}
                <div
                  className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 group-hover:scale-110 transition-all ${
                    isDark
                      ? 'bg-[#0B0F19] border-gray-800 group-hover:border-[#00F5FF]'
                      : 'bg-slate-100 border-slate-200 group-hover:border-sky-500'
                  }`}
                >
                  {getIcon(serv.iconName)}
                </div>

                {/* Title & Short Description */}
                <h3
                  className={`text-xl font-bold mb-2 transition-colors ${
                    isDark ? 'text-white group-hover:text-[#00F5FF]' : 'text-slate-900 group-hover:text-sky-600'
                  }`}
                >
                  {serv.title}
                </h3>
                <p className={`text-xs sm:text-sm mb-6 leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                  {serv.shortDesc}
                </p>

                {/* Feature Bullet List */}
                <ul className={`space-y-2.5 mb-8 text-xs font-mono ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                  {serv.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <CheckCircle className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Inquire Action Button */}
              <button
                onClick={() => onSelectService(serv)}
                className={`w-full py-3 rounded-xl border font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                  isDark
                    ? 'bg-white/5 border-white/10 group-hover:bg-[#00F5FF] group-hover:text-black group-hover:border-[#00F5FF] text-white'
                    : 'bg-slate-100 border-slate-200 text-slate-800 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600'
                }`}
              >
                <span>Inquire Service</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
