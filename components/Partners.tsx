
import React from 'react';
import { PARTNERS } from '../constants';
import { useApp } from '../App';

const Partners: React.FC = () => {
  const { t } = useApp();
  
  return (
    <section className="py-24 border-y border-black/5 dark:border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
         <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-gray-500 mb-8">{t.partners.title}</h4>
      </div>
      <div className="flex whitespace-nowrap animate-marquee">
        {[...PARTNERS, ...PARTNERS].map((partner, i) => (
          <div key={i} className="flex items-center gap-4 mx-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl">
              {partner.logo}
            </div>
            <span className="text-2xl font-bold tracking-tighter dark:text-white">{partner.name}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Partners;
