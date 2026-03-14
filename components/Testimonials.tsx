
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';
import { Language, translations } from '../utils/translations';
import FadeIn from './ui/FadeIn';
import LazyImage from './ui/LazyImage';
import { Marquee } from './ui/Marquee';

interface TestimonialsProps {
  language?: Language;
}

interface ReviewCardProps {
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  name,
  role,
  content,
  avatar,
  rating
}) => {
  return (
    <figure
      className={`
        relative h-full w-64 md:w-72 cursor-pointer overflow-hidden rounded-2xl border p-6
        transition-all duration-300
        border-stone-200 bg-white/50 hover:bg-white hover:shadow-xl hover:border-gold-500/30
        dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10
      `}
    >
      <div className="flex flex-row items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full overflow-hidden border border-stone-200 dark:border-white/20">
           <LazyImage 
             src={avatar} 
             alt={name} 
             className="w-full h-full object-cover"
             containerClassName="w-full h-full"
           />
        </div>
        <div className="flex flex-col">
          <figcaption className="text-sm font-bold font-serif text-stone-900 dark:text-stone-100">
            {name}
          </figcaption>
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">{role}</p>
        </div>
        <Quote className="ml-auto text-gold-200 dark:text-gold-900/40" size={20} />
      </div>
      
      <blockquote className="text-sm italic text-stone-600 dark:text-stone-300 leading-relaxed mb-4 line-clamp-4">
        "{content}"
      </blockquote>

      <div className="flex text-gold-500 gap-0.5">
         {[...Array(rating)].map((_, i) => (
            <Star key={i} size={12} fill="currentColor" />
         ))}
      </div>
    </figure>
  );
};

const Testimonials: React.FC<TestimonialsProps> = ({ language = 'vi' }) => {
  const t = translations[language].testimonials;

  const avatars = [
     'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop',
     'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
     'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop',
     'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop',
     'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=150&auto=format&fit=crop',
     'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
     'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
     'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop',
  ];

  // Prepare Data
  const testimonials: Testimonial[] = t.items.map((item: any, index: number) => ({
      id: String(index + 1),
      name: item.name,
      role: item.role,
      content: item.content,
      rating: 5,
      avatar: avatars[index % avatars.length]
  }));

  // Duplicate list to ensure we have enough items for 4 columns
  const allReviews = [...testimonials, ...testimonials, ...testimonials].slice(0, 16);

  const firstRow = allReviews.slice(0, allReviews.length / 4);
  const secondRow = allReviews.slice(allReviews.length / 4, allReviews.length / 2);
  const thirdRow = allReviews.slice(allReviews.length / 2, (allReviews.length * 3) / 4);
  const fourthRow = allReviews.slice((allReviews.length * 3) / 4);

  return (
    <section id="testimonials" className="py-24 bg-[#FDFBF7] dark:bg-black transition-colors duration-500 overflow-hidden">
      <div className="container mx-auto px-6 md:px-20 lg:px-40 mb-16 relative z-20">
         <FadeIn direction="up" className="text-center">
             <span className="text-gold-600 dark:text-gold-400 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
               {t.label}
             </span>
             <h2 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-stone-100 mb-4">
               {t.title1} <span className="text-gold-500">Moso</span>{t.questionMark}
             </h2>
             <div className="flex items-center justify-center gap-2 text-stone-500 dark:text-stone-400">
                <div className="flex text-gold-500">
                   {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <span>{t.rating}</span>
             </div>
         </FadeIn>
      </div>

      {/* 3D Marquee Container */}
      <div className="relative flex h-[600px] md:h-[700px] w-full flex-row items-center justify-center gap-4 overflow-hidden [perspective:300px]">
        <div
          className="flex flex-row items-center gap-6"
          style={{
            transform:
              "translateX(-20px) translateY(0px) translateZ(-50px) rotateX(15deg) rotateY(-5deg) rotateZ(10deg)",
          }}
        >
          {/* Column 1 */}
          <Marquee pauseOnHover vertical className="[--duration:30s] [--gap:1.5rem]">
            {firstRow.map((review, idx) => (
              <ReviewCard 
                key={`1-${idx}`} 
                name={review.name}
                role={review.role}
                content={review.content}
                avatar={review.avatar}
                rating={review.rating}
              />
            ))}
          </Marquee>

          {/* Column 2 - Reverse */}
          <Marquee reverse pauseOnHover vertical className="[--duration:35s] [--gap:1.5rem]">
            {secondRow.map((review, idx) => (
              <ReviewCard 
                key={`2-${idx}`} 
                name={review.name}
                role={review.role}
                content={review.content}
                avatar={review.avatar}
                rating={review.rating}
              />
            ))}
          </Marquee>

          {/* Column 3 - Hidden on very small screens if needed, but let's keep it responsive via container overflow */}
          <Marquee pauseOnHover vertical className="[--duration:40s] [--gap:1.5rem] hidden sm:flex">
            {thirdRow.map((review, idx) => (
              <ReviewCard 
                key={`3-${idx}`} 
                name={review.name}
                role={review.role}
                content={review.content}
                avatar={review.avatar}
                rating={review.rating}
              />
            ))}
          </Marquee>

          {/* Column 4 - Reverse, Desktop only */}
          <Marquee reverse pauseOnHover vertical className="[--duration:45s] [--gap:1.5rem] hidden lg:flex">
            {fourthRow.map((review, idx) => (
              <ReviewCard 
                key={`4-${idx}`} 
                name={review.name}
                role={review.role}
                content={review.content}
                avatar={review.avatar}
                rating={review.rating}
              />
            ))}
          </Marquee>
        </div>

        {/* Gradients for blending */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#FDFBF7] dark:from-black to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#FDFBF7] dark:from-black to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#FDFBF7] dark:from-black to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#FDFBF7] dark:from-black to-transparent z-10"></div>
      </div>
    </section>
  );
};

export default Testimonials;
