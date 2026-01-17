
import React from 'react';
import { Twitter, Github, Linkedin, Mail, ArrowUp, Instagram, Send } from 'lucide-react';
import { useApp } from '../App';

const Footer: React.FC = () => {
  const { t } = useApp();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="pt-24 pb-12 px-6 lg:px-24 bg-white dark:bg-black border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            
            {/* Logo consistent with brand identity */}
            <a href="#" className="flex flex-col items-start mb-8 group">
              <span className="text-3xl font-black tracking-tight leading-none text-slate-900 dark:text-white">
                YAGONA
              </span>
              <div className="flex items-center gap-2 mt-1">
                <div className="h-[2px] w-4 bg-yellow-500"></div>
                <span className="text-[10px] font-bold tracking-[0.3em] text-yellow-500 uppercase">
                  IT ACADEMY
                </span>
                <div className="h-[2px] w-4 bg-yellow-500"></div>
              </div>
            </a>

            <p className="text-slate-500 dark:text-gray-400 max-w-sm text-lg mb-8 leading-relaxed">
              IT sohasida professional mutaxassis bo'lish yo'lida birinchi qadamingizni qo'ying.
            </p>
            <div className="flex gap-4">
              {[Instagram, Send, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-blue-600 transition-all group shadow-sm">
                  <Icon size={20} className="text-slate-400 dark:text-gray-400 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-[10px] uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Tezkor havolalar</h4>
            <ul className="space-y-4 text-slate-600 dark:text-gray-400 font-medium text-sm">
              {t.nav.map((item: any) => (
                <li key={item.label}><a href={item.href} className="hover:text-blue-600 dark:hover:text-white transition-colors">{item.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-[10px] uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Dasturchilar</h4>
            <div className="space-y-2 text-slate-500 dark:text-gray-400 text-sm">
               <p className="font-bold text-slate-900 dark:text-white">• Isoqov Og'abek</p>
               <p className="font-bold text-slate-900 dark:text-white">• Xushvaqtova Ziyoda</p>
               <p className="mt-4 opacity-70">@yagona_academy_admin</p>
               <p className="opacity-70">+998 91 971 01 97</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-black/5 dark:border-white/5 gap-6">
          <p className="text-slate-400 dark:text-gray-500 text-[10px] font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} YAGONA IT ACADEMY. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Maxfiylik</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Shartlar</a>
          </div>
          <button 
            onClick={scrollToTop}
            className="p-3 rounded-full glass border-black/10 dark:border-white/10 hover:border-blue-600 dark:hover:border-blue-500 transition-all shadow-xl"
          >
            <ArrowUp size={20} className="text-slate-900 dark:text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
