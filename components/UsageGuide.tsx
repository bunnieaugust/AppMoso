
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Flame, Clock, Zap, AlertTriangle, Thermometer } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import { Language, translations } from '../utils/translations';
import Breadcrumbs from './ui/Breadcrumbs';

interface UsageGuideProps {
  onBack: () => void;
  language?: Language;
}

const UsageGuide: React.FC<UsageGuideProps> = ({ onBack, language = 'vi' }) => {
  const t = translations[language].usageGuide;
  const tFooter = translations[language].footer;

  const icons = [Zap, Flame, Thermometer, Clock];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-stone-50 dark:bg-dark-950 transition-colors duration-300">
      <div className="container mx-auto px-6 md:px-40 max-w-5xl">
        <div className="mb-8">
          <Breadcrumbs 
            onHomeClick={onBack}
            items={[
              { label: tFooter.support },
              { label: t.title, isActive: true }
            ]}
          />
        </div>

        <FadeIn direction="up" className="text-center mb-12">
          {/* ... content ... */}
          <h1 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-stone-100 mb-4">
            {t.title} <br />
            <span className="text-gold-500 italic">{t.subtitle}</span>
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto">
            {t.desc}
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="space-y-6">
             {t.steps.map((step, idx) => {
               const Icon = icons[idx] || Zap;
               return (
                 <FadeIn
                   key={idx}
                   direction="left"
                   delay={idx * 0.1}
                   className="flex gap-4 p-6 bg-white dark:bg-white/5 rounded-2xl border border-stone-100 dark:border-white/5 hover:border-gold-500/30 transition-colors shadow-lg shadow-stone-200/50 dark:shadow-none"
                 >
                   <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-gold-500/30">
                     <Icon size={24} />
                   </div>
                   <div>
                     <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100 mb-2">
                       {step.title}
                     </h3>
                     <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                       {step.desc}
                     </p>
                   </div>
                 </FadeIn>
               );
             })}
          </div>

          <FadeIn direction="right" delay={0.2} className="bg-stone-900 rounded-3xl overflow-hidden relative min-h-[400px]">
             {/* Simulated Illustration Graphic */}
             <div className="absolute inset-0 bg-gradient-to-br from-stone-800 to-black p-8 flex flex-col items-center justify-center text-center">
                <div className="w-48 h-48 rounded-full border-4 border-gold-500/20 flex items-center justify-center relative mb-8 animate-pulse">
                   <div className="w-40 h-40 rounded-full border-2 border-gold-500/40 flex items-center justify-center">
                      <Thermometer size={64} className="text-gold-500" />
                   </div>
                   <div className="absolute -top-4 -right-4 bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-bounce">
                     Max 90°C
                   </div>
                </div>
                <h3 className="text-white font-serif text-2xl mb-2">{t.techTitle}</h3>
                <p className="text-stone-400 text-sm max-w-xs">
                  {t.techDesc}
                </p>
             </div>
          </FadeIn>
        </div>

        <FadeIn direction="up" delay={0.3} className="bg-rose-50 dark:bg-rose-900/10 border border-rose-200 dark:border-rose-500/20 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-4">
             <AlertTriangle className="text-rose-500" size={24} />
             <h3 className="font-serif text-2xl text-stone-900 dark:text-stone-100">{t.noteTitle}</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-stone-700 dark:text-stone-300">
             <ul className="list-disc list-inside space-y-2">
               {t.notes1.map((note, idx) => (
                 <li key={idx}>{note}</li>
               ))}
             </ul>
             <ul className="list-disc list-inside space-y-2">
               {t.notes2.map((note, idx) => (
                 <li key={idx}>{note}</li>
               ))}
             </ul>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default UsageGuide;
