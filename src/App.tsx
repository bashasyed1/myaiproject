import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Cpu, Database, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00f3ff] selection:bg-[#ff00ff] selection:text-white overflow-hidden font-sans crt-overlay">
      {/* Background Glitch Layers */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="scanline" />
        <div className="absolute inset-0 bg-[#ff00ff]/5 mix-blend-screen animate-noise" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-6 flex flex-col items-center max-h-screen overflow-y-auto">
        {/* Header - Cryptic / Machine Tone */}
        <header className="w-full max-w-6xl flex justify-between items-center mb-8 border-4 border-[#00f3ff] p-4 bg-black/80 shadow-[8px_8px_0px_#ff00ff]">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#00f3ff] text-black">
              <Cpu className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-pixel tracking-tighter uppercase leading-none glitch-text">PROTOCOL_NULL</h1>
              <span className="text-xs text-[#ff00ff] font-pixel block mt-1 tracking-wider">ERROR: STABILITY_LOW</span>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-end gap-1 font-mono text-xs uppercase font-bold tracking-tight">
            <div className="flex items-center gap-2">
              <span className="text-[#ff00ff]">KERNEL:</span>
              <span className="text-white">v8.32.1-GENESIS</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#ff00ff]">UPTIME:</span>
              <span className="text-white">0xDEADBEEF</span>
            </div>
          </div>
        </header>

        <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left Column: System Status */}
          <section className="hidden lg:flex lg:col-span-3 flex-col gap-6">
            <div className="p-4 border-2 border-[#ff00ff] bg-black/60 shadow-[4px_4px_0px_#00f3ff] animate-tearing">
              <div className="flex items-center gap-2 mb-3 border-b border-[#ff00ff]/30 pb-2">
                <Database className="w-4 h-4 text-[#ff00ff]" />
                <h2 className="text-sm font-pixel uppercase tracking-widest text-white">MEMORY_DUMP</h2>
              </div>
              <div className="space-y-2 font-mono text-xs leading-none">
                <div className="bg-[#ff00ff]/10 p-1 flex justify-between">
                  <span>SECTOR_01</span>
                  <span className="text-[#39ff14]">ACTIVE</span>
                </div>
                <div className="bg-[#ff00ff]/10 p-1 flex justify-between">
                  <span>SECTOR_02</span>
                  <span className="text-[#39ff14]">OK</span>
                </div>
                <div className="bg-[#ff00ff]/10 p-1 flex justify-between">
                  <span>SECTOR_03</span>
                  <span className="text-red-500">CORRUPT</span>
                </div>
              </div>
            </div>

            <div className="p-4 border-2 border-[#00f3ff] bg-black/60 shadow-[4px_4px_0px_#ff00ff]">
              <div className="flex items-center gap-2 mb-3 border-b border-[#00f3ff]/30 pb-2">
                <Activity className="w-4 h-4 text-[#00f3ff]" />
                <h2 className="text-sm font-pixel uppercase tracking-widest text-white">SIGNAL_ANALYSIS</h2>
              </div>
              <div className="flex items-end gap-1 h-16 pt-2">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [`${10 + Math.random() * 80}%`, `${30 + Math.random() * 60}%`, `${10 + Math.random() * 80}%`] }}
                    transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                    className="flex-1 bg-gradient-to-t from-[#00f3ff]/20 to-[#00f3ff]"
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Center Column: Gameplay (The Core) */}
          <section className="lg:col-span-6 flex flex-col items-center">
            <SnakeGame />
          </section>

          {/* Right Column: Audio Nexus */}
          <section className="lg:col-span-3 flex flex-col gap-6 w-full">
            <div className="p-2 border-l-4 border-[#ff00ff] bg-white/5 flex items-center justify-between">
              <span className="text-[10px] font-pixel text-white/50">AUDIO_LINK</span>
              <Terminal className="w-4 h-4 text-[#ff00ff]" />
            </div>
            <MusicPlayer />
            
            <div className="mt-4 p-4 bg-[#ff00ff] text-black font-pixel text-[10px] uppercase leading-relaxed shadow-[4px_4px_0px_white]">
              <p>WARNING: UNAUTHORIZED FREQUENCIES DETECTED IN SECTOR 7. PROCEED WITH CAUTION.</p>
            </div>
          </section>
        </main>

        <footer className="w-full max-w-6xl mt-auto border-t-2 border-[#00f3ff] pt-6 pb-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-8 text-xs font-pixel">
            <div className="flex flex-col">
              <span className="text-white/30 mb-1">ORIGIN</span>
              <span className="text-[#ff00ff]">NODE_07</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white/30 mb-1">LICENSE</span>
              <span className="text-[#00f3ff]">MIT_CC-4.0</span>
            </div>
          </div>
          <p className="text-[10px] font-pixel text-white/20">SYSTEM_TIME: {new Date().toISOString().split('T')[1].slice(0, 8)}</p>
        </footer>
      </div>
    </div>
  );
}
