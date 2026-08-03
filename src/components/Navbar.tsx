import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Menu, X, Clock, MapPin, Sun, Moon, Atom, Calculator, Github } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pkTime, setPkTime] = useState('');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (height > 0) {
        setScrollProgress((winScroll / height) * 100);
      }

      const sections = ['hero', ...navLinks.map((l) => l.href.substring(1))];
      const scrollPos = window.scrollY + 200;

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setPkTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Indicator Line */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-50">
        <div
          className="h-full bg-gradient-to-r from-[#10B981] via-[#6366F1] to-[#F59E0B]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Navbar */}
      <header
        className={`fixed top-3 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-40 transition-all duration-300 rounded-2xl ${
          scrolled
            ? isDark
              ? 'bg-[#050816]/90 backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-2.5 px-4 md:px-6'
              : 'bg-white/90 backdrop-blur-xl border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.08)] py-2.5 px-4 md:px-6'
            : isDark
            ? 'bg-[#050816]/40 backdrop-blur-md border border-white/5 py-4 px-4 md:px-8'
            : 'bg-white/60 backdrop-blur-md border border-slate-200 py-4 px-4 md:px-8'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo with Profile Pic */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className={`group flex items-center gap-2.5 font-display font-bold text-lg md:text-xl tracking-tighter ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            <img
              src={PERSONAL_INFO.profileImage}
              alt={PERSONAL_INFO.fullName}
              className="w-9 h-9 rounded-full object-cover object-top border-2 border-[#10B981] shadow-[0_0_15px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-transform"
            />
            <span className="hidden sm:inline uppercase font-extrabold tracking-tight">
              ADEEL <span className={isDark ? 'text-[#10B981]' : 'text-emerald-600'}>RASHID</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all relative ${
                    isActive
                      ? isDark
                        ? 'text-[#10B981] bg-white/5'
                        : 'text-emerald-600 bg-emerald-50'
                      : isDark
                      ? 'text-gray-300 hover:text-white hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navActiveUnderline"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#10B981] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Utilities (Live Clock, Dark/Light Theme Toggle, Resume) */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Live Clock & Location Badge */}
            <div
              className={`hidden xl:flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-all ${
                isDark
                  ? 'bg-[#0B0F19]/90 border-[#10B981]/30 text-gray-200 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : 'bg-emerald-50/90 border-emerald-300 text-emerald-950 shadow-sm'
              }`}
            >
              <span className="flex items-center gap-1.5 font-bold text-[#10B981]">
                <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
                <span className="tracking-wide">PK</span>
              </span>
              <span className={isDark ? 'text-gray-600' : 'text-emerald-300'}>|</span>
              <span className="flex items-center gap-1.5 font-semibold text-emerald-400 dark:text-emerald-300">
                <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                <span className={isDark ? 'text-emerald-300' : 'text-emerald-800'}>{pkTime || 'PKT'}</span>
              </span>
            </div>

            {/* Dark/Light Theme Switcher */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all ${
                isDark
                  ? 'bg-white/5 border-white/10 text-amber-300 hover:bg-white/10'
                  : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
              }`}
              title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              aria-label="Toggle Theme Mode"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* GitHub Profile Button with Avatar */}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all text-xs font-mono font-bold ${
                isDark
                  ? 'bg-white/5 border-white/10 text-gray-200 hover:border-[#10B981]/60 hover:text-emerald-400'
                  : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200 hover:text-emerald-700'
              }`}
              title="View GitHub Profile (@adeelrashid)"
            >
              <img
                src={PERSONAL_INFO.profileImage}
                alt="GitHub Avatar"
                className="w-4 h-4 rounded-full object-cover border border-[#10B981]"
              />
              <Github className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="hidden xl:inline">GitHub</span>
            </a>

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-slate-950 font-bold text-xs transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CV</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl border ${
                isDark
                  ? 'bg-white/5 border-white/10 text-gray-200'
                  : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed inset-x-4 top-20 z-30 lg:hidden rounded-2xl p-6 shadow-2xl flex flex-col gap-4 border ${
              isDark
                ? 'bg-[#0B0F19]/95 backdrop-blur-2xl border-white/10 text-white'
                : 'bg-white/95 backdrop-blur-2xl border-slate-200 text-slate-900'
            }`}
          >
            <div
              className={`flex justify-between items-center p-3 rounded-xl border text-xs font-mono ${
                isDark
                  ? 'bg-[#10B981]/10 border-[#10B981]/30 text-emerald-300'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-950'
              }`}
            >
              <span className="flex items-center gap-1.5 font-bold text-[#10B981]">
                <MapPin className="w-3.5 h-3.5 text-[#10B981]" /> Pakistan (PK)
              </span>
              <span className="flex items-center gap-1 font-semibold text-emerald-400 dark:text-emerald-200">
                <Clock className="w-3.5 h-3.5 text-[#10B981]" /> {pkTime}
              </span>
            </div>

            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeSection === link.href.substring(1)
                      ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 font-bold'
                      : isDark
                      ? 'text-gray-300 hover:bg-white/5'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full py-2.5 rounded-xl bg-[#10B981] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:bg-emerald-600 transition-colors"
              >
                <Download className="w-4 h-4" /> Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

