import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Twitter, CheckCircle2, Mail, Phone, MapPin, Sparkles, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer
      className={`border-t pt-16 pb-12 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#060911] border-white/10 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
      }`}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#10B981]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
          {/* Logo & Bio Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 font-display font-bold text-xl tracking-tighter">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#10B981] via-[#6366F1] to-[#F59E0B] flex items-center justify-center text-slate-950 font-display font-extrabold text-sm shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                AR
              </span>
              <span className="uppercase font-extrabold tracking-tight">
                ADEEL <span className={isDark ? 'text-[#10B981]' : 'text-emerald-600'}>RASHID</span>
              </span>
            </div>

            <p className={`text-xs leading-relaxed font-sans max-w-sm ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
              Full Stack Web Developer & Digital Marketing Strategist. Combining analytical problem solving with custom React, WordPress CMS, technical SEO, and ROI-driven marketing funnels.
            </p>

            {/* Availability Pill */}
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono border ${
              isDark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-emerald-50 border-emerald-300 text-emerald-700'
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Freelance & Growth Projects</span>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-2 rounded-xl transition-all hover:scale-105 flex items-center gap-2 text-xs font-mono font-bold ${
                  isDark
                    ? 'bg-white/5 hover:bg-[#10B981] hover:text-slate-950 text-gray-300 border border-white/5'
                    : 'bg-white hover:bg-emerald-600 hover:text-white text-slate-700 border border-slate-200 shadow-sm'
                }`}
                aria-label="GitHub Profile"
                title="View GitHub Profile (@adeelrashid)"
              >
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt="Adeel Rashid GitHub Avatar"
                  className="w-4 h-4 rounded-full object-cover border border-[#10B981]"
                />
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-xl transition-all hover:scale-105 ${
                  isDark
                    ? 'bg-white/5 hover:bg-[#6366F1] hover:text-white text-gray-400 border border-white/5'
                    : 'bg-white hover:bg-indigo-600 hover:text-white text-slate-600 border border-slate-200 shadow-sm'
                }`}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-xl transition-all hover:scale-105 ${
                  isDark
                    ? 'bg-white/5 hover:bg-[#F59E0B] hover:text-slate-950 text-gray-400 border border-white/5'
                    : 'bg-white hover:bg-amber-600 hover:text-white text-slate-600 border border-slate-200 shadow-sm'
                }`}
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 font-mono text-xs">
            <div>
              <h4 className={`font-bold mb-3 uppercase tracking-wider text-[11px] ${isDark ? 'text-[#10B981]' : 'text-emerald-600'}`}>
                Navigation
              </h4>
              <ul className={`space-y-2.5 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                <li><a href="#hero" className="hover:text-emerald-500 transition-colors flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-emerald-500" /> Home</a></li>
                <li><a href="#about" className="hover:text-emerald-500 transition-colors">About Story</a></li>
                <li><a href="#experience" className="hover:text-emerald-500 transition-colors">Experience</a></li>
                <li><a href="#skills" className="hover:text-emerald-500 transition-colors">Skill Matrix</a></li>
                <li><a href="#services" className="hover:text-emerald-500 transition-colors">Services</a></li>
              </ul>
            </div>

            <div>
              <h4 className={`font-bold mb-3 uppercase tracking-wider text-[11px] ${isDark ? 'text-[#6366F1]' : 'text-indigo-600'}`}>
                Explore
              </h4>
              <ul className={`space-y-2.5 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                <li><a href="#projects" className="hover:text-indigo-500 transition-colors">Case Studies</a></li>
                <li><a href="#testimonials" className="hover:text-indigo-500 transition-colors">Testimonials</a></li>
                <li><a href="#process" className="hover:text-indigo-500 transition-colors">7-Step Process</a></li>
                <li><a href="#blog" className="hover:text-indigo-500 transition-colors">Articles & Guides</a></li>
                <li><a href="#contact" className="hover:text-indigo-500 transition-colors">Contact Form</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Column & Direct Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className={`font-bold font-mono text-xs uppercase tracking-wider ${isDark ? 'text-[#F59E0B]' : 'text-amber-600'}`}>
              Stay Connected & Updated
            </h4>
            <p className={`text-xs font-sans ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
              Subscribe to get actionable web dev insights, digital marketing strategies, and project highlights.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 text-xs font-mono flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Subscribed successfully!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-emerald-500 ${
                    isDark
                      ? 'bg-[#090D16] border-gray-800 text-white placeholder-gray-500'
                      : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
                <button
                  type="submit"
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 ${
                    isDark
                      ? 'bg-gradient-to-r from-[#10B981] to-[#6366F1] text-slate-950 font-extrabold hover:opacity-95'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" /> Join
                </button>
              </form>
            )}

            {/* Quick Contact Info */}
            <div className={`pt-2 space-y-2 text-xs font-mono ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline">{PERSONAL_INFO.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:underline">{PERSONAL_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{PERSONAL_INFO.location} ({PERSONAL_INFO.timeZone})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Back To Top */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
          <div>
            © {new Date().getFullYear()} <strong className={isDark ? 'text-white' : 'text-slate-900'}>Syed Muhammad Adeel Rashid</strong>. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Crafted with React, Vite & Tailwind CSS</span>
            <button
              onClick={scrollToTop}
              className={`p-2.5 rounded-xl border transition-all flex items-center gap-1 hover:scale-105 ${
                isDark
                  ? 'bg-white/5 hover:bg-[#10B981] hover:text-slate-950 text-white border-white/10 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                  : 'bg-white hover:bg-emerald-600 hover:text-white text-slate-800 border-slate-200 shadow-sm'
              }`}
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
