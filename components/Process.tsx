
import React from 'react';
import { useApp } from '../App';
import { ICON_MAP } from '../constants';

const Process: React.FC = () => {
  const { t } = useApp();
  const icons = ['ClipboardCheck', 'Trophy', 'Rocket', 'RefreshCcw'];
  const colors = ['text-cyan-400', 'text-yellow-500', 'text-blue-500', 'text-emerald-500'];
  const bgColors = ['bg-cyan-400/10', 'bg-yellow-500/10', 'bg-blue-500/10', 'bg-emerald-500/10'];
  const borderColors = ['border-cyan-400/30', 'border-yellow-500/30', 'border-blue-500/30', 'border-emerald-500/30'];

  return (
    <section id="process" className="py-24 px-6 lg:px-24 bg-[#030712] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[150px] -z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <span className="text-yellow-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">
            {t.process.tag}
          </span>
          <h2 className="text-5xl lg:text-7xl font-black mb-8 text-white tracking-tight">
            {t.process.title.split(' ')[0]} <span className="text-cyan-400">{t.process.title.split(' ')[1]}</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {t.process.subtitle}
          </p>
        </div>

        <div className="relative">
          {/* Central Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-yellow-500 to-transparent -translate-x-1/2 hidden lg:block"></div>
          {/* Mobile Left Line */}
          <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-yellow-500 to-transparent lg:hidden"></div>

          <div className="space-y-12 lg:space-y-0">
            {t.process.items.map((item: any, i: number) => {
              const IconComponent = ICON_MAP[icons[i]];
              const isEven = i % 2 === 0;

              return (
                <div key={i} className={`flex flex-col lg:flex-row items-center justify-between w-full ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Content Container */}
                  <div className={`w-full lg:w-[45%] ${isEven ? 'lg:text-right' : 'lg:text-left'} pl-12 lg:pl-0`}>
                    <div className={`glass p-8 lg:p-10 rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all group relative ${!isEven ? 'lg:mr-auto' : 'lg:ml-auto'}`}>
                      {/* Icon Box */}
                      <div className={`w-14 h-14 rounded-2xl ${bgColors[i]} ${borderColors[i]} border flex items-center justify-center mb-6 ${isEven ? 'lg:ml-auto' : 'lg:mr-auto'}`}>
                        <IconComponent className={colors[i]} size={28} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Dot on the line */}
                  <div className="absolute left-4 lg:left-1/2 top-10 lg:top-1/2 -translate-y-1/2 -translate-x-1/2 z-20">
                    <div className={`w-4 h-4 rounded-full bg-[#030712] border-2 ${i === 0 ? 'border-cyan-400' : 'border-yellow-500'} relative`}>
                      <div className={`absolute inset-0 rounded-full animate-ping opacity-30 ${i === 0 ? 'bg-cyan-400' : 'bg-yellow-500'}`}></div>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden lg:block w-[45%]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
