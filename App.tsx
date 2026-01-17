
import React, { useState, useEffect, createContext, useContext } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Process from './components/Process';
import Team from './components/Team';
import AIConsultant from './components/AIConsultant';
import Partners from './components/Partners';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import { Language, TRANSLATIONS } from './constants';
import { Send, Phone, MapPin, Mail } from 'lucide-react';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  t: any;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};

function App() {
  const [language, setLanguage] = useState<Language>('uz');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Reveal Observer Logic
    const observerOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('reveal-left') || entry.target.classList.contains('reveal-right')) {
            entry.target.classList.add('reveal-visible-side');
          } else {
            entry.target.classList.add('reveal-visible');
          }
          // Optional: stop observing once revealed
          // observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [loading]); // Re-run when loading finished to ensure elements are in DOM

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    }
    const timer = setTimeout(() => setLoading(false), 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.add('light');
      html.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const t = TRANSLATIONS[language];

  return (
    <AppContext.Provider value={{ language, setLanguage, theme, toggleTheme, t }}>
      <Preloader onComplete={() => setLoading(false)} />

      <div className={`min-h-screen bg-[#fdfdfd] dark:bg-[#030712] text-slate-900 dark:text-white transition-all duration-1000 selection:bg-blue-600 selection:text-white pb-20 lg:pb-0 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        
        {/* Animated Background Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] bg-blue-600/10 rounded-full blur-[120px] animate-float-slow"></div>
          <div className="absolute bottom-[20%] right-[10%] w-[25vw] h-[25vw] bg-purple-600/10 rounded-full blur-[100px] animate-float"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-yellow-500/5 rounded-full blur-[150px] animate-pulse-slow"></div>
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#888 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>

        <Navbar />
        
        <main className="relative z-10">
          <Hero />
          
          <div className="border-y border-black/5 dark:border-white/5 py-12 bg-black/[0.01] dark:bg-white/[0.02] reveal">
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {t.stats.map((stat: any, i: number) => (
                  <div key={stat.label} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                    <div className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">{stat.value}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal"><Courses /></div>
          <div className="reveal"><Process /></div>
          <div className="reveal"><Team /></div>
          <div className="reveal"><Partners /></div>
          <div className="reveal"><AIConsultant /></div>

          <section id="contact" className="py-24 px-6 lg:px-24">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
                <div className="reveal-left">
                  <h2 className="text-4xl md:text-6xl font-black mb-12 text-slate-900 dark:text-white tracking-tighter">
                    {t.contact.title}
                  </h2>
                  <div className="space-y-8">
                    {[
                      { icon: MapPin, label: 'Address', val: 'Surxondaryo, Denov parki' },
                      { icon: Phone, label: 'Phone', val: '+998 88 786 60 00' },
                      { icon: Mail, label: 'Email', val: 'yagonaacademy@gmail.com' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-6 group reveal" style={{ transitionDelay: `${i * 150}ms` }}>
                        <div className="w-16 h-16 rounded-3xl glass flex items-center justify-center text-blue-600 border border-blue-500/10 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                          <item.icon size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-500 text-[10px] uppercase tracking-widest mb-1">{item.label}</h4>
                          <p className="font-bold text-lg dark:text-white">{item.val}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="reveal-right">
                  <div className="glass rounded-[3rem] p-10 md:p-12 border-black/5 dark:border-white/10 shadow-2xl relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-blue-600/20 transition-all duration-700"></div>
                     <h3 className="text-2xl font-bold mb-8 text-slate-900 dark:text-white relative z-10">{t.contact.formTitle}</h3>
                     <form className="space-y-6 relative z-10">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <input type="text" placeholder={t.contact.name} className="w-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-blue-500 transition-all text-slate-900 dark:text-white" />
                         <input type="text" placeholder={t.contact.phone} className="w-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-blue-500 transition-all text-slate-900 dark:text-white" />
                       </div>
                       <select className="w-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-blue-500 transition-all text-slate-500 dark:text-gray-400">
                         <option value="" disabled selected>{t.contact.course}</option>
                         <option value="frontend">Frontend Development</option>
                         <option value="cyber">Cybersecurity</option>
                         <option value="comp">Computer Literacy</option>
                       </select>
                       <button className="w-full py-5 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 group active:scale-[0.98]">
                         {t.contact.send} <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                       </button>
                     </form>
                  </div>
                </div>
              </div>

              <div className="w-full rounded-[3rem] overflow-hidden glass border-black/5 dark:border-white/10 shadow-2xl h-[450px] relative reveal">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3372.81217779787!2d67.89805051157734!3d38.27512688306312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5110017b1edd9%3A0x85b33018cd87c356!2sAfrosiyob%20Park!5e1!3m2!1suz!2s!4v1768643905574!5m2!1suz!2s" 
                  className="absolute inset-0 w-full h-full grayscale-[0.2] dark:grayscale-[0.8] hover:grayscale-0 transition-all duration-1000"
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </AppContext.Provider>
  );
}

export default App;
