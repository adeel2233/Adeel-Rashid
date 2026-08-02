import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, CheckCircle2, ArrowRight, Clock, Layers, Sparkles, Code2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ServiceOption {
  id: string;
  name: string;
  baseDays: number;
  description: string;
  recommendedStack: string[];
}

const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'fullstack',
    name: 'Full Stack Web App (React + Node/Express)',
    baseDays: 14,
    description: 'Custom responsive web application with modern React frontend, REST/GraphQL backend, and real-time state management.',
    recommendedStack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Node.js/Express', 'MongoDB/PostgreSQL'],
  },
  {
    id: 'wordpress',
    name: 'WordPress Architecture & Speed Optimization',
    baseDays: 7,
    description: 'Custom theme development, WooCommerce integration, elementor speed tuning, and 95+ PageSpeed score optimization.',
    recommendedStack: ['Custom PHP Theme', 'WooCommerce', 'WP REST API', 'MySQL', 'Redis Caching'],
  },
  {
    id: 'ai_automation',
    name: 'AI Workflow Automation & Gemini Integration',
    baseDays: 10,
    description: 'Intelligent AI pipelines powered by Gemini API, custom prompt agents, document summarizers, and autonomous bots.',
    recommendedStack: ['Gemini 2.5/1.5 Flash', 'Node.js', 'Python', 'Webhooks', 'REST APIs'],
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Platform & Payment Systems',
    baseDays: 12,
    description: 'High-conversion online store with Stripe payment gateway, inventory control, and search engine structured data.',
    recommendedStack: ['React/WooCommerce', 'Stripe API', 'Tailwind CSS', 'Schema.org SEO'],
  },
];

interface ModuleOption {
  id: string;
  label: string;
  extraDays: number;
}

const MODULE_OPTIONS: ModuleOption[] = [
  { id: 'auth', label: 'User Auth & Role Management', extraDays: 2 },
  { id: 'realtime', label: 'Real-Time Database Sync', extraDays: 3 },
  { id: 'ai', label: 'Gemini AI Assistant Integration', extraDays: 3 },
  { id: 'seo', label: '100/100 Core Web Vitals & SEO Schema', extraDays: 2 },
  { id: 'dashboard', label: 'Custom Analytics Dashboard', extraDays: 3 },
  { id: 'payments', label: 'Stripe Multi-Currency Checkout', extraDays: 2 },
];

