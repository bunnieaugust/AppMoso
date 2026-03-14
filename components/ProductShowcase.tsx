
import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Eye, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { Language, translations } from '../utils/translations';
import FadeIn from './ui/FadeIn';
import LazyImage from './ui/LazyImage';
import Button from './ui/Button'; // Import Button component

// Define products data directly here
export const products: Product[] = [
  {
     id: '1',
     name: 'Thanh Diệp Chi',
     element: 'Mộc',
     description: 'Thanh lọc gan, giải độc cơ thể.',
     price: '295.000đ',
     image: 'https://images.unsplash.com/photo-1597484662880-481977e2030f?q=80&w=800&auto=format&fit=crop',
     category: 'tea',
     ingredients: ['Nhựa đào cổ thụ', 'Mơ xanh sấy thăng hoa'],
     benefits: ['Thanh lọc gan', 'Giải độc']
  },
  {
     id: '2',
     name: 'Hồng Nhan Lộ',
     element: 'Hỏa',
     description: 'Bổ huyết, giúp sắc diện hồng hào.',
     price: '345.000đ',
     image: 'https://images.unsplash.com/photo-1582793988951-9aed55cbc6eb?q=80&w=800&auto=format&fit=crop',
     category: 'tea',
     ingredients: ['Nhụy hoa nghệ tây (Saffron)', 'Đông trùng hạ thảo', 'Táo đỏ'],
     benefits: ['Bổ huyết', 'Sắc diện hồng hào']
  },
  {
     id: '3',
     name: 'Hoàng Thổ An',
     element: 'Thổ',
     description: 'Kiện tỳ vị, cân bằng nội tại.',
     price: '295.000đ',
     image: 'https://images.unsplash.com/photo-1590073241078-d2053b079836?q=80&w=800&auto=format&fit=crop',
     category: 'tea',
     ingredients: ['Long nhãn lồng', 'Bồ mễ (Tuyết liên tử)'],
     benefits: ['Kiện tỳ vị', 'Cân bằng nội tại']
  },
  {
     id: '4',
     name: 'Tuyết Khiết Sương',
     element: 'Kim',
     description: 'Dưỡng sáng da, nhuận phế.',
     price: '365.000đ',
     image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=800&auto=format&fit=crop',
     category: 'tea',
     ingredients: ['Yến sào sợi dài', 'Nấm tuyết', 'Hạt sen'],
     benefits: ['Dưỡng sáng da', 'Nhuận phế']
  },
  {
     id: '5',
     name: 'Hắc Huyền Linh',
     element: 'Thủy',
     description: 'Chống lão hóa, nuôi dưỡng tóc & da.',
     price: '325.000đ',
     image: 'https://images.unsplash.com/photo-1515552726023-7125c8d07813?q=80&w=800&auto=format&fit=crop',
     category: 'tea',
     ingredients: ['Hắc kỷ tử Tây Tạng', 'Mè đen', 'Rong sụn'],
     benefits: ['Chống lão hóa', 'Nuôi dưỡng tóc & da']
  }
];

interface ProductShowcaseProps {
  onProductSelect: (product: Product) => void;
  language?: Language;
  onViewAll?: () => void;
  onAddToCart?: (product: Product) => void; // Added Prop
}

