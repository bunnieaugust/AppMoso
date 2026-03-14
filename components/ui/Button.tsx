
import React, { useState, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface Ripple {
  x: number;
  y: number;
  size: number;
  id: number;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'glass';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  isLoading = false,
  icon,
  onClick,
  ...props 
}) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const baseStyles = "relative overflow-hidden inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-500 transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed text-xs tracking-[0.15em] uppercase";
  
  const variants = {
    primary: "bg-gradient-to-r from-gold-600 to-gold-400 text-white hover:shadow-[0_10px_30px_rgba(212,138,39,0.3)] hover:-translate-y-0.5 border border-gold-400/20",
    outline: "border border-gold-500/50 text-gold-600 dark:text-gold-400 hover:bg-gold-500/5 hover:border-gold-400",
    ghost: "text-luxury-charcoal dark:text-stone-300 hover:text-gold-600 hover:bg-gold-500/5",
    glass: "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/25",
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = { x, y, size, id: Date.now() };
    setRipples((prev) => [...prev, newRipple]);

    if (onClick) onClick(e);
  };

  useLayoutEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.slice(1));
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      onClick={handleClick}
      {...props}
    >
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              position: 'absolute',
              top: ripple.y,
              left: ripple.x,
              width: ripple.size,
              height: ripple.size,
              borderRadius: '50%',
              backgroundColor: variant === 'primary' ? 'rgba(255,255,255,0.5)' : 'rgba(212,138,39,0.2)',
              pointerEvents: 'none',
              zIndex: 0
            }}
          />
        ))}
      </AnimatePresence>

      <span className="relative z-10 flex items-center justify-center">
        {isLoading ? (
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        ) : icon ? (
          <span className="mr-2">{icon}</span>
        ) : null}
        {children}
      </span>
    </button>
  );
};

export default Button;