export const ProjectEstimator: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [selectedService, setSelectedService] = useState<string>('fullstack');
  const [selectedModules, setSelectedModules] = useState<string[]>(['auth', 'seo']);
  const [urgency, setUrgency] = useState<'standard' | 'fast' | 'sprint'>('standard');

  const activeServiceObj = SERVICE_OPTIONS.find((s) => s.id === selectedService) || SERVICE_OPTIONS[0];

  const toggleModule = (id: string) => {
    if (selectedModules.includes(id)) {
      setSelectedModules(selectedModules.filter((m) => m !== id));
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  // Calculate total sprint days
  const baseDays = activeServiceObj.baseDays;
  const moduleDays = selectedModules.reduce((acc, modId) => {
    const mod = MODULE_OPTIONS.find((m) => m.id === modId);
    return acc + (mod ? mod.extraDays : 0);
  }, 0);

  let rawTotalDays = baseDays + moduleDays;
  if (urgency === 'fast') rawTotalDays = Math.max(3, Math.round(rawTotalDays * 0.75));
  if (urgency === 'sprint') rawTotalDays = Math.max(2, Math.round(rawTotalDays * 0.5));

  const handleApplyToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="estimator" className={`py-20 relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#050816]' : 'bg-slate-100/70'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${isDark ? 'text-[#FF0080] glass-card border-[#FF0080]/30' : 'text-pink-600 bg-pink-100/80 border-pink-300'}`}>
            <Calculator className="w-3.5 h-3.5 inline-block mr-1.5" />
            Interactive Project Builder
          </span>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mt-5 tracking-tighter uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Configure Your Scope &{' '}
            <span className="text-gradient">
              Timeline Estimate
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
            Select your technical requirements below to instantly generate an estimated delivery roadmap and custom architecture stack.
          </p>
        </div>

        {/* Builder Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Selection Controls (8 Cols) */}
          <div className={`lg:col-span-7 rounded-3xl border p-6 md:p-8 shadow-xl transition-all ${isDark ? 'bg-[#0B0F19]/90 border-white/10 backdrop-blur-2xl' : 'bg-white border-slate-200 shadow-slate-200/50'}`}>
            {/* Step 1: Service Type */}
            <div className="mb-8">
              <label className={`block font-display font-bold text-sm tracking-wider uppercase mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                1. Select Primary Project Scope
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICE_OPTIONS.map((service) => {
                  const isSelected = selectedService === service.id;
                  return (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={`text-left p-4 rounded-2xl border transition-all ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#00F5FF]/10 to-[#8A2BE2]/10 border-[#00F5FF] shadow-[0_0_15px_rgba(0,245,255,0.2)]'
                          : isDark
                          ? 'bg-white/5 border-white/10 text-gray-300 hover:border-white/20'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-display font-bold text-sm ${isSelected ? (isDark ? 'text-[#00F5FF]' : 'text-sky-600') : (isDark ? 'text-white' : 'text-slate-900')}`}>
                          {service.name.split('(')[0]}
                        </span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#00F5FF]" />}
                      </div>
                      <p className={`text-xs line-clamp-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {service.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Feature Modules */}
            <div className="mb-8">
              <label className={`block font-display font-bold text-sm tracking-wider uppercase mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                2. Select Add-on Feature Modules
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MODULE_OPTIONS.map((mod) => {
                  const isChecked = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      onClick={() => toggleModule(mod.id)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border text-xs font-semibold transition-all ${
                        isChecked
                          ? 'bg-[#8A2BE2]/15 border-[#8A2BE2] text-white shadow-md'
                          : isDark
                          ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{mod.label}</span>
                      <span className={`font-mono text-[11px] px-2 py-0.5 rounded-md ${isChecked ? 'bg-[#8A2BE2] text-white' : 'bg-gray-700/40 text-gray-400'}`}>
                        +{mod.extraDays}d
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Urgency */}
            <div>
              <label className={`block font-display font-bold text-sm tracking-wider uppercase mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                3. Delivery Sprint Pace
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    { id: 'standard', label: 'Standard', sub: 'Optimal Quality' },
                    { id: 'fast', label: 'Fast Track', sub: 'Accelerated' },
                    { id: 'sprint', label: 'Rapid Sprint', sub: 'High Urgency' },
                  ] as const
                ).map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setUrgency(u.id)}
                    className={`py-2.5 px-3 rounded-xl border text-center transition-all ${
                      urgency === u.id
                        ? 'bg-[#FF0080]/20 border-[#FF0080] text-[#FF0080] font-bold shadow-md'
                        : isDark
                        ? 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs font-display font-bold">{u.label}</div>
                    <div className="text-[10px] opacity-75">{u.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Estimation Output Card (5 Cols) */}
          <div className={`lg:col-span-5 rounded-3xl border p-6 md:p-8 shadow-2xl relative overflow-hidden transition-all ${isDark ? 'bg-gradient-to-b from-[#0B0F19] to-[#050816] border-[#00F5FF]/30' : 'bg-white border-sky-200 shadow-xl shadow-slate-200/50'}`}>
            <div className={`flex items-center gap-2 mb-6 text-xs font-mono uppercase tracking-widest font-bold ${isDark ? 'text-[#00F5FF]' : 'text-sky-700'}`}>
              <Sparkles className="w-4 h-4 text-[#FF0080]" />
              <span>Generated Estimate Summary</span>
            </div>

            {/* Calculated Delivery Time */}
            <div className="mb-6 pb-6 border-b border-gray-700/30">
              <span className={`text-xs font-mono block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Estimated Delivery Sprint:
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-display font-extrabold text-gradient">
                  {rawTotalDays}
                </span>
                <span className={`font-display font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Business Days
                </span>
              </div>
              <p className={`text-xs mt-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Includes code architecture, design iterations, security audits, and deployment testing.
              </p>
            </div>

            {/* Recommended Tech Stack */}
            <div className="mb-6">
              <span className={`text-xs font-mono block mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                <Code2 className="w-3.5 h-3.5 inline mr-1 text-[#00F5FF]" /> Recommended Architecture Stack:
              </span>
              <div className="flex flex-wrap gap-2">
                {activeServiceObj.recommendedStack.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1 rounded-lg text-xs font-mono ${
                      isDark
                        ? 'bg-[#00F5FF]/10 border border-[#00F5FF]/30 text-[#00F5FF]'
                        : 'bg-sky-50 border border-sky-200 text-sky-700'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Active Modules Summary */}
            <div className="mb-8">
              <span className={`text-xs font-mono block mb-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                <Layers className="w-3.5 h-3.5 inline mr-1 text-[#8A2BE2]" /> Configured Modules ({selectedModules.length}):
              </span>
              {selectedModules.length === 0 ? (
                <p className="text-xs text-gray-500 italic">No add-on modules selected</p>
              ) : (
                <ul className="space-y-1.5 text-xs">
                  {selectedModules.map((mId) => {
                    const mod = MODULE_OPTIONS.find((m) => m.id === mId);
                    return (
                      <li key={mId} className={`flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                        <span>{mod?.label}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Apply Button */}
            <button
              onClick={handleApplyToContact}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00F5FF] via-[#8A2BE2] to-[#FF0080] text-black font-display font-extrabold text-sm tracking-wider uppercase shadow-[0_0_25px_rgba(0,245,255,0.4)] hover:shadow-[0_0_35px_rgba(255,0,128,0.6)] transition-all flex items-center justify-center gap-2 group"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
