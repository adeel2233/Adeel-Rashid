import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BLOG_POSTS } from '../data/portfolioData';
import { BlogPost } from '../types';
import { soundFx } from '../utils/soundEffects';
import { BookOpen, Calendar, Clock, ArrowRight, X, User, Tag } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 bg-[#050816] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#FF0080] font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full glass-card border-[#FF0080]/30">
            Articles & Insights
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white mt-5 tracking-tighter uppercase">
            Latest Technical Articles &{' '}
            <span className="text-gradient">
              AI Tutorials
            </span>
          </h2>
          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Insights on AI automation, Gemini API prompt engineering, WordPress speed tuning, and physics-driven software models.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => soundFx.playHover()}
              className="group bg-[#111827]/90 border border-white/10 hover:border-[#FF0080]/50 rounded-3xl p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_15px_35px_rgba(255,0,128,0.15)] flex flex-col justify-between hover:-translate-y-2 cursor-pointer"
              onClick={() => {
                soundFx.playClick();
                setSelectedPost(post);
              }}
            >
              <div>
                {/* Category & Read Time */}
                <div className="flex items-center justify-between gap-2 text-xs font-mono mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#FF0080]/15 border border-[#FF0080]/30 text-[#FF0080]">
                    {post.category}
                  </span>
                  <span className="text-gray-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#00F5FF] transition-colors mb-3">
                  {post.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6 line-clamp-3">
                  {post.summary}
                </p>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {post.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-md bg-white/5 text-[10px] font-mono text-gray-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Footer Read Action */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#00F5FF]" /> {post.date}
                  </span>
                  <span className="text-[#FF0080] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-[#050816]/90 backdrop-blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-[#0B0F19] border border-white/10 rounded-3xl overflow-y-auto z-10 p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="px-3 py-1 rounded-full bg-[#FF0080]/20 border border-[#FF0080]/40 text-[#FF0080]">
                  {selectedPost.category}
                </span>
                <span className="text-gray-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#00F5FF]" /> {selectedPost.readTime}
                </span>
                <span className="text-gray-400 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#8A2BE2]" /> {selectedPost.author}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {selectedPost.title}
              </h2>

              <div className="p-4 rounded-xl bg-[#111827] border border-gray-800 text-xs text-gray-300 font-mono">
                Published on {selectedPost.date}
              </div>

              <div className="text-gray-200 text-sm sm:text-base leading-relaxed whitespace-pre-line space-y-4">
                {selectedPost.content}
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                {selectedPost.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
