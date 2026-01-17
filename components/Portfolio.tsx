
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import { useApp } from '../App';

const Portfolio: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="work" className="py-24 px-6 lg:px-24 bg-black/[0.02] dark:bg-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">{t.work.tag}</span>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white">{t.work.title.split(' ')[0]} <span className="text-gradient">{t.work.title.split(' ').slice(1).join(' ')}</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PROJECTS.map((project, idx) => (
            <div 
              key={project.id} 
              className={`group cursor-pointer ${idx === 2 ? 'lg:col-span-2' : ''}`}
            >
              <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 glass border-black/5 dark:border-white/10 shadow-xl">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                    <ArrowUpRight size={32} />
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-4">
                <div>
                  <div className="flex gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[10px] font-bold tracking-wider uppercase text-slate-500 dark:text-gray-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-500 dark:text-gray-400 mt-2 max-w-lg">{project.description}</p>
                </div>
                <div className="text-sm font-medium text-slate-400 italic">
                  {project.category}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="px-10 py-5 rounded-2xl glass border-black/10 dark:border-white/10 hover:border-blue-600 dark:hover:border-white/30 text-slate-900 dark:text-white transition-all font-bold text-lg shadow-sm">
            {t.work.cta}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
