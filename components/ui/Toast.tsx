import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X } from 'lucide-react';

interface ToastProps {
  message: string;
  points?: number;
  isVisible: boolean;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, points, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const audio = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
      audio.play().catch(e => console.error("Sound play failed", e));
      
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 bg-white dark:bg-dark-900 border border-gold-200 dark:border-gold-800/50 shadow-2xl rounded-2xl p-4 pr-12 overflow-hidden relative"
        >
          {/* Shimmer effect */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/20 to-transparent -skew-x-12"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="w-10 h-10 rounded-full bg-gold-100 dark:bg-gold-900/30 flex items-center justify-center flex-shrink-0 relative z-10">
            <Star size={20} className="text-gold-500 fill-gold-500" />
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-gold-400/30"
            />
          </div>
          
          <div className="relative z-10">
            <p className="text-stone-900 dark:text-stone-100 font-medium text-sm">{message}</p>
            {points && (
              <p className="text-gold-600 dark:text-gold-400 font-bold text-lg">+{points} điểm</p>
            )}
          </div>

          <button 
            onClick={onClose}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 transition-colors z-10"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
