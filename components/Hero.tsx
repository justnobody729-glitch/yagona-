
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { useApp } from '../App';

const Hero: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="home" className="relative min-h-[95vh] flex items-center justify-center pt-28 overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-[80px] animate-float-slow"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center z-10">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border-black/5 dark:border-white/10 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 mb-10 animate-in fade-in slide-in-from-top-10 duration-1000">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>
          {t.hero.tag}
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter mb-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-150 text-slate-900 dark:text-white leading-[0.95] max-w-5xl mx-auto">
          {t.hero.title.split(' ').map((word: string, i: number) => 
            word === 'YAGONA' 
            ? <span key={i} className="text-gradient block md:inline"> {word}</span> 
            : ` ${word}`
          )}
        </h1>

        <p className="max-w-2xl mx-auto text-slate-500 dark:text-gray-400 text-lg md:text-2xl mb-14 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300 leading-relaxed">
          {t.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
          <a href="#contact" className="w-full sm:w-auto px-12 py-6 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-black transition-all flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(37,99,235,0.3)] text-lg hover:-translate-y-1 active:scale-95 group">
            {t.hero.ctaPrimary} <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#courses" className="w-full sm:w-auto px-12 py-6 rounded-full glass border-black/5 dark:border-white/10 hover:bg-white/10 dark:hover:bg-white/10 text-slate-700 dark:text-white font-black transition-all flex items-center justify-center gap-3 text-lg hover:-translate-y-1 active:scale-95">
            {t.hero.ctaSecondary} <Play size={20} fill="currentColor" />
          </a>
        </div>

        {/* Dynamic Partner Logos */}
        <div className="mt-28 flex flex-wrap items-center justify-center gap-10 md:gap-20 opacity-20 dark:opacity-30 grayscale hover:grayscale-0 transition-all duration-1000 animate-in fade-in zoom-in-95 duration-1000 delay-700">
          {['Microsoft', 'Apple', 'Google', 'Meta', 'Amazon'].map((brand) => (
            <span key={brand} className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">{brand}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