const ProductShowcase: React.FC<ProductShowcaseProps> = ({ onProductSelect, language = 'vi', onViewAll, onAddToCart }) => {
  const t = translations[language].products;

  const displayProducts = products.map(p => {
    const translatedItem = (t.items as any)[p.id];
    return {
      ...p,
      name: translatedItem?.name || p.name,
      description: translatedItem?.desc || p.description
    };
  });

  return (
    <section id="products" className="py-24 bg-white dark:bg-dark-900 transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-20 lg:px-40">
        
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto mb-16">
           <span className="text-gold-600 dark:text-gold-400 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
             {t.titleSuffix}
           </span>
           <h2 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-stone-100 mb-6">
             {t.titlePrefix}
           </h2>
           <p className="text-stone-500 dark:text-stone-400 font-light">
             {t.subtitle}
           </p>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
           {displayProducts.map((product, idx) => (
             <FadeIn 
               key={product.id}
               delay={idx * 0.1}
               className="group relative"
             >
                <div 
                  className="relative aspect-[3/4] overflow-hidden rounded-xl mb-4 bg-stone-100 dark:bg-white/5 cursor-pointer border border-luxury-sand dark:border-white/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold-500/20"
                  onClick={() => onProductSelect(product)}
                >
                   <LazyImage 
                     src={product.image} 
                     alt={product.name} 
                     className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110 group-hover:brightness-110"
                     containerClassName="w-full h-full"
                   />
                   
                   {/* Shine Effect - Enhanced Visibility */}
                   <div className="absolute inset-0 -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-[1.2s] ease-in-out z-10 pointer-events-none bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg]" />
                   
                   {/* Overlay */}
                   <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4 z-20">
                      <button 
                        className="p-3 bg-white text-stone-900 rounded-full hover:bg-gold-500 hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 hover:scale-110"
                        title={t.viewDetail}
                        onClick={(e) => {
                           e.stopPropagation();
                           onProductSelect(product);
                        }}
                      >
                         <Eye size={20} />
                      </button>
                      <button 
                         className="p-3 bg-white text-stone-900 rounded-full hover:bg-gold-500 hover:text-white transition-all duration-300 delay-75 transform translate-y-4 group-hover:translate-y-0 hover:scale-110"
                         title={t.addToCart}
                         onClick={(e) => {
                           e.stopPropagation();
                           if (onAddToCart) onAddToCart(product);
                         }}
                      >
                         <ShoppingBag size={20} />
                      </button>
                   </div>

                   {idx === 0 && (
                     <div className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded z-20 shadow-lg">
                       {t.bestSeller || 'BEST SELLER'}
                     </div>
                   )}
                </div>

                <div className="text-center">
                   <h3 
                     className="font-serif text-base md:text-xl text-stone-900 dark:text-stone-100 mb-1 cursor-pointer hover:text-gold-500 transition-colors"
                     onClick={() => onProductSelect(product)}
                   >
                     {product.name}
                   </h3>
                   {product.element && (
                     <div className="text-[10px] md:text-xs font-bold tracking-widest text-gold-600 dark:text-gold-400 mb-2 uppercase">
                       Hệ {product.element}
                     </div>
                   )}
                   <div className="flex justify-center items-center gap-1 text-gold-500 text-[10px] md:text-xs mb-2">
                      <Star size={10} className="md:w-3 md:h-3" fill="currentColor" />
                      <Star size={10} className="md:w-3 md:h-3" fill="currentColor" />
                      <Star size={10} className="md:w-3 md:h-3" fill="currentColor" />
                      <Star size={10} className="md:w-3 md:h-3" fill="currentColor" />
                      <Star size={10} className="md:w-3 md:h-3" fill="currentColor" />
                   </div>
                   <p className="text-stone-500 dark:text-stone-400 text-xs md:text-sm line-clamp-2 mb-3 px-2 md:px-4 h-8 md:h-10 font-light">
                     {product.description}
                   </p>
                   <p className="text-gold-600 dark:text-gold-400 font-bold text-base md:text-lg">
                     {product.price}
                   </p>
                </div>
             </FadeIn>
           ))}
        </div>

        <FadeIn delay={0.4} className="mt-16 text-center">
           <Button 
             onClick={onViewAll} 
             variant="outline"
             className="px-10 py-4 !rounded-full border-stone-300 dark:border-white/20 text-stone-600 dark:text-stone-300 hover:border-gold-500 hover:text-gold-600 dark:hover:border-gold-400 dark:hover:text-gold-400 uppercase tracking-widest text-xs font-bold"
             icon={<ArrowRight size={16} />}
           >
             {t.viewAll || 'Xem Tất Cả Sản Phẩm'}
           </Button>
        </FadeIn>

      </div>
    </section>
  );
};

export default ProductShowcase;
