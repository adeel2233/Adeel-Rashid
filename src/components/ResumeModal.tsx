import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, EXPERIENCE_TIMELINE, SKILLS, EDUCATION_DATA } from '../data/portfolioData';
import { Download, Printer, X, Mail, Phone, MapPin, GraduationCap, Briefcase, Award, CheckCircle } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    soundFx.playClick();
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#050816]/90 backdrop-blur-xl"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#0B0F19] border border-white/10 rounded-3xl overflow-y-auto z-10 p-6 sm:p-10 shadow-2xl space-y-8"
        >
          {/* Action Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">Curriculum Vitae Preview</h2>
              <p className="text-xs text-gray-400 font-mono">Syed Muhammad Adeel Rashid • Full Stack & AI Architect</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs flex items-center gap-2 transition-colors"
              >
                <Printer className="w-4 h-4 text-[#00F5FF]" /> Print / Save PDF
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* CV Content Sheet Container */}
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8 text-gray-200 space-y-8 shadow-inner">
            {/* CV Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-gray-800">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
                  {PERSONAL_INFO.fullName}
                </h1>
                <p className="text-sm font-mono text-[#00F5FF] font-semibold mt-1">
                  {PERSONAL_INFO.title}
                </p>
                <p className="text-xs text-gray-400 mt-2 max-w-lg">
                  {PERSONAL_INFO.tagline}
                </p>
              </div>

              <div className="space-y-1.5 font-mono text-xs text-gray-300 shrink-0">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#00F5FF]" /> {PERSONAL_INFO.email}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#FF0080]" /> {PERSONAL_INFO.location}
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-3.5 h-3.5 text-[#8A2BE2]" /> {EDUCATION_DATA.degree}
                </div>
              </div>
            </div>

            {/* Academic Highlight */}
            <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#8A2BE2]/30 space-y-1">
              <h3 className="text-xs font-mono font-bold text-[#8A2BE2] uppercase flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#00F5FF]" /> Academic Qualification
              </h3>
              <p className="text-xs font-bold text-white">{EDUCATION_DATA.degree} — Physics</p>
              <p className="text-xs text-gray-400">{EDUCATION_DATA.summary}</p>
            </div>

            {/* Experience Timeline Summary */}
            <div className="space-y-4">
              <h3 className="text-sm font-mono font-bold text-[#00F5FF] uppercase tracking-wider flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Professional Experience
              </h3>

              <div className="space-y-4">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div key={item.id} className="p-4 rounded-xl bg-[#0B0F19] border border-gray-800">
                    <div className="flex flex-wrap justify-between items-center text-xs font-mono mb-1">
                      <span className="font-bold text-white">{item.title}</span>
                      <span className="text-[#00F5FF]">{item.period}</span>
                    </div>
                    <div className="text-xs text-[#8A2BE2] mb-2">{item.role} • {item.companyOrContext}</div>
                    <ul className="text-xs text-gray-300 space-y-1 list-disc list-inside">
                      {item.description.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Overview */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#FF0080] uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4" /> Core Skill Domains
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                {SKILLS.slice(0, 12).map((s, idx) => (
                  <div key={idx} className="p-2 rounded bg-[#0B0F19] border border-gray-800 flex items-center justify-between">
                    <span className="text-gray-200">{s.name}</span>
                    <span className="text-[#00F5FF] font-bold">{s.level}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
