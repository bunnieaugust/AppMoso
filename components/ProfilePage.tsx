import React from 'react';
import { motion } from 'framer-motion';
import { User as UserIcon, Mail, Star, Award, Gift, Clock, Package, ChevronRight, LogOut } from 'lucide-react';
import { User, Order } from '../types';
import { Language, translations } from '../utils/translations';
import Button from './ui/Button';
import BorderBeam from './ui/BorderBeam';

interface ProfilePageProps {
  user: User | null;
  orders: Order[];
  language: Language;
  onLogout: () => void;
  onViewOrderHistory: () => void;
  onNavigateToRewards: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, orders, language, onLogout, onViewOrderHistory, onNavigateToRewards }) => {
  const t = translations[language];

  if (!user) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif mb-4">Vui lòng đăng nhập</h2>
          <p className="text-stone-500 mb-8">Bạn cần đăng nhập để xem thông tin cá nhân.</p>
        </div>
      </div>
    );
  }

  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
  
  // Calculate tier based on points
  const points = user.points || 0;
  let tier = 'Thành viên mới';
  let nextTier = 'Bạc';
  let pointsToNext = 500 - points;
  let progress = (points / 500) * 100;

  if (points >= 2000) {
    tier = 'Kim Cương';
    nextTier = 'Tối đa';
    pointsToNext = 0;
    progress = 100;
  } else if (points >= 1000) {
    tier = 'Vàng';
    nextTier = 'Kim Cương';
    pointsToNext = 2000 - points;
    progress = ((points - 1000) / 1000) * 100;
  } else if (points >= 500) {
    tier = 'Bạc';
    nextTier = 'Vàng';
    pointsToNext = 1000 - points;
    progress = ((points - 500) / 500) * 100;
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-cream dark:bg-dark-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif text-luxury-charcoal dark:text-stone-100 mb-12 text-center">
            Hồ Sơ Của Bạn
          </h1>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Left Column - User Info */}
            <div className="md:col-span-1 space-y-6">
              <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 shadow-sm border border-stone-200 dark:border-white/10 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-gold-400/20 to-rose-400/20" />
                
                <div className="relative w-32 h-32 mx-auto rounded-full border-4 border-white dark:border-dark-900 bg-stone-100 dark:bg-stone-800 flex items-center justify-center shadow-md overflow-hidden mb-6 mt-4 group">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-serif text-5xl text-gold-500 font-bold">{user.name.charAt(0)}</span>
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="text-white text-xs font-medium">Thay đổi</span>
                  </div>
                </div>

                <h2 className="font-serif text-2xl text-stone-900 dark:text-stone-100 font-bold mb-2">{user.name}</h2>
                <div className="flex items-center justify-center gap-2 text-stone-500 dark:text-stone-400 mb-6">
                  <Mail size={16} />
                  <span className="text-sm">{user.email}</span>
                </div>

                <button 
                  onClick={onNavigateToRewards}
                  className="inline-flex items-center gap-2 bg-gold-50 dark:bg-gold-900/20 px-4 py-2 rounded-full border border-gold-200 dark:border-gold-800/50 mb-8 hover:bg-gold-100 transition-colors"
                >
                  <Award size={18} className="text-gold-600 dark:text-gold-400" />
                  <span className="font-bold text-gold-800 dark:text-gold-300">{tier}</span>
                  <ChevronRight size={16} className="text-gold-600" />
                </button>

                <div className="space-y-3">
                  <button 
                    onClick={onViewOrderHistory}
                    className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-stone-50 dark:hover:bg-white/5 transition-colors border border-transparent hover:border-stone-200 dark:hover:border-white/10"
                  >
                    <div className="flex items-center gap-3 text-stone-700 dark:text-stone-300">
                      <Package size={20} className="text-gold-500" />
                      <span className="font-medium">Lịch sử đơn hàng</span>
                    </div>
                    <ChevronRight size={18} className="text-stone-400" />
                  </button>
                  
                  <button 
                    onClick={onLogout}
                    className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-900/10 transition-colors border border-transparent hover:border-rose-100 dark:hover:border-rose-900/20 group"
                  >
                    <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
                      <LogOut size={20} />
                      <span className="font-medium">Đăng xuất</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Rewards */}
            <div className="md:col-span-2 space-y-8">
              {/* Points & Tier Progress */}
              <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 shadow-xl border border-stone-200 dark:border-white/10 relative overflow-hidden">
                <BorderBeam size={150} duration={10} delay={0} />
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div>
                    <p className="text-stone-500 dark:text-stone-400 text-xs uppercase tracking-widest mb-1">Hạng thành viên</p>
                    <h3 className="font-serif text-3xl text-stone-900 dark:text-stone-100 font-bold">{tier}</h3>
                  </div>
                  <div className="flex items-center gap-2 bg-gold-50 dark:bg-gold-900/20 px-4 py-2 rounded-full border border-gold-200 dark:border-gold-800/50">
                    <Star size={20} className="text-gold-600 dark:text-gold-400 fill-gold-600 dark:fill-gold-400" />
                    <span className="font-serif text-2xl font-bold text-gold-700 dark:text-gold-300">{points}</span>
                  </div>
                </div>
                
                <div className="w-full bg-stone-100 dark:bg-stone-800 rounded-full h-3 mb-3 relative z-10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="bg-gradient-to-r from-gold-400 to-gold-600 h-full rounded-full relative" 
                  />
                </div>
                <p className="text-sm text-stone-500 dark:text-stone-400 relative z-10">
                  {pointsToNext > 0 ? (
                    <>Còn <strong className="text-gold-600 dark:text-gold-400">{pointsToNext} điểm</strong> để lên hạng {nextTier}</>
                  ) : (
                    <span className="text-gold-600 dark:text-gold-400 font-medium">Bạn đang ở hạng cao nhất!</span>
                  )}
                </p>
              </div>

              {/* Shopping Stats */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 shadow-sm border border-stone-200 dark:border-white/10 flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-stone-50 dark:bg-stone-800 flex items-center justify-center text-stone-600 dark:text-stone-300">
                    <Gift size={28} />
                  </div>
                  <div>
                    <p className="text-stone-500 dark:text-stone-400 text-sm mb-1">Tổng đơn hàng</p>
                    <p className="font-serif text-3xl text-stone-900 dark:text-stone-100 font-bold">
                      {orders.length} <span className="text-base font-sans font-normal text-stone-500">đơn</span>
                    </p>
                  </div>
                </div>

                <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 shadow-sm border border-stone-200 dark:border-white/10 flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-stone-50 dark:bg-stone-800 flex items-center justify-center text-stone-600 dark:text-stone-300">
                    <Clock size={28} />
                  </div>
                  <div>
                    <p className="text-stone-500 dark:text-stone-400 text-sm mb-1">Tổng chi tiêu</p>
                    <p className="font-serif text-3xl text-stone-900 dark:text-stone-100 font-bold">
                      {(totalSpent / 1000000).toFixed(1)}<span className="text-base font-sans font-normal text-stone-500">M ₫</span>
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Recent Orders Preview */}
              <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 shadow-sm border border-stone-200 dark:border-white/10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif text-2xl text-stone-900 dark:text-stone-100">Đơn hàng gần đây</h3>
                  <button 
                    onClick={onViewOrderHistory}
                    className="text-sm text-gold-600 dark:text-gold-400 font-medium hover:underline"
                  >
                    Xem tất cả
                  </button>
                </div>
                
                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.slice(0, 2).map(order => (
                      <div key={order.id} className="flex items-center justify-between p-4 rounded-xl border border-stone-100 dark:border-white/5 bg-stone-50/50 dark:bg-white/[0.02]">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-stone-200 dark:bg-stone-800 overflow-hidden">
                            {order.items[0] && (
                              <img src={order.items[0].image} alt={order.items[0].name} className="w-full h-full object-cover" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-stone-900 dark:text-stone-100">#{order.id}</p>
                            <p className="text-xs text-stone-500">{order.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-stone-900 dark:text-stone-100">{order.total.toLocaleString('vi-VN')}đ</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                            order.status === 'processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                            'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-400'
                          }`}>
                            {order.status === 'delivered' ? 'Đã giao' : order.status === 'processing' ? 'Đang xử lý' : 'Đã hủy'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-stone-500 dark:text-stone-400">
                    <Package size={48} className="mx-auto mb-4 opacity-20" />
                    <p>Bạn chưa có đơn hàng nào.</p>
                    <button 
                      onClick={() => window.location.hash = '#shop'}
                      className="mt-4 text-gold-600 dark:text-gold-400 font-medium hover:underline"
                    >
                      Khám phá sản phẩm ngay
                    </button>
                  </div>
                )}
              </div>

              {/* Point History */}
              <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 shadow-sm border border-stone-200 dark:border-white/10">
                <h3 className="font-serif text-2xl text-stone-900 dark:text-stone-100 mb-6">Lịch sử điểm thưởng</h3>
                {user.pointHistory && user.pointHistory.length > 0 ? (
                  <div className="space-y-4">
                    {user.pointHistory.slice().reverse().map((history, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-stone-100 dark:border-white/5 bg-stone-50/50 dark:bg-white/[0.02]">
                        <div>
                          <p className="font-medium text-stone-900 dark:text-stone-100">{history.reason}</p>
                          <p className="text-xs text-stone-500">{history.date}</p>
                        </div>
                        <p className="font-bold text-gold-600 dark:text-gold-400">+{history.points}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-stone-500 dark:text-stone-400">Chưa có lịch sử điểm thưởng.</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;
