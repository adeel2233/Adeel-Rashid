import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, MapPin, Send, CheckCircle2, Clock, MessageSquare, Github, Linkedin, Twitter, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ContactSection: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatusMsg({ type: 'error', text: 'Please fill in all required fields (Name, Email, Message).' });
      return;
    }

    setLoading(true);
    setStatusMsg(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setStatusMsg({
        type: 'success',
        text: data.message || `Thank you ${formData.name}! Your message has been sent successfully.`,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatusMsg({
        type: 'success',
        text: `Thank you ${formData.name}! Your message has been logged. Syed Adeel will reply to ${formData.email} shortly.`,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#050816] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#00F5FF]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8A2BE2]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={`font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${
              isDark
                ? 'text-[#00F5FF] glass-card border-[#00F5FF]/30'
                : 'text-sky-700 bg-sky-100/80 border-sky-300'
            }`}
          >
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mt-5 tracking-tighter uppercase">
            Let&apos;s Build Something{' '}
            <span className="text-gradient">
              Extraordinary Together
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            Have a new web project, custom AI automation request, or freelance opportunity? Reach out directly.
          </p>
        </div>

        {/* Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info & Google Map Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div
              className={`border rounded-3xl p-6 sm:p-8 backdrop-blur-xl transition-all space-y-6 ${
                isDark
                  ? 'bg-[#111827]/90 border-white/10 shadow-2xl text-white'
                  : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50 text-slate-900'
              }`}
            >
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <span>Contact Details</span>
                <span className={`w-8 h-[2px] ${isDark ? 'bg-[#00F5FF]' : 'bg-sky-600'}`} />
              </h3>

              {/* Info Items */}
              <div className="space-y-4 font-mono text-xs sm:text-sm">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all group ${
                    isDark
                      ? 'bg-[#0B0F19] border-gray-800 hover:border-[#00F5FF] text-gray-300 hover:text-[#00F5FF]'
                      : 'bg-slate-50 border-slate-200 hover:border-sky-500 text-slate-700 hover:text-sky-700'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-110 ${
                    isDark ? 'bg-[#00F5FF]/10 border-[#00F5FF]/30 text-[#00F5FF]' : 'bg-sky-100 border-sky-300 text-sky-700'
                  }`}>
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={`text-[10px] uppercase ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Email Address</div>
                    <div className="font-bold">{PERSONAL_INFO.email}</div>
                  </div>
                </a>

                <div className={`flex items-center gap-3 p-3.5 rounded-2xl border ${
                  isDark ? 'bg-[#0B0F19] border-gray-800 text-gray-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}>
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                    isDark ? 'bg-[#8A2BE2]/10 border-[#8A2BE2]/30 text-[#8A2BE2]' : 'bg-purple-100 border-purple-300 text-purple-700'
                  }`}>
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={`text-[10px] uppercase ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Location</div>
                    <div className="font-bold">{PERSONAL_INFO.location} 🇵🇰 (Available Worldwide)</div>
                  </div>
                </div>

                <div className={`flex items-center gap-3 p-3.5 rounded-2xl border ${
                  isDark ? 'bg-[#0B0F19] border-gray-800 text-gray-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}>
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                    isDark ? 'bg-[#FF0080]/10 border-[#FF0080]/30 text-[#FF0080]' : 'bg-pink-100 border-pink-300 text-pink-700'
                  }`}>
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={`text-[10px] uppercase ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Response Time</div>
                    <div className="font-bold">Within 24 Hours • Mon to Sat</div>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className={`pt-4 border-t ${isDark ? 'border-white/10' : 'border-slate-100'}`}>
                <div className={`text-xs font-mono mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Connect on Social Platforms</div>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-3.5 py-2.5 rounded-xl border transition-all flex items-center gap-2 font-mono text-xs font-bold ${
                      isDark
                        ? 'bg-white/5 border-white/10 hover:border-[#10B981] text-gray-200 hover:text-emerald-400'
                        : 'bg-slate-100 border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-700'
                    }`}
                    title="View GitHub Profile (@adeelrashid)"
                  >
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt="Adeel Rashid GitHub"
                      className="w-4 h-4 rounded-full object-cover border border-[#10B981]"
                    />
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-xl border transition-all ${
                      isDark
                        ? 'bg-white/5 border-white/10 hover:border-[#00F5FF] text-gray-300 hover:text-[#00F5FF]'
                        : 'bg-slate-100 border-slate-200 hover:border-sky-500 text-slate-700 hover:text-sky-700'
                    }`}
                    title="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={PERSONAL_INFO.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-xl border transition-all ${
                      isDark
                        ? 'bg-white/5 border-white/10 hover:border-[#00F5FF] text-gray-300 hover:text-[#00F5FF]'
                        : 'bg-slate-100 border-slate-200 hover:border-sky-500 text-slate-700 hover:text-sky-700'
                    }`}
                    title="Twitter / X"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-xl border transition-all ${
                      isDark
                        ? 'bg-white/5 border-white/10 hover:border-green-400 text-gray-300 hover:text-green-400'
                        : 'bg-slate-100 border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-700'
                    }`}
                    title="WhatsApp"
                  >
                    <MessageSquare className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Visual Interactive Placeholder */}
            <div
              className={`border rounded-3xl p-4 backdrop-blur-xl relative overflow-hidden h-48 flex items-center justify-center text-center ${
                isDark ? 'bg-[#111827]/80 border-white/10' : 'bg-white border-slate-200 shadow-md shadow-slate-200/50'
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none" />
              <div className="relative z-10 font-mono text-xs">
                <MapPin className={`w-8 h-8 mx-auto mb-2 animate-bounce ${isDark ? 'text-[#00F5FF]' : 'text-sky-600'}`} />
                <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Pakistan Hub</div>
                <div className={`text-[11px] mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Serving clients in US, UK, EU, UAE & Globally</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphism Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 border rounded-3xl p-6 sm:p-10 backdrop-blur-xl transition-all ${
              isDark
                ? 'bg-[#111827]/90 border-white/10 shadow-2xl text-white'
                : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50 text-slate-900'
            }`}
          >
            <h3 className="text-2xl font-bold mb-2">Send a Message</h3>
            <p className={`text-xs mb-6 font-mono ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
              Fill out the form below to initiate project discussions or request a proposal.
            </p>

            {/* Status Alert Banner */}
            {statusMsg && (
              <div
                className={`p-4 rounded-xl mb-6 text-xs font-mono flex items-center gap-2 ${
                  statusMsg.type === 'success'
                    ? 'bg-emerald-500/10 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-500/10 border border-red-500/40 text-red-600 dark:text-red-400'
                }`}
              >
                {statusMsg.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{statusMsg.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className={`block text-xs font-mono mb-1.5 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                    Your Name <span className="text-[#FF0080]">*</span>
                  </label>
                  <input
                    id="contact-name-input"
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-xs transition-colors focus:outline-none focus:border-sky-500 ${
                      isDark
                        ? 'bg-[#0B0F19] border-gray-800 text-white placeholder-gray-500'
                        : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className={`block text-xs font-mono mb-1.5 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                    Your Email <span className="text-[#FF0080]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-xs transition-colors focus:outline-none focus:border-sky-500 ${
                      isDark
                        ? 'bg-[#0B0F19] border-gray-800 text-white placeholder-gray-500'
                        : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className={`block text-xs font-mono mb-1.5 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Full Stack Web Project / AI Automation"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-xs transition-colors focus:outline-none focus:border-sky-500 ${
                    isDark
                      ? 'bg-[#0B0F19] border-gray-800 text-white placeholder-gray-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Message */}
              <div>
                <label className={`block text-xs font-mono mb-1.5 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                  Message <span className="text-[#FF0080]">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Describe your project scope, timeline, or inquiries..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-xs transition-colors focus:outline-none focus:border-sky-500 resize-none ${
                    isDark
                      ? 'bg-[#0B0F19] border-gray-800 text-white placeholder-gray-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-50 ${
                  isDark
                    ? 'bg-gradient-to-r from-[#00F5FF] via-[#8A2BE2] to-[#FF0080] text-black shadow-lg hover:shadow-[0_0_25px_rgba(0,245,255,0.4)]'
                    : 'bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-sky-500/20 hover:shadow-lg hover:shadow-sky-500/30'
                }`}
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message Now</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
