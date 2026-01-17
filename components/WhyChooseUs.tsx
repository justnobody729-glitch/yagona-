
import React from 'react';
import { Target, Rocket, Shield, Clock } from 'lucide-react';
import { useApp } from '../App';

const WhyChooseUs: React.FC = () => {
  const { t } = useApp();
  
  const benefits = [
    { icon: <Target className="text-blue-600 dark:text-blue-500" />, title: t.approach.items[0], desc: "Tailored to your specific goals." },
    { icon: <Rocket className="text-purple-600 dark:text-purple-500" />, title: t.approach.items[1], desc: "Optimized for every device." },
    { icon: <Shield className="text-green-600 dark:text-green-500" />, title: t.approach.items[2], desc: "Built with speed in mind." },
    { icon: <Clock className="text-orange-600 dark:text-orange-500" />, title: t.approach.items[3], desc: "Transparent workflow." }
  ];

  return (
    <section id="approach" className="py-24 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-widest text-xs mb-4 block">{t.approach.tag}</span>
            <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight text-slate-900 dark:text-white">{t.approach.title}</h2>
            <p className="text-slate-500 dark:text-gray-400 text-lg mb-10 leading-relaxed">
              {t.approach.subtitle}
            </p>
            <div className="space-y-6">
              {t.approach.items.map((item: string) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-600/10 dark:bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                    <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500"></div>
                  </div>
                  <span className="text-slate-700 dark:text-gray-300 font-bold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="p-8 rounded-3xl glass border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10 transition-all group shadow-sm dark:shadow-none">
                <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{benefit.title}</h3>
                <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
