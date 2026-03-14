
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface TextRevealProps {
  text?: string;
  children?: string;
  className?: string;
}

const TextReveal: React.FC<TextRevealProps> = ({ text, children, className = "" }) => {
  const content = text || children || "";
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 0.8", "start 0.25"], // Trigger when top of element enters 80% of viewport, ends at 25%
  });

  const words = content.split(" ");

  // Default classes for centering and size, but allow overrides via className
  // If className contains 'justify-', we assume user wants to control alignment
  const alignmentClass = className.includes('justify-') ? '' : 'justify-center';
  const sizeClass = className.includes('text-') ? '' : 'text-2xl md:text-4xl';

  return (
    <div ref={targetRef} className="relative z-0">
      <div className="mx-auto max-w-5xl">
        <p className={`flex flex-wrap ${alignmentClass} ${sizeClass} font-serif font-medium leading-relaxed text-stone-900/10 dark:text-white/10 ${className}`}>
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </div>
  );
};

interface WordProps {
  children: string;
  progress: any;
  range: [number, number];
}

const Word: React.FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative mx-1 lg:mx-2 my-1">
      {/* Ghost text (background) */}
      <span className="opacity-20">{children}</span>
      
      {/* Reveal text (foreground) */}
      <motion.span 
        style={{ opacity }} 
        className="absolute left-0 top-0 text-stone-800 dark:text-stone-100"
      >
        {children}
      </motion.span>
    </span>
  );
};

export default TextReveal;
