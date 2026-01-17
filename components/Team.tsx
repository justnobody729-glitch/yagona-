
import React from 'react';
import { TEAM } from '../constants';
import { useApp } from '../App';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Team: React.FC = () => {
  const { t } = useApp();

  return (
    <section id="team" className="py-24 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">{t.team.tag}</span>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white">{t.team.title}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="relative aspect-square rounded-[3rem] overflow-hidden mb-6 glass border-black/5 dark:border-white/10 p-2">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover rounded-[2.5rem] grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-x-0 bottom-6 flex justify-center gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">
                  {[Github, Linkedin, Twitter].map((Icon, idx) => (
                    <a key={idx} href="#" className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-xl">
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h3>
              <p className="text-blue-600 dark:text-blue-400 text-sm font-bold mb-4">{member.role}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {member.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
