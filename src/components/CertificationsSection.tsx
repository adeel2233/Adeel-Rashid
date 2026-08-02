import React from 'react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { Award, Globe, Bot, TrendingUp, ExternalLink } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bot':
        return <Bot className="w-5 h-5 text-[#00F5FF]" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-[#8A2BE2]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-[#FF0080]" />;
      default:
        return <Award className="w-5 h-5 text-[#00F5FF]" />;
    }
  };

  return (
    <section className="py-20 bg-[#050816] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#00F5FF] font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full glass-card border-[#00F5FF]/30">
            Professional Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white mt-5 tracking-tighter uppercase">
            Verified Certifications &{' '}
            <span className="text-gradient">
              Diplomas
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onMouseEnter={() => soundFx.playHover()}
              className="bg-[#111827]/80 border border-white/10 hover:border-[#00F5FF]/50 rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,245,255,0.15)] flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0B0F19] border border-gray-800 flex items-center justify-center mb-4 group-hover:border-[#00F5FF] transition-colors">
                  {getIcon(cert.icon)}
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#00F5FF] transition-colors mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-400 font-mono mb-4">
                  {cert.issuer} ({cert.date})
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {cert.skills.map((sk, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-gray-300"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#00F5FF]">
                <span>Verified Badge</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
