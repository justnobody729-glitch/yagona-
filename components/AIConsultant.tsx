
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw } from 'lucide-react';
import { getProjectConsultation } from '../services/geminiService';
import { useApp } from '../App';

const AIConsultant: React.FC = () => {
  const { language, t } = useApp();
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; content: string }[]>([
    { role: 'bot', content: t.ai.reset }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Re-initialize if language changes
  useEffect(() => {
    setMessages([{ role: 'bot', content: t.ai.reset }]);
  }, [language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    const botResponse = await getProjectConsultation(userMessage, language);
    setMessages(prev => [...prev, { role: 'bot', content: botResponse }]);
    setLoading(false);
  };

  return (
    <section id="consultant" className="py-24 px-6 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-black/5 dark:border-white/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={16} />
            {t.ai.tag}
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-6 text-slate-900 dark:text-white tracking-tighter">{t.ai.title}</h2>
          <p className="text-slate-500 dark:text-gray-400 text-lg">{t.ai.subtitle}</p>
        </div>

        <div className="glass rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col h-[600px] border-black/5 dark:border-white/5 bg-white/40 dark:bg-gray-900/40">
          <div className="p-6 bg-black/[0.02] dark:bg-white/5 border-b border-black/5 dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center border border-blue-500/30">
                <Bot className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Nexus Strategy Engine</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-green-600 dark:text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  {t.ai.status}
                </span>
              </div>
            </div>
            <button 
              onClick={() => setMessages([{ role: 'bot', content: t.ai.reset }])}
              className="text-slate-400 hover:text-blue-600 dark:text-gray-500 dark:hover:text-white transition-colors p-2"
            >
              <RefreshCw size={18} />
            </button>
          </div>

          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
          >
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-blue-600' : 'bg-slate-200 dark:bg-gray-800 border border-black/5 dark:border-white/10'}`}>
                    {m.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-blue-600 dark:text-blue-400" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-blue-600 text-white' : 'glass text-slate-800 dark:text-gray-200'}`}>
                    {m.content}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-gray-800 flex items-center justify-center">
                    <Bot size={16} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="p-4 rounded-2xl glass text-blue-600 dark:text-blue-400 text-sm animate-pulse">
                    {t.ai.thinking}
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-4 bg-black/[0.02] dark:bg-white/5 border-t border-black/5 dark:border-white/10 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.ai.placeholder}
              className="flex-1 bg-white/50 dark:bg-transparent border border-black/5 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-900 dark:text-white"
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-2xl px-6 transition-all flex items-center justify-center shadow-lg shadow-blue-600/20"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;
