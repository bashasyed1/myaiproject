import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const INITIAL_TRACKS: Track[] = [
  {
    id: '1',
    title: 'CYBER_DRIFT.mp3',
    artist: 'AI_SYNTH_01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&q=80',
  },
  {
    id: '2',
    title: 'NEON_DREAMS.wav',
    artist: 'BYTE_BEATS_02',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80',
  },
  {
    id: '3',
    title: 'MIDNIGHT.flac',
    artist: 'SILICON_SOUL_03',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = INITIAL_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % INITIAL_TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + INITIAL_TRACKS.length) % INITIAL_TRACKS.length);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="bg-black border-4 border-[#00f3ff] p-4 shadow-[8px_8px_0px_#ff00ff] font-pixel">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="flex flex-col gap-4">
        {/* Cover with Glitch Effect */}
        <div className="relative aspect-video overflow-hidden border-2 border-white">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ opacity: 0, scale: 1.2 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-full h-full object-cover grayscale brightness-50"
            />
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent p-4 flex flex-col justify-end">
             <div className="flex items-center gap-2 text-[#00f3ff] mb-1">
               <Disc className={`w-4 h-4 ${isPlaying ? 'animate-spin' : ''}`} />
               <span className="text-[8px] tracking-widest">DECODING...</span>
             </div>
             <h3 className="text-sm text-white uppercase truncate">{currentTrack.title}</h3>
             <p className="text-[10px] text-[#ff00ff] truncate">{currentTrack.artist}</p>
          </div>
        </div>

        {/* Binary Progress Bar */}
        <div className="space-y-2">
          <div className="h-4 bg-black border border-white/20 relative overflow-hidden">
            <div 
              className="h-full bg-[#00f3ff] shadow-[0_0_10px_#00f3ff] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <button 
              onClick={handlePrev}
              className="p-2 border-2 border-[#00f3ff] text-[#00f3ff] hover:bg-[#00f3ff] hover:text-black transition-all"
              id="prev-btn"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>

            <button 
              onClick={togglePlay}
              className="px-6 py-2 bg-white text-black font-bold uppercase transition-all shadow-[4px_4px_0px_#ff00ff] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:scale-95"
              id="play-pause-btn"
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
            </button>

            <button 
              onClick={handleNext}
              className="p-2 border-2 border-[#00f3ff] text-[#00f3ff] hover:bg-[#00f3ff] hover:text-black transition-all"
              id="next-btn"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 justify-center pt-2 text-[#ff00ff]/50">
          <Volume2 className="w-3 h-3" />
          <span className="text-[8px]">OUTPUT_SIGNAL: [STABLE]</span>
        </div>
      </div>
    </div>
  );
}
