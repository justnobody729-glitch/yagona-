
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sun, Moon, Home, BookOpen, Layers, MessageSquare, Phone } from 'lucide-react';
import { useApp } from '../App';
import { Language } from '../constants';

const Navbar: React.FC = () => {
  const { theme, toggleTheme, language, setLanguage, t } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'courses', 'process', 'team', 'consultant', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' }
  ];

  return (
    <>
      {/* Premium Desktop Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out px-6 ${isScrolled ? 'pt-4' : 'pt-8 md:pt-10'}`}>
        <div className={`mx-auto max-w-7xl transition-all duration-500 ${isScrolled ? 'scale-[0.98]' : 'scale-100'}`}>
          <div className={`relative flex items-center justify-between px-8 md:px-12 py-4 md:py-5 rounded-full transition-all duration-500 border border-transparent ${
            isScrolled 
            ? 'bg-white/10 dark:bg-black/20 backdrop-blur-3xl border-white/10 dark:border-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]' 
            : 'bg-transparent'
          }`}>
            
            {/* Brand Identity */}
            <a href="#" className="flex flex-col items-start group transition-transform duration-300 hover:scale-105">
              <span className="text-2xl md:text-3xl font-black tracking-tighter leading-none text-slate-900 dark:text-white">
                YAGONA
              </span>
              <div className="flex items-center gap-1.5 mt-1 overflow-hidden">
                <div className="h-[1.5px] w-3 bg-yellow-500 transition-all duration-500 group-hover:w-6"></div>
                <span className="text-[7px] md:text-[9px] font-black tracking-[0.4em] text-yellow-500 uppercase whitespace-nowrap">
                  IT ACADEMY
                </span>
              </div>
            </a>

            {/* Centered Navigation Items */}
            <div className="hidden lg:flex items-center gap-12">
              {t.nav.map((item: any) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a 
                    key={item.label} 
                    href={item.href} 
                    className={`text-[10px] font-black uppercase tracking-[0.25em] transition-all duration-300 relative py-2 group ${
                      isActive 
                      ? 'text-blue-600 dark:text-white' 
                      : 'text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-200'
                    }`}
                  >
                    {item.label}
                    <span className={`absolute bottom-0 left-0 h-[2px] bg-blue-600 dark:bg-blue-400 transition-all duration-500 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </a>
                );
              })}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3 md:gap-5">
              {/* Language Selector - Minimalist */}
              <div className="hidden sm:flex items-center bg-black/5 dark:bg-white/5 backdrop-blur-md rounded-full p-1 border border-black/5 dark:border-white/10">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`px-3 py-1.5 rounded-full text-[9px] font-black transition-all duration-300 ${
                      language === lang.code 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              {/* Theme Toggle - Premium Circular */}
              <button 
                onClick={toggleTheme}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5 backdrop-blur-md border border-black/5 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:bg-white dark:hover:bg-white/20 transition-all duration-300 hover:shadow-xl group"
              >
                {theme === 'dark' ? <Sun size={18} className="group-hover:rotate-45 transition-transform" /> : <Moon size={18} className="group-hover:-rotate-12 transition-transform" />}
              </button>

              {/* CTA - Hidden on very small screens */}
              <a 
                href="https://t.me/yagona_academy_admin" 
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex px-8 py-4 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-500 transition-all duration-300 items-center gap-3 shadow-[0_10px_30px_rgba(37,99,235,0.3)] active:scale-95 hover:-translate-y-0.5"
              >
                {t.hero.ctaPrimary.split(' ')[0]} <ArrowRight size={14} strokeWidth={3} />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Premium Floating Dock */}
      <div className="lg:hidden fixed bottom-8 left-6 right-6 z-[100] animate-in slide-in-from-bottom-10 duration-1000 ease-out">
        <div className="bg-white/10 dark:bg-black/30 backdrop-blur-3xl rounded-[2.5rem] p-2.5 border border-white/20 dark:border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] flex items-center justify-around">
          {[
            { id: 'home', icon: Home, label: 'Home', href: '#' },
            { id: 'courses', icon: BookOpen, label: 'Courses', href: '#courses' },
            { id: 'process', icon: Layers, label: 'Process', href: '#process' },
            { id: 'consultant', icon: MessageSquare, label: 'AI', href: '#consultant' },
            { id: 'contact', icon: Phone, label: 'Contact', href: '#contact' },
          ].map((nav) => {
            const isActive = activeSection === nav.id;
            const Icon = nav.icon;
            return (
              <a 
                key={nav.id}
                href={nav.href}
                className={`flex flex-col items-center justify-center w-14 h-14 rounded-[1.8rem] transition-all duration-500 relative ${
                  isActive 
                  ? 'bg-blue-600 text-white shadow-[0_10px_20px_rgba(37,99,235,0.4)] scale-110 -translate-y-3' 
                  : 'text-slate-400 dark:text-gray-500 active:scale-90'
                }`}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                {isActive && (
                   <span className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-white shadow-[0_0_10px_white]"></span>
                )}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Navbar;
