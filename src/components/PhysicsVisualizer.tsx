import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Atom, Play, Pause, RefreshCw, Sliders, Zap, Activity } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const PhysicsVisualizer: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [particleCount, setParticleCount] = useState(60);
  const [frequency, setFrequency] = useState(2.5);
  const [mode, setMode] = useState<'wave' | 'gravity' | 'quantum'>('wave');
  const [stats, setStats] = useState({ fps: 60, energy: '99.8%', entanglement: '0.875' });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = 360);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 360;
    };
    window.addEventListener('resize', handleResize);

    // Initialize particles with theme-adaptive colors
    const darkColors = ['#00F5FF', '#8A2BE2', '#FF0080'];
    const lightColors = ['#0284C7', '#6D28D9', '#BE185D'];
    const activeColors = isDark ? darkColors : lightColors;

    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius: Math.random() * 3 + 2,
      phase: (i / particleCount) * Math.PI * 2,
      color: activeColors[i % 3],
    }));

    let lastTime = performance.now();
    let frameCount = 0;

    const render = (time: number) => {
      frameCount++;
      if (time - lastTime >= 1000) {
        setStats((prev) => ({
          ...prev,
          fps: Math.round((frameCount * 1000) / (time - lastTime)),
          energy: `${(99.4 + Math.random() * 0.5).toFixed(1)}%`,
          entanglement: (0.82 + Math.random() * 0.1).toFixed(3),
        }));
        frameCount = 0;
        lastTime = time;
      }

      ctx.clearRect(0, 0, width, height);

      // Background grid
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const t = time * 0.001 * frequency;

      if (mode === 'wave') {
        // Draw Interference Wave Lines
        ctx.beginPath();
        ctx.strokeStyle = isDark ? 'rgba(0, 245, 255, 0.4)' : 'rgba(2, 132, 199, 0.5)';
        ctx.lineWidth = 2;
        for (let x = 0; x < width; x += 4) {
          const y1 = height / 2 + Math.sin(x * 0.02 + t) * 45 + Math.cos(x * 0.01 - t * 0.5) * 25;
          if (x === 0) ctx.moveTo(x, y1);
          else ctx.lineTo(x, y1);
        }
        ctx.stroke();

        ctx.beginPath();
        ctx.strokeStyle = isDark ? 'rgba(255, 0, 128, 0.35)' : 'rgba(219, 39, 119, 0.45)';
        ctx.lineWidth = 2;
        for (let x = 0; x < width; x += 4) {
          const y2 = height / 2 + Math.cos(x * 0.025 - t * 1.2) * 50;
          if (x === 0) ctx.moveTo(x, y2);
          else ctx.lineTo(x, y2);
        }
        ctx.stroke();
      }

      // Update and draw particles
      particles.forEach((p, idx) => {
        if (isPlaying) {
          if (mode === 'wave') {
            p.y += Math.sin(t + p.phase) * 1.5;
            p.x += p.vx * 0.5;
          } else if (mode === 'gravity') {
            const dx = width / 2 - p.x;
            const dy = height / 2 - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy) + 1;
            p.vx += (dx / dist) * 0.15;
            p.vy += (dy / dist) * 0.15;
            p.x += p.vx * 0.8;
            p.y += p.vy * 0.8;
          } else if (mode === 'quantum') {
            p.x += (Math.random() - 0.5) * 4;
            p.y += (Math.random() - 0.5) * 4;
          }

          // Wrap edges
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        // Draw connections between close particles
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 90) {
            ctx.beginPath();
            ctx.strokeStyle = isDark
              ? `rgba(138, 43, 226, ${1 - dist / 90})`
              : `rgba(124, 58, 237, ${(1 - dist / 90) * 0.7})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Particle Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = isDark ? 10 : 0;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      if (isPlaying) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render(performance.now());

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying, particleCount, frequency, mode, isDark]);

  return (
    <section id="physics-lab" className={`py-20 relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#050816]' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className={`font-display font-bold text-xs uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${isDark ? 'text-[#00F5FF] glass-card border-[#00F5FF]/30' : 'text-sky-600 bg-sky-100/80 border-sky-300'}`}>
            <Atom className="w-3.5 h-3.5 inline-block mr-1.5 animate-spin" />
            Interactive Physics & Algorithm Lab
          </span>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-display font-extrabold mt-5 tracking-tighter uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Analytical Physics Logic Fueling{' '}
            <span className="text-gradient">
              Software Precision
            </span>
          </h2>
          <p className={`mt-4 text-sm sm:text-base ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
            Explore how my background with an <strong className={isDark ? 'text-white' : 'text-slate-900'}>MPhil in Physics</strong> translates quantum mechanics wave equations and vector mathematics directly into deterministic, scalable full-stack code.
          </p>
        </div>

        {/* Visualizer Container */}
        <div className={`rounded-3xl border p-6 md:p-8 shadow-2xl transition-all ${isDark ? 'bg-[#0B0F19]/90 border-white/10 backdrop-blur-2xl' : 'bg-white border-slate-200 backdrop-blur-2xl shadow-slate-200/50'}`}>
          {/* Top Controls Bar */}
          <div className={`flex flex-wrap items-center justify-between gap-4 pb-6 border-b ${isDark ? 'border-gray-800' : 'border-slate-200'}`}>
            {/* Mode Selector Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {(['wave', 'gravity', 'quantum'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                    mode === m
                      ? isDark
                        ? 'bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2] text-black font-bold shadow-md shadow-cyan-500/20'
                        : 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold shadow-md shadow-sky-500/20'
                      : isDark
                      ? 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
                      : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {m === 'wave' && 'Wave Interference'}
                  {m === 'gravity' && 'Gravitational Attractor'}
                  {m === 'quantum' && 'Quantum Tunneling'}
                </button>
              ))}
            </div>

            {/* Play/Pause & Reset */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-2.5 rounded-xl border flex items-center justify-center transition-all ${
                  isPlaying
                    ? isDark
                      ? 'bg-[#00F5FF]/20 border-[#00F5FF] text-[#00F5FF]'
                      : 'bg-sky-100 border-sky-400 text-sky-700 font-bold'
                    : isDark
                    ? 'bg-white/5 border-white/10 text-gray-400'
                    : 'bg-slate-100 border-slate-300 text-slate-600'
                }`}
                title={isPlaying ? 'Pause Simulation' : 'Play Simulation'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => {
                  setFrequency(2.5);
                  setParticleCount(60);
                  setMode('wave');
                }}
                className={`p-2.5 rounded-xl border flex items-center justify-center transition-all ${
                  isDark ? 'bg-white/5 border-white/10 text-gray-400 hover:text-white' : 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900'
                }`}
                title="Reset Parameters"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Canvas Viewport */}
          <div className={`relative w-full my-6 overflow-hidden rounded-2xl border ${isDark ? 'border-gray-800 bg-[#050816]' : 'border-slate-800 bg-[#0B0F19]'}`}>
            <canvas ref={canvasRef} className="w-full h-[360px] block cursor-crosshair" />

            {/* Live Readout Overlay */}
            <div className="absolute top-4 right-4 bg-[#0B0F19]/90 backdrop-blur-md border border-white/15 rounded-xl p-3 text-[11px] font-mono text-gray-200 space-y-1 shadow-xl">
              <div className="flex items-center gap-2 text-[#00F5FF]">
                <Activity className="w-3.5 h-3.5 animate-pulse" />
                <span className="font-bold tracking-wider">REALTIME TELEMETRY</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-400">FPS:</span>
                <span className="text-emerald-400 font-bold">{stats.fps}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-400">Energy Metric:</span>
                <span className="text-[#00F5FF] font-bold">{stats.energy}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-400">Entanglement:</span>
                <span className="text-[#FF0080] font-bold">{stats.entanglement}</span>
              </div>
            </div>
          </div>

          {/* Sliders Control Footer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Frequency Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>
                  <Sliders className="w-3.5 h-3.5 inline mr-1 text-[#00F5FF]" /> Wave Frequency / Velocity
                </span>
                <span className="text-[#00F5FF] font-bold">{frequency.toFixed(1)} Hz</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.1"
                value={frequency}
                onChange={(e) => setFrequency(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#00F5FF]"
              />
            </div>

            {/* Particle Density Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>
                  <Zap className="w-3.5 h-3.5 inline mr-1 text-[#8A2BE2]" /> Quantum Particle Count
                </span>
                <span className="text-[#8A2BE2] font-bold">{particleCount} Particles</span>
              </div>
              <input
                type="range"
                min="20"
                max="120"
                step="5"
                value={particleCount}
                onChange={(e) => setParticleCount(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#8A2BE2]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
