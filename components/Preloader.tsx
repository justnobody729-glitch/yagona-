
import React, { useState, useEffect } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            onComplete();
          }, 800);
          return 100;
        }
        // Random incremental steps for a "real" loading feel
        const increment = Math.floor(Math.random() * 3) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center transition-all duration-1000 ease-in-out ${progress === 100 ? 'translate-y-[-100%]' : 'translate-y-0'} bg-[#030712]`}>
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Container */}
        <div className="relative mb-8 h-32 flex flex-col items-center justify-center">
          {/* Animated Text Outline */}
          <div className="relative">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white/5 uppercase select-none leading-none">
              YAGONA
            </h1>
            
            {/* Liquid Fill Overlay */}
            <div 
              className="absolute top-0 left-0 w-full overflow-hidden transition-all duration-300 ease-out"
              style={{ height: `${progress}%`, top: `${100 - progress}%` }}
            >
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-blue-600 uppercase select-none absolute bottom-0 left-0 w-full leading-none">
                YAGONA
              </h1>
            </div>

            {/* Subtle Reflection */}
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-blue-400/20 uppercase select-none absolute top-full left-0 w-full scale-y-[-0.3] blur-sm opacity-30 mt-2 leading-none">
              YAGONA
            </h1>
          </div>
          
          <div className="flex items-center gap-3 mt-4 overflow-hidden">
             <div className="h-[2px] bg-yellow-500 transition-all duration-1000" style={{ width: `${progress * 0.4}px` }}></div>
             <span className="text-[10px] md:text-[12px] font-black tracking-[0.5em] text-yellow-500 uppercase opacity-50">
               IT ACADEMY
             </span>
             <div className="h-[2px] bg-yellow-500 transition-all duration-1000" style={{ width: `${progress * 0.4}px` }}></div>
          </div>
        </div>

        {/* Counter */}
        <div className="mt-12 overflow-hidden">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-6xl md:text-8xl font-black text-white/90">
              {progress.toString().padStart(2, '0')}
            </span>
            <span className="text-xl font-bold text-blue-600">%</span>
          </div>
          <div className="w-full h-[1px] bg-white/10 mt-2 relative">
             <div 
               className="absolute top-0 left-0 h-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.8)] transition-all duration-300 ease-out"
               style={{ width: `${progress}%` }}
             ></div>
          </div>
        </div>

        <p className="mt-12 text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase animate-pulse">
          Crafting Digital Excellence
        </p>
      </div>

      {/* Wipe transition overlay */}
      <div className={`absolute inset-0 bg-blue-600 z-[210] transition-all duration-700 ease-in-out ${progress === 100 ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}></div>
    </div>
  );
};

export default Preloader;
