import * as React from 'react';
import { useState, useEffect } from 'react';
import { Clock, Pause, Play } from 'lucide-react';

interface GameTimerProps {
  isRunning: boolean;
}

export const GameTimer: React.FC<GameTimerProps> = ({ isRunning }) => {
  const [seconds, setSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    // Timer runs only if global state is running AND local pause is false
    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, isPaused]);

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex items-center gap-2 bg-space-900/80 pl-4 pr-1 py-1 rounded-full border border-space-700 text-space-accent font-mono text-lg shadow-[0_0_10px_rgba(56,189,248,0.2)] animate-in fade-in slide-in-from-top-2">
      <Clock className={`w-4 h-4 ${isRunning && !isPaused ? 'animate-pulse-slow' : ''}`} />
      <span className="min-w-[50px]">{formatTime(seconds)}</span>
      
      <button 
        onClick={togglePause}
        className="p-1.5 ml-1 hover:bg-space-800 rounded-full transition-colors text-gray-400 hover:text-white"
        title={isPaused ? "Reprendre" : "Pause"}
      >
        {isPaused || !isRunning ? (
          <Play className="w-3 h-3 fill-current" />
        ) : (
          <Pause className="w-3 h-3 fill-current" />
        )}
      </button>
    </div>
  );
};