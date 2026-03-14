
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ShoppingBag, User as UserIcon, Sun, Moon, PackageSearch, Heart, Globe, ChevronDown, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavItem, User } from '../types';
import Button from './ui/Button';
import AuthPopover from './AuthPopover';
import { Language, translations } from '../utils/translations';

interface HeaderProps {
  currentView?: string;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAuth: (view?: 'login' | 'register') => void;
  onOpenLookup: () => void;
  onOpenProfile: () => void;
  user: User | null;
  onLogout: () => void;
  isDark: boolean;
  toggleTheme: () => void;
  onNavClick?: (sectionId: string, type?: 'scroll' | 'view') => void;
  onViewOrderHistory: () => void;
  language: Language;
  toggleLanguage: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentView,
  cartCount, 
  wishlistCount,
  onOpenCart, 
  onOpenWishlist,
  onOpenAuth, 
  onOpenLookup, 
  onOpenProfile,
  user, 
  onLogout, 
  isDark, 
  toggleTheme,
  onNavClick,
  onViewOrderHistory,
  language,
  toggleLanguage
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthHovered, setIsAuthHovered] = useState(false);
  const [isResourcesHovered, setIsResourcesHovered] = useState(false);
  
  const [authHoverTimeout, setAuthHoverTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [resourcesHoverTimeout, setResourcesHoverTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollY = useRef(0);

  const t = translations[language].nav;

  // Modified NavItems: Blog and FAQ removed from top level
  const navItems: NavItem[] = [
    { label: t.shop, href: 'shop', type: 'view' },
    { label: t.about, href: 'about', type: 'view' },
    { label: t.resources, href: '#', type: 'dropdown', id: 'resources' },
    { label: t.contact, href: 'contact-page', type: 'view' },
  ];

  // Resource Dropdown Items
  const resourceItems = [
    { label: t.resourceMenu.waitlist, action: 'waitlist' },
    { label: t.resourceMenu.rewards, action: 'rewards' },
    { label: t.resourceMenu.blogs, action: 'blog' },
    { label: t.resourceMenu.faqs, action: 'faq' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Logic: Hide header when scrolling down (>100px), show when scrolling up
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setIsScrolled(currentScrollY > 20);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAuthMouseEnter = () => {
    if (authHoverTimeout) clearTimeout(authHoverTimeout);
    setIsAuthHovered(true);
  };
  const handleAuthMouseLeave = () => {
    const timeout = setTimeout(() => setIsAuthHovered(false), 200); 
    setAuthHoverTimeout(timeout);
  };

  const handleResourcesMouseEnter = () => {
    if (resourcesHoverTimeout) clearTimeout(resourcesHoverTimeout);
    setIsResourcesHovered(true);
  };
  const handleResourcesMouseLeave = () => {
    const timeout = setTimeout(() => setIsResourcesHovered(false), 300);
    setResourcesHoverTimeout(timeout);
  };

  const handleNavigation = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault();
    if (item.type === 'dropdown') return;
    setIsMobileMenuOpen(false);
    if (onNavClick) onNavClick(item.href, item.type);
  };

  const handleResourceClick = (action: string) => {
    setIsResourcesHovered(false);
    setIsMobileMenuOpen(false); // Close mobile menu if open
    const viewMap: Record<string, string> = {
      'waitlist': 'waitlist',
      'rewards': 'rewards',
      'blog': 'blog',
      'faq': 'faq',
      'faqs': 'faq'
    };
    if (viewMap[action] && onNavClick) onNavClick(viewMap[action], 'view');
  };

  return (
    <header 
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500 transform
        ${isVisible ? 'translate-y-0' : '-translate-y-full'}
        ${isScrolled ? 'py-4' : 'py-6'}
      `}
    >
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-40 z-50">
        <div className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-300 ${isScrolled ? 'glass-panel shadow-xl bg-white/80 dark:bg-black/40 shadow-black/5' : 'bg-transparent'}`}>
          
          <a href="#" onClick={(e) => { e.preventDefault(); if (onNavClick) onNavClick('home', 'view'); }} className="flex items-center gap-2 group">
            <img src="https://i.imgur.com/xvKRUZX.jpeg" alt="Moso Logo" className="w-8 h-8 rounded-full object-cover shadow-lg group-hover:shadow-gold-500/30 transition-all" referrerPolicy="no-referrer" />
            <span className="font-serif text-2xl font-bold text-luxury-charcoal dark:text-stone-100 tracking-wider group-hover:text-gold-600 transition-colors">Moso</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isResourcesActive = item.type === 'dropdown' && ['waitlist', 'rewards', 'blog', 'faq'].includes(currentView || '');
              const isActive = currentView === item.href || isResourcesActive;
              const isDropdown = item.type === 'dropdown';

              return (
                <div key={item.label} className="relative" onMouseEnter={isDropdown ? handleResourcesMouseEnter : undefined} onMouseLeave={isDropdown ? handleResourcesMouseLeave : undefined}>
                  <a 
                    href={`#${item.href}`} 
                    onClick={(e) => handleNavigation(e, item)} 
                    className={`
                      text-sm font-medium transition-all duration-300 tracking-wide relative py-2 px-2 flex items-center gap-1 group
                      ${isActive || (isDropdown && isResourcesHovered) 
                        ? 'text-gold-600 dark:text-gold-400 drop-shadow-[0_0_12px_rgba(212,138,39,0.8)] scale-105' 
                        : 'text-stone-600 dark:text-stone-300 hover:text-gold-500 dark:hover:text-gold-400 hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(212,138,39,0.6)]'
                      }
                    `}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {isDropdown && <ChevronDown size={14} className={`transition-transform duration-300 ${isResourcesHovered ? 'rotate-180' : 'group-hover:rotate-180'}`} />}
                    
                    {/* Animated Underline Effect */}
                    <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent transform origin-center transition-transform duration-300 ease-out ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  </a>
                </div>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
             <button onClick={toggleLanguage} className="flex items-center gap-1 text-stone-600 dark:text-stone-300 hover:text-gold-600 p-2 rounded-full text-xs font-bold transition-all hover:scale-110 active:scale-95">
               <Globe size={18} /> {language === 'vi' ? 'VN' : 'EN'}
             </button>
             <button onClick={toggleTheme} className="text-stone-600 dark:text-stone-300 hover:text-gold-600 p-2 rounded-full transition-all hover:scale-110 active:scale-95">
               {isDark ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             <button onClick={onOpenLookup} className="text-stone-600 dark:text-stone-300 hover:text-gold-600 p-2 rounded-full transition-all hover:scale-110 active:scale-95"><PackageSearch size={20} /></button>
             <button onClick={onOpenWishlist} className="text-stone-600 dark:text-stone-300 hover:text-rose-500 p-2 rounded-full relative transition-all hover:scale-110 active:scale-95">
               <Heart size={20} className={wishlistCount > 0 ? 'fill-rose-500 text-rose-500' : ''} />
               {wishlistCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />}
             </button>
             <button onClick={onOpenCart} className="text-stone-600 dark:text-stone-300 hover:text-gold-600 p-2 rounded-full relative transition-all hover:scale-110 active:scale-95 mr-2">
               <ShoppingBag size={20} />
               {cartCount > 0 && <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">{cartCount}</span>}
             </button>

             <div className="relative" onMouseEnter={handleAuthMouseEnter} onMouseLeave={handleAuthMouseLeave}>
               {user ? (
                  <div className="flex items-center gap-2 cursor-pointer hover:text-gold-600 transition-colors pl-2 border-l border-luxury-sand dark:border-white/10" onClick={onOpenProfile}>
                     <div className="flex items-center gap-1.5 bg-gold-50 dark:bg-gold-900/20 px-2 py-1 rounded-full border border-gold-200 dark:border-gold-800/50 mr-1">
                        <Star size={12} className="text-gold-600 dark:text-gold-400 fill-gold-600 dark:fill-gold-400" />
                        <span className="text-[10px] font-bold text-gold-800 dark:text-gold-300">{user.points || 0}</span>
                     </div>
                     <div className="w-10 h-10 rounded-full bg-white dark:bg-stone-800 border border-luxury-sand dark:border-white/10 flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                        <span className="font-serif font-bold text-gold-500">{user.name.charAt(0)}</span>
                     </div>
                  </div>
               ) : (
                  <Button variant="primary" className="!py-2.5 !px-6 text-xs ml-2 shadow-lg hover:scale-110 active:scale-95 transition-all duration-300" onClick={() => onOpenAuth('login')} icon={<UserIcon size={16} />}>
                     {t.login}
                  </Button>
               )}
               <AuthPopover 
                  isVisible={isAuthHovered} 
                  user={user} 
                  onLogin={() => { setIsAuthHovered(false); onOpenAuth('login'); }} 
                  onRegister={() => { setIsAuthHovered(false); onOpenAuth('register'); }} 
                  onLogout={() => { setIsAuthHovered(false); onLogout(); }} 
                  onViewHistory={() => { setIsAuthHovered(false); onViewOrderHistory(); }} 
                  onLearnMore={() => { setIsAuthHovered(false); if(onNavClick) onNavClick('rewards', 'view'); }}
                  onViewProfile={() => { setIsAuthHovered(false); onOpenProfile(); }}
                  language={language} 
               />
             </div>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button onClick={onOpenCart} className="text-luxury-charcoal dark:text-stone-300 relative">
              <ShoppingBag size={22} />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">{cartCount}</span>}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-luxury-charcoal dark:text-stone-100"><Menu size={24} /></button>
          </div>
        </div>

        <AnimatePresence>
          {isResourcesHovered && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: 10 }} 
              onMouseEnter={handleResourcesMouseEnter} 
              onMouseLeave={handleResourcesMouseLeave} 
              className="absolute top-full left-0 right-0 pt-4 hidden md:block"
            >
              {/* Reduced width container for nicer layout */}
              <div className="bg-white/95 dark:bg-dark-900/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-luxury-sand dark:border-white/10 mx-auto max-w-[800px] flex justify-between gap-8">
                
                {/* Links */}
                <div className="flex flex-col gap-4 min-w-[250px] justify-center">
                  {resourceItems.map((link, idx) => (
                    <button key={idx} onClick={() => handleResourceClick(link.action)} className={`text-left font-serif text-3xl transition-all duration-300 hover:translate-x-2 ${currentView === link.action ? 'text-gold-600' : 'text-stone-400 hover:text-luxury-charcoal dark:hover:text-stone-100'}`}>
                      {link.label}
                    </button>
                  ))}
                </div>

                {/* Featured Image - FIXED WIDTH & ASPECT RATIO */}
                <div 
                  className="w-80 rounded-2xl overflow-hidden relative group cursor-pointer aspect-video border border-stone-100 dark:border-white/5 shadow-lg" 
                  onClick={() => handleResourceClick('blog')}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?q=80&w=800" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    alt="Featured"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-0 left-0 p-6 text-white w-full bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-[10px] uppercase tracking-widest mb-1 opacity-80 font-bold text-gold-300">Featured Story</p>
                    <h3 className="font-serif text-xl leading-tight">Bí Quyết Dưỡng Nhan</h3>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-luxury-cream dark:bg-dark-950 z-[100] flex flex-col items-center justify-center p-8 overflow-y-auto">
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-8 right-8 text-luxury-charcoal dark:text-stone-100"><X size={32}/></button>
            <div className="flex flex-col items-center gap-8 w-full max-w-md text-center">
              {navItems.map((item) => {
                if (item.id === 'resources') {
                  // Render Expanded Submenu for Resources on Mobile
                  return (
                    <div key={item.label} className="flex flex-col items-center gap-4 w-full">
                      <div className="text-stone-400 text-sm uppercase tracking-widest font-bold mt-4 border-b border-stone-200 dark:border-white/10 pb-2 mb-2 w-20 text-center">{item.label}</div>
                      {resourceItems.map((sub, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleResourceClick(sub.action)}
                          className={`text-2xl font-serif ${currentView === sub.action ? 'text-gold-600' : 'text-luxury-charcoal dark:text-stone-100'}`}
                        >
                          {sub.label}
                        </button>
                      ))}
                      <div className="w-12 h-px bg-stone-200 dark:bg-white/10 my-2"></div>
                    </div>
                  );
                }
                return (
                  <a 
                    key={item.label} 
                    href={`#${item.href}`} 
                    onClick={(e) => handleNavigation(e, item)} 
                    className={`text-3xl font-serif ${currentView === item.href ? 'text-gold-600 underline underline-offset-8' : 'text-luxury-charcoal dark:text-stone-100'}`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <Button variant="primary" className="mt-8 px-12 py-4" onClick={() => { setIsMobileMenuOpen(false); onOpenAuth('login'); }}>{user ? `Chào, ${user.name}` : t.login}</Button>
              <div className="flex items-center gap-8 mt-6">
                <button onClick={toggleLanguage} className="flex items-center gap-2 text-luxury-charcoal dark:text-stone-300 font-bold text-lg">
                  <Globe size={24} /> {language === 'vi' ? 'VN' : 'EN'}
                </button>
                <button onClick={toggleTheme} className="text-luxury-charcoal dark:text-stone-300">
                  {isDark ? <Sun size={24} /> : <Moon size={24} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
