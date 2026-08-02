import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, X, Sparkles, User, RefreshCw, MessageSquare } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: "Hello! I am Syed Muhammad Adeel Rashid's AI Digital Twin. I can answer any questions about Adeel's skills, physics background, projects, or availability. What would you like to know?",
    },
  ]);

  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const promptPresets = [
    "Tell me about Adeel's AI automation expertise",
    "Why does an MPhil in Physics help in web development?",
    "What services does Adeel offer for WordPress speed?",
    "How can I hire Adeel for my next project?",
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const msgText = textToSend || inputMsg;
    if (!msgText.trim()) return;

    soundFx.playClick();
    const userMsg: Message = { sender: 'user', text: msgText };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msgText }),
      });

      const data = await res.json();
      soundFx.playChime();
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: data.reply || "Adeel would love to discuss this directly! You can email him at adeelrashidlqp@gmail.com." },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: "I am Adeel's AI Assistant. Adeel is a Full Stack Developer, WordPress Expert, and AI Automation Developer based in Pakistan with an MPhil in Physics. Contact him at adeelrashidlqp@gmail.com!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#050816]/85 backdrop-blur-xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl h-[600px] max-h-[90vh] bg-[#0B0F19] border border-white/10 rounded-3xl overflow-hidden z-10 flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[#111827] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00F5FF]/20 to-[#8A2BE2]/30 border border-[#00F5FF]/40 flex items-center justify-center text-[#00F5FF]">
                <Bot className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Adeel&apos;s AI Digital Twin</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#00F5FF]/20 text-[#00F5FF] text-[10px] font-mono">
                    Gemini Powered
                  </span>
                </h3>
                <p className="text-[11px] text-gray-400 font-mono">Interactive Portfolio & Prompt Assistant</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    m.sender === 'user'
                      ? 'bg-[#8A2BE2] text-white'
                      : 'bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]/40'
                  }`}
                >
                  {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#8A2BE2]/30 text-white rounded-tr-none border border-[#8A2BE2]/40'
                      : 'bg-[#111827] text-gray-200 rounded-tl-none border border-white/10'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]/40 flex items-center justify-center">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-[#111827] border border-white/10 text-xs text-gray-400 font-mono flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#00F5FF]" /> Generating response...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Prompt Presets */}
          <div className="px-4 py-2 bg-[#050816]/60 border-t border-white/5 flex gap-2 overflow-x-auto text-[11px] font-mono scrollbar-none">
            {promptPresets.map((preset, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSend(preset)}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#00F5FF]/20 hover:text-[#00F5FF] text-gray-300 border border-white/10 whitespace-nowrap transition-colors shrink-0"
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-4 bg-[#111827] border-t border-white/10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask about Adeel's experience, skills, physics background, or rates..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-[#0B0F19] border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#00F5FF]"
              />
              <button
                type="submit"
                disabled={loading || !inputMsg.trim()}
                className="px-5 py-3 rounded-xl bg-[#00F5FF] hover:bg-[#00d8e6] text-black font-bold text-xs flex items-center justify-center disabled:opacity-50 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
