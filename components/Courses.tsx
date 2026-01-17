
import React from 'react';
import { COURSES, ICON_MAP } from '../constants';
import { useApp } from '../App';
import { ArrowRight, Clock, MapPin } from 'lucide-react';

const Courses: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="courses" className="py-24 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">{t.courses.tag}</span>
          <h2 className="text-4xl lg:text-7xl font-black mb-6 tracking-tight text-slate-900 dark:text-white">
            {t.courses.title}
          </h2>
          <p className="text-slate-500 dark:text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            {t.courses.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {COURSES.map((course, i) => {
            const IconComponent = ICON_MAP[course.icon];
            return (
              <div 
                key={course.id} 
                className="reveal group p-10 rounded-[3rem] glass border-black/5 dark:border-white/5 hover:border-blue-500/50 transition-all duration-700 hover:-translate-y-4 relative overflow-hidden flex flex-col h-full shadow-[0_20px_50px_rgba(0,0,0,0.03)]"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="flex justify-between items-start mb-10">
                  <div className="flex gap-2">
                    <span className="px-4 py-1.5 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider shadow-lg shadow-blue-600/20">
                      {t.courses.premium}
                    </span>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-700 shadow-xl group-hover:shadow-blue-600/40">
                    <IconComponent size={28} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-black mb-4 text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{course.title}</h3>
                <p className="text-slate-500 dark:text-gray-400 text-base leading-relaxed mb-10 flex-1">
                  {course.desc}
                </p>

                <div className="space-y-4 mb-10">
                   <div className="flex items-center gap-3 text-sm font-bold text-slate-400">
                     <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center"><Clock size={16} className="text-blue-500" /></div>
                     {course.duration}
                   </div>
                   <div className="flex items-center gap-3 text-sm font-bold text-slate-400">
                     <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center"><MapPin size={16} className="text-blue-500" /></div>
                     {course.type}
                   </div>
                </div>

                <div className="border-t border-black/5 dark:border-white/10 pt-10">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{t.courses.pricePrefix}</div>
                      <div className="text-2xl font-black text-slate-900 dark:text-white">{course.monthly} so'm</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{t.courses.discount}</div>
                      <div className="text-lg font-black text-blue-400 line-through opacity-40">{course.oldTotal}</div>
                    </div>
                  </div>
                </div>

                <button className="mt-10 w-full py-5 rounded-[1.8rem] bg-slate-900 dark:bg-white text-white dark:text-black font-black text-sm hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-all flex items-center justify-center gap-3 shadow-2xl hover:shadow-blue-600/30 group active:scale-95">
                  {t.courses.enroll} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Courses;
