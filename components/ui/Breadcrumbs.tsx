
import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  isActive?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  onHomeClick?: () => void;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '', onHomeClick }) => {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center space-x-2 text-xs md:text-sm ${className}`}>
      <button 
        onClick={onHomeClick}
        className="text-stone-400 hover:text-gold-600 transition-colors flex items-center gap-1"
      >
        <Home size={14} />
      </button>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={12} className="text-stone-300 dark:text-stone-600" />
          <button
            onClick={item.onClick}
            disabled={item.isActive || !item.onClick}
            className={`
              uppercase tracking-wider font-medium transition-colors
              ${item.isActive 
                ? 'text-gold-600 dark:text-gold-400 cursor-default pointer-events-none' 
                : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }
            `}
          >
            {item.label}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
