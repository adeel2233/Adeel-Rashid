import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { HeroSphere } from './3D/HeroSphere';
import { ArrowRight, Download, Sparkles, Terminal, Code2, Cpu, CheckCircle2, Send, Github, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const titles = [
    'Full Stack Web Developer',
    'Digital Marketing Strategist',
    'WordPress & WooCommerce Expert',
    'Technical SEO Specialist',
    'Conversion Growth Architect',
    'UI/UX & Web Designer',
  ];

  const [titleIdx, setTitleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect
  useEffect(() => {
    const currentTitle = titles[titleIdx];
    let speed = isDeleting ? 40 : 85;

    if (!isDeleting && displayText === currentTitle) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting
          ? currentTitle.substring(0, prev.length - 1)
          : currentTitle.substring(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIdx]);

  return (
    <section
      id="hero"
      className={`relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#050816] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background Gradient Mesh & Grid */}
      <div
        className={`absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none ${
          !isDark && 'opacity-40'
        }`}
      />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6366F1]/15 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#10B981]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Status Pill */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono mb-6 transition-all ${
              isDark
                ? 'glass-card border-[#10B981]/40 text-[#10B981] shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                : 'bg-white border-emerald-300 text-emerald-700 shadow-md shadow-emerald-100'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
            <span className="font-display font-bold tracking-wider uppercase text-[11px]">
              Available for Freelance & Global Projects
            </span>
          </div>

          {/* Subtitle */}
          <h3
            className={`font-display font-medium text-sm sm:text-base tracking-widest uppercase mb-2 ${
              isDark ? 'text-gray-400' : 'text-slate-500'
            }`}
          >
            Hello, I&apos;m
          </h3>

          {/* Bold Typography Massive Name */}
          <h1
            className={`font-display font-extrabold text-4xl sm:text-6xl md:text-7xl xl:text-8xl tracking-tighter leading-[0.9] mb-6 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            SYED <br />
            <span className="text-gradient">MUHAMMAD</span> <br />
            ADEEL RASHID
          </h1>

          {/* Typing Headline */}
          <div className={`h-10 sm:h-12 flex items-center text-lg sm:text-2xl md:text-3xl font-display font-bold mb-6 tracking-tight ${
            isDark ? 'text-[#10B981]' : 'text-emerald-700'
          }`}>
            <span>{displayText}</span>
            <span className="w-1.5 h-7 bg-[#F59E0B] ml-1 animate-pulse" />
          </div>

          {/* Intro Description */}
          <p
            className={`text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mb-8 ${
              isDark ? 'text-gray-300' : 'text-slate-600'
            }`}
          >
            Full Stack Web Developer & Digital Marketing Strategist with an{' '}
            <strong className={isDark ? 'text-white font-semibold' : 'text-slate-900 font-semibold'}>
              MPhil in Physics
            </strong>
            . Fusing analytical problem solving with React, WordPress CMS craftsmanship, technical SEO, and ROI-driven marketing funnels.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            {/* Hire Me CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const contactEl = document.getElementById('contact');
                if (contactEl) {
                  contactEl.scrollIntoView({ behavior: 'smooth' });
                  setTimeout(() => {
                    const inputEl = document.getElementById('contact-name-input');
                    if (inputEl) inputEl.focus();
                  }, 400);
                } else {
                  window.location.hash = 'contact';
                }
              }}
              className={`group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all transform hover:-translate-y-0.5 cursor-pointer ${
                isDark
                  ? 'bg-gradient-to-r from-[#10B981] via-[#6366F1] to-[#F59E0B] text-slate-950 font-extrabold shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_35px_rgba(99,102,241,0.6)]'
                  : 'bg-gradient-to-r from-emerald-600 via-indigo-600 to-amber-600 text-white shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30'
              }`}
            >
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <span>Hire Me</span>
            </a>

            {/* Download Resume */}
            <button
              onClick={onOpenResume}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border font-semibold text-sm transition-all transform hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-[#111827] border-gray-700 text-white hover:border-[#10B981] hover:text-[#10B981]'
                  : 'bg-white border-slate-300 text-slate-800 hover:border-emerald-500 hover:text-emerald-600 shadow-sm'
              }`}
            >
              <Download className={`w-4 h-4 ${isDark ? 'text-[#10B981]' : 'text-emerald-600'}`} />
              <span>Download CV</span>
            </button>

            {/* View Projects */}
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const projectsEl = document.getElementById('projects');
                if (projectsEl) {
                  projectsEl.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.hash = 'projects';
                }
              }}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border font-semibold text-sm transition-all cursor-pointer ${
                isDark
                  ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Quick Credibility Badges */}
          <div
            className={`mt-10 pt-6 border-t flex flex-wrap items-center gap-6 text-xs font-mono ${
              isDark ? 'border-white/10 text-gray-400' : 'border-slate-200 text-slate-600'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Full Stack Development
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#6366F1]" /> WordPress & WooCommerce
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" /> Digital Marketing & SEO
            </span>
          </div>
        </motion.div>

        {/* Right Column: 3D Sphere & Developer Terminal Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="lg:col-span-5 relative flex flex-col items-center justify-center"
        >
          {/* 3D WebGL Sphere Canvas */}
          <div className="w-full relative">
            <HeroSphere />

            {/* Floating Tech Badges */}
            <div className="absolute top-4 left-0 px-3 py-1.5 rounded-xl bg-[#0B0F19]/90 border border-[#10B981]/40 backdrop-blur-md text-xs font-mono text-white flex items-center gap-2 shadow-xl animate-bounce">
              <Code2 className="w-4 h-4 text-[#10B981]" />
              <span>Web Engineering</span>
            </div>

            <div className="absolute bottom-6 right-0 px-3 py-1.5 rounded-xl bg-[#0B0F19]/90 border border-[#F59E0B]/40 backdrop-blur-md text-xs font-mono text-white flex items-center gap-2 shadow-xl">
              <Cpu className="w-4 h-4 text-[#F59E0B]" />
              <span>SEO & Growth Marketing</span>
            </div>
          </div>

          {/* Interactive Developer Terminal Box */}
          <div
            className={`w-full mt-4 rounded-2xl p-4 shadow-2xl backdrop-blur-xl font-mono text-xs border ${
              isDark
                ? 'bg-[#0B0F19]/90 border-gray-800 text-gray-300'
                : 'bg-slate-900 border-slate-800 text-slate-200 shadow-slate-300'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-800 text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-[11px] text-gray-300">adeel_rashid.config.ts</span>
              </div>
              <Terminal className="w-4 h-4 text-[#10B981]" />
            </div>

            <div className="pt-3 space-y-1">
              <p className="text-gray-500">// Analytical Web Development & Digital Marketing</p>
              <p>
                <span className="text-[#F59E0B]">const</span> expert = &#123;
              </p>
              <p className="pl-4">
                name: <span className="text-[#10B981]">&quot;Syed Muhammad Adeel Rashid&quot;</span>,
              </p>
              <p className="pl-4">
                degree: <span className="text-[#6366F1]">&quot;MPhil Physics&quot;</span>,
              </p>
              <p className="pl-4">
                specialization: [<span className="text-emerald-400">&quot;Full Stack Web&quot;</span>, <span className="text-emerald-400">&quot;WordPress&quot;</span>, <span className="text-emerald-400">&quot;Digital Marketing&quot;</span>],
              </p>
              <p className="pl-4">
                location: <span className="text-amber-400">&quot;Pakistan&quot;</span>,
              </p>
              <p className="pl-4">
                github: <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline font-semibold tracking-wide inline-flex items-center gap-1">&quot;github.com/adeelrashid&quot; <ExternalLink className="w-3 h-3 text-[#10B981]" /></a>,
              </p>
              <p className="pl-4">
                status: <span className="text-[#10B981]">&quot;Ready for Next Growth Project&quot;</span>
              </p>
              <p>&#125;;</p>
            </div>

            {/* GitHub Profile Banner Footer */}
            <div className="mt-3 pt-3 border-t border-gray-800 flex items-center justify-between">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[11px] text-gray-300 hover:text-emerald-400 transition-colors group"
                title="View GitHub Profile (@adeelrashid)"
              >
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt="Adeel Rashid GitHub"
                  className="w-5 h-5 rounded-full object-cover object-top border border-[#10B981]"
                />
                <Github className="w-3.5 h-3.5 text-[#10B981] group-hover:scale-110 transition-transform" />
                <span className="font-mono">github.com/adeelrashid</span>
              </a>
              <span className="text-[10px] text-gray-500 font-mono">Verified Developer</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

