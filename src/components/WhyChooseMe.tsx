import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_ME } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { Zap, Code, Cpu, Search, Bot, Smartphone, Palette, ShieldCheck } from 'lucide-react';

export const WhyChooseMe: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#00F5FF]" />;
      case 'Code':
        return <Code className="w-5 h-5 text-[#8A2BE2]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#FF0080]" />;
      case 'Search':
        return <Search className="w-5 h-5 text-[#00F5FF]" />;
      case 'Bot':
        return <Bot className="w-5 h-5 text-[#8A2BE2]" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-[#FF0080]" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-[#00F5FF]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#8A2BE2]" />;
    }
  };

  return (
    <section className="py-24 bg-[#050816] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#8A2BE2] font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full glass-card border-[#8A2BE2]/30">
            Core Value Pillars
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white mt-5 tracking-tighter uppercase">
            Why Partner With{' '}
            <span className="text-gradient">
              Syed Adeel Rashid?
            </span>
          </h2>
          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Engineered software precision, 95+ PageSpeed performance, and 100% committed communication.
          </p>
        </div>

        {/* 8 Pillar Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ME.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onMouseEnter={() => soundFx.playHover()}
              className="group bg-[#111827]/80 border border-white/10 hover:border-[#00F5FF]/50 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,245,255,0.15)] hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0B0F19] border border-gray-800 flex items-center justify-center mb-5 group-hover:border-[#00F5FF] transition-colors">
                {getIcon(pillar.icon)}
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-[#00F5FF] transition-colors mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
