
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import { Language, translations } from '../utils/translations';
import Breadcrumbs from './ui/Breadcrumbs';

interface ReturnPolicyProps {
  onBack: () => void;
  language?: Language;
}

const ReturnPolicy: React.FC<ReturnPolicyProps> = ({ onBack, language = 'vi' }) => {
  const t = translations[language].returnPolicy;
  const tFooter = translations[language].footer;

  return (
    <div className="pt-24 pb-20 min-h-screen bg-stone-50 dark:bg-dark-950 transition-colors duration-300">
      <div className="container mx-auto px-6 md:px-40 max-w-4xl">
        <div className="mb-8">
          <Breadcrumbs 
            onHomeClick={onBack}
            items={[
              { label: tFooter.support },
              { label: t.title, isActive: true }
            ]}
          />
        </div>

        <FadeIn direction="up" className="bg-white dark:bg-dark-900 rounded-3xl p-8 md:p-12 border border-stone-200 dark:border-white/5 shadow-xl">
          {/* ... existing content ... */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500">
              <RefreshCw size={32} />
            </div>
            <div>
              <h1 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100">{t.title}</h1>
              <p className="text-stone-500 mt-1">{t.subtitle}</p>
            </div>
          </div>

          <div className="space-y-10 text-stone-700 dark:text-stone-300 leading-relaxed">
            <section>
              <h2 className="font-serif text-2xl text-stone-900 dark:text-stone-100 mb-4 flex items-center gap-2">
                <ShieldCheck size={20} className="text-gold-500" />
                {t.section1.title}
              </h2>
              <p className="mb-4" dangerouslySetInnerHTML={{ __html: t.section1.desc }} />
              <ul className="space-y-3 pl-4 border-l-2 border-gold-500/30">
                {t.section1.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <AlertCircle size={16} className="text-rose-500 mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-stone-900 dark:text-stone-100 mb-4 flex items-center gap-2">
                <CheckCircle size={20} className="text-gold-500" />
                {t.section2.title}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {t.section2.steps.map((step, idx) => (
                  <div key={idx} className="bg-stone-50 dark:bg-white/5 p-6 rounded-xl border border-stone-200 dark:border-white/10">
                    <span className="text-4xl font-serif text-gold-500/20 mb-2 block">0{idx + 1}</span>
                    <h3 className="font-bold mb-2">{step.title}</h3>
                    <p className="text-sm">{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-stone-900 dark:text-stone-100 mb-4">
                {t.section3.title}
              </h2>
              <p className="mb-4">{t.section3.desc}</p>
              <ul className="list-disc list-inside space-y-2 text-stone-600 dark:text-stone-400">
                {t.section3.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <div className="bg-gold-500/10 border border-gold-500/20 p-6 rounded-xl mt-8">
              <p className="text-center font-medium text-gold-600 dark:text-gold-400" dangerouslySetInnerHTML={{ __html: t.contactNote }} />
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default ReturnPolicy;
