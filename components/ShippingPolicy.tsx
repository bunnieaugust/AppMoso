
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Truck, Clock, MapPin, PackageSearch } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import { Language, translations } from '../utils/translations';
import Breadcrumbs from './ui/Breadcrumbs';

interface ShippingPolicyProps {
  onBack: () => void;
  language?: Language;
}

const ShippingPolicy: React.FC<ShippingPolicyProps> = ({ onBack, language = 'vi' }) => {
  const t = translations[language].shippingPolicy;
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
          {/* ... content ... */}
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Truck size={32} />
            </div>
            <div>
              <h1 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100">{t.title}</h1>
              <p className="text-stone-500 mt-1">{t.subtitle}</p>
            </div>
          </div>

          <div className="grid gap-8">
            {/* Rates Table */}
            <section className="overflow-hidden rounded-xl border border-stone-200 dark:border-white/10">
              <table className="w-full text-left text-sm text-stone-600 dark:text-stone-300">
                <thead className="bg-stone-100 dark:bg-white/5 font-serif text-stone-900 dark:text-stone-100 uppercase">
                  <tr>
                    {t.tableHeaders.map((header, idx) => (
                      <th key={idx} className="p-4">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-white/5">
                  {t.tableRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-4 flex items-center gap-2"><MapPin size={16} /> {row.region}</td>
                      <td className="p-4">{row.time}</td>
                      <td className="p-4 text-rose-500 font-medium">{row.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {/* Inspection Policy */}
            <section className="bg-stone-50 dark:bg-white/5 p-6 rounded-xl border border-stone-200 dark:border-white/10">
              <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3 flex items-center gap-2">
                <PackageSearch size={20} className="text-gold-500" />
                {t.inspectionTitle}
              </h3>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-sm" dangerouslySetInnerHTML={{ __html: t.inspectionDesc }} />
            </section>

            {/* Packing Standard */}
            <section>
              <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-4">{t.packingTitle}</h3>
              <div className="flex gap-4 items-start">
                 <div className="w-24 h-24 bg-stone-200 dark:bg-white/10 rounded-lg shrink-0 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Packing" />
                 </div>
                 <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                   {t.packingDesc}
                 </p>
              </div>
            </section>

            <div className="border-t border-stone-200 dark:border-white/10 pt-6 mt-2">
               <p className="text-xs text-stone-500 italic">
                 {t.note}
               </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default ShippingPolicy;
