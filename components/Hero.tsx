
import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { Language, translations } from '../utils/translations';
import Button from './ui/Button';

interface HeroProps {
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = translations[language].hero;
  const { scrollY } = useScroll();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Parallax effects
  // Background moves slower than scroll (creates depth)
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  // Content fades out as user scrolls down
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const contentY = useTransform(scrollY, [0, 500], [0, 100]);

  // Snowfall Animation Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: { x: number; y: number; r: number; d: number; opacity: number }[] = [];
    const maxParticles = 100; // Limit for "subtle" luxury feel

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 0.5, // Small radius (0.5 - 2.5px)
        d: Math.random() * maxParticles, // Density factor for speed variation
        opacity: Math.random() * 0.5 + 0.1 // Low opacity (0.1 - 0.6)
      });
    }

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
      ctx.beginPath();

      for (let i = 0; i < maxParticles; i++) {
        const p = particles[i];
        ctx.moveTo(p.x, p.y);
        ctx.globalAlpha = p.opacity;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
      }
      
      ctx.fill();
      update();
      animationFrameId = requestAnimationFrame(draw);
    };

    let angle = 0;
    const update = () => {
      angle += 0.01;
      for (let i = 0; i < maxParticles; i++) {
        const p = particles[i];
        // Updating X and Y coordinates
        // Y: Fall down (speed varies by radius + density)
        // X: Gentle sway (Sine wave)
        p.y += Math.cos(angle + p.d) + 1 + p.r / 2;
        p.x += Math.sin(angle) * 0.5;

        // Reset if off screen
        if (p.x > width + 5 || p.x < -5 || p.y > height) {
          if (i % 3 > 0) { // 66% of the flakes
            particles[i] = { ...p, x: Math.random() * width, y: -10 };
          } else {
            // If the flake is exitting from the right
            if (Math.sin(angle) > 0) {
              // Enter from the left
              particles[i] = { ...p, x: -5, y: Math.random() * height };
            } else {
              // Enter from the right
              particles[i] = { ...p, x: width + 5, y: Math.random() * height };
            }
          }
        }
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <motion.img 
          style={{ y, scale: 1.15 }} // Scale up to prevent gaps when moving down
          src="https://images.unsplash.com/photo-1546833999-b9f58161460e?q=80&w=2500&auto=format&fit=crop" 
          className="w-full h-full object-cover object-center origin-center"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Snowfall Canvas - Positioned above image/overlay but below text */}
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-60 mix-blend-screen" />
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-luxury-cream dark:to-dark-950" />
      </div>

      <motion.div 
        style={{ opacity, y: contentY }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto"
      >
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6">
          <span className="inline-flex items-center gap-2 py-1.5 px-5 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-300 text-[10px] tracking-[0.3em] uppercase backdrop-blur-md">
            <Sparkles size={12} /> {t.badge}
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-serif text-4xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-6">
          {t.title1} <br/>
          <span className="text-gradient-gold italic">{t.title2}</span> {t.title3}
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-stone-200 text-base md:text-xl max-w-2xl font-light leading-relaxed mb-10" dangerouslySetInnerHTML={{ __html: t.desc }} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="flex flex-col md:flex-row gap-4">
          <Button className="!px-10 !py-4 text-base min-w-[200px]" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
            {t.ctaPrimary}
          </Button>
          <Button variant="outline" className="!px-10 !py-4 text-base min-w-[200px] border-white/40 text-white hover:bg-white/10" onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}>
            {t.ctaSecondary}
          </Button>
        </motion.div>
      </motion.div>

      <motion.div 
        style={{ opacity }}
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 1.2, duration: 1 }} 
        className="absolute bottom-10 left-0 right-0 z-20 flex flex-col items-center gap-3 text-white/50 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">{t.scroll}</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
