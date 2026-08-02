import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const TestimonialsSection: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [currentIdx, setCurrentIdx] = useState(0);

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#050816] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background Lighting */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-[#00F5FF]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#8A2BE2]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={`font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${
              isDark
                ? 'text-[#00F5FF] glass-card border-[#00F5FF]/30'
                : 'text-sky-700 bg-sky-100/80 border-sky-300'
            }`}
          >
            Client Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mt-5 tracking-tighter uppercase">
            Trusted by Founders &{' '}
            <span className="text-gradient">
              International Clients
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            What clients across the United States, United Kingdom, UAE, and Europe say about working with Syed Adeel Rashid.
          </p>
        </div>

        {/* Testimonials Interactive Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={TESTIMONIALS[currentIdx].id}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.4 }}
              className={`border rounded-3xl p-8 sm:p-12 backdrop-blur-2xl relative transition-all ${
                isDark
                  ? 'bg-[#111827]/90 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-white'
                  : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50 text-slate-900'
              }`}
            >
              <Quote className={`w-12 h-12 absolute top-8 right-8 pointer-events-none ${isDark ? 'text-[#00F5FF]/20' : 'text-sky-200'}`} />

              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(TESTIMONIALS[currentIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className={`text-base sm:text-lg md:text-xl font-medium leading-relaxed mb-8 italic ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>
                &quot;{TESTIMONIALS[currentIdx].content}&quot;
              </blockquote>

              {/* Client Profile Footer */}
              <div className={`flex flex-wrap items-center justify-between gap-4 pt-6 border-t ${isDark ? 'border-white/10' : 'border-slate-100'}`}>
                <div className="flex items-center gap-4">
                  <img
                    src={TESTIMONIALS[currentIdx].avatar}
                    alt={TESTIMONIALS[currentIdx].name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-full object-cover border-2 border-sky-500"
                  />
                  <div>
                    <h4 className="text-base font-bold flex items-center gap-2">
                      <span>{TESTIMONIALS[currentIdx].name}</span>
                      <CheckCircle2 className={`w-4 h-4 ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`} />
                    </h4>
                    <p className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      {TESTIMONIALS[currentIdx].role} | <span className={isDark ? 'text-[#8A2BE2]' : 'text-purple-600'}>{TESTIMONIALS[currentIdx].company}</span>
                    </p>
                  </div>
                </div>

                <div
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono border ${
                    isDark
                      ? 'bg-white/5 border-white/10 text-gray-300'
                      : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  Project: <span className={`font-semibold ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`}>{TESTIMONIALS[currentIdx].projectType}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`h-2 rounded-full transition-all ${
                    currentIdx === i
                      ? isDark ? 'w-8 bg-[#00F5FF]' : 'w-8 bg-sky-600'
                      : isDark ? 'w-2 bg-gray-700' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className={`p-3 rounded-xl border transition-colors ${
                  isDark
                    ? 'bg-[#111827] border-gray-800 text-white hover:border-[#00F5FF] hover:text-[#00F5FF]'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-sky-500 hover:text-sky-600 shadow-sm'
                }`}
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className={`p-3 rounded-xl border transition-colors ${
                  isDark
                    ? 'bg-[#111827] border-gray-800 text-white hover:border-[#00F5FF] hover:text-[#00F5FF]'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-sky-500 hover:text-sky-600 shadow-sm'
                }`}
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
