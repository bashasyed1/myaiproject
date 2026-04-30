import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';
import { RefreshCcw, Gamepad2, AlertTriangle } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 120;
const SPEED_INCREMENT = 3;

const getRandomPoint = (): Point => ({
  x: Math.floor(Math.random() * GRID_SIZE),
  y: Math.floor(Math.random() * GRID_SIZE),
});

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameState, setGameState] = useState<'START' | 'PLAYING' | 'OVER'>('START');
  
  const moveRef = useRef<Direction>(direction);
  moveRef.current = direction;

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(getRandomPoint());
    setDirection('RIGHT');
    setScore(0);
    setGameState('PLAYING');
  };

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (moveRef.current !== 'DOWN') setDirection('UP');
        break;
      case 'ArrowDown':
        if (moveRef.current !== 'UP') setDirection('DOWN');
        break;
      case 'ArrowLeft':
        if (moveRef.current !== 'RIGHT') setDirection('LEFT');
        break;
      case 'ArrowRight':
        if (moveRef.current !== 'LEFT') setDirection('RIGHT');
        break;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onKeyDown]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE ||
          prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
        ) {
          setGameState('OVER');
          if (score > highScore) setHighScore(score);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(getRandomPoint());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, Math.max(40, INITIAL_SPEED - score / SPEED_INCREMENT));
    return () => clearInterval(interval);
  }, [direction, food, gameState, score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl px-4 font-pixel">
      {/* HUD - Raw & Harsh */}
      <div className="w-full flex justify-between items-center bg-black border-4 border-[#00f3ff] p-4 shadow-[6px_6px_0px_#ff00ff]">
        <div className="flex flex-col gap-1 text-[#00f3ff]">
          <span className="text-[10px] uppercase opacity-50">LNK_SCORE</span>
          <span className="text-3xl glitch-text">{String(score).padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end gap-1 text-[#ff00ff]">
          <span className="text-[10px] uppercase opacity-50">MAX_RECORD</span>
          <span className="text-3xl">{String(highScore).padStart(4, '0')}</span>
        </div>
      </div>

      {/* Grid Canvas - Brutalist Pixel */}
      <div className="relative aspect-square w-full max-w-[480px] bg-black border-4 border-white shadow-[0_0_40px_rgba(255,255,255,0.1)] overflow-hidden">
        {/* Raster Grid */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#00f3ff 1px, transparent 1px), linear-gradient(90deg, #ff00ff 1px, transparent 1px)`,
            backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
          }}
        />

        <div className="relative w-full h-full p-1">
           {gameState === 'PLAYING' && (
             <>
               {/* Food - Vibrant Malfunction */}
               <motion.div
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.2 }}
                  className="absolute"
                  style={{
                    width: `${100 / GRID_SIZE}%`,
                    height: `${100 / GRID_SIZE}%`,
                    left: `${(food.x / GRID_SIZE) * 100}%`,
                    top: `${(food.y / GRID_SIZE) * 100}%`,
                  }}
                >
                  <div className="w-full h-full bg-[#ff00ff] shadow-[2px_2px_0px_white]" />
                </motion.div>

                {/* Snake Entity */}
                {snake.map((segment, i) => (
                  <div
                    key={`${i}-${segment.x}-${segment.y}`}
                    className="absolute"
                    style={{
                      width: `${100 / GRID_SIZE}%`,
                      height: `${100 / GRID_SIZE}%`,
                      left: `${(segment.x / GRID_SIZE) * 100}%`,
                      top: `${(segment.y / GRID_SIZE) * 100}%`,
                      zIndex: snake.length - i,
                    }}
                  >
                    <div 
                      className={`w-full h-full border border-black ${
                        i === 0 
                          ? 'bg-white shadow-[0_0_10px_#00f3ff] z-10' 
                          : 'bg-[#00f3ff]'
                      }`} 
                    />
                  </div>
                ))}
             </>
           )}
        </div>

        {/* Binary Overlays */}
        <AnimatePresence>
          {gameState === 'START' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/95 animate-tearing"
            >
              <Gamepad2 className="w-16 h-16 text-[#00f3ff] mb-6" />
              <h2 className="text-3xl font-pixel text-[#00f3ff] uppercase mb-2 glitch-text tracking-tighter">DATA_RECOVERY</h2>
              <p className="text-[#ff00ff] text-[10px] mb-8 text-center px-12 leading-relaxed">INITIATE SEQUENCE BY DEPRESSING THE VIRTUAL INTERFACE BUTTON</p>
              <button
                onClick={() => setGameState('PLAYING')}
                className="px-10 py-4 bg-white text-black text-sm uppercase hover:bg-[#ff00ff] hover:text-white transition-all shadow-[8px_8px_0px_#00f3ff]"
                id="start-game-btn"
              >
                CONNECT_
              </button>
            </motion.div>
          )}

          {gameState === 'OVER' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/95 text-red-500"
            >
              <AlertTriangle className="w-16 h-16 mb-4 animate-glitch" />
              <h2 className="text-4xl font-pixel uppercase mb-4 tracking-tighter">FATAL_EXCEPTION</h2>
              <div className="flex flex-col items-center gap-2 mb-10">
                <span className="text-[10px] text-white/50 uppercase">TOTAL_DATA_LOSS</span>
                <span className="text-5xl font-pixel text-white bg-red-600 px-4">{score}</span>
              </div>
              <button
                onClick={resetGame}
                className="flex items-center gap-3 px-8 py-4 border-4 border-red-500 text-red-500 hover:bg-red-500 hover:text-black transition-all shadow-[6px_6px_0px_white]"
                id="retry-game-btn"
              >
                <RefreshCcw className="w-6 h-6" /> RELOAD_CORE
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full bg-[#ff00ff]/10 p-2 text-[8px] text-white/40 uppercase text-center border-t border-[#ff00ff]/20">
        SCAN_MODE: ACTIVE // THREAT_LEVEL: MINIMAL // PACKET_LOSS: 0.00%
      </div>
    </div>
  );
}
