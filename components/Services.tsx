
import React from 'react';
import { SERVICES, ICON_MAP } from '../constants';
import { useApp } from '../App';

const Services: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="services" className="py-24 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">{t.services.tag}</span>
            <h2 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight text-slate-900 dark:text-white">
              {t.services.title}
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-lg leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
          <div className="hidden md:block pb-2">
            <div className="h-[1px] w-32 bg-gradient-to-r from-blue-600 to-transparent"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.icon];
            return (
              <div 
                key={service.id} 
                className="group p-8 rounded-3xl glass border-black/5 dark:border-white/5 hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden shadow-sm dark:shadow-none"
              >
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-5 dark:group-hover:opacity-10 transition-opacity">
                   <IconComponent size={120} className="text-blue-600 dark:text-blue-500" />
                </div>
                
                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-8 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <IconComponent size={28} />
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{service.title}</h3>
                <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  Learn More 
                  <span className="w-0 group-hover:w-8 h-[1px] bg-slate-900 dark:bg-white transition-all duration-500"></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
