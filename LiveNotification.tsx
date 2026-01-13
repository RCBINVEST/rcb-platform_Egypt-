
import React, { useState, useEffect } from 'react';
import { Wallet, ArrowUpCircle, Trophy, Zap, Sparkles } from 'lucide-react';

interface NotificationEvent {
  id: number;
  message: string;
  type: 'deposit' | 'withdraw' | 'wheel' | 'product';
  icon: React.ElementType;
  color: string;
}

const LiveNotification: React.FC = () => {
  const [notification, setNotification] = useState<NotificationEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const generateRandomEvent = () => {
    const prefixes = ['010', '011', '012', '015'];
    const randomPhone = `+20${prefixes[Math.floor(Math.random() * prefixes.length)]}****${Math.floor(100 + Math.random() * 900)}`;
    
    const events: Omit<NotificationEvent, 'id'>[] = [
      {
        message: `قام ${randomPhone} بإيداع ${[450, 1000, 2500, 5000][Math.floor(Math.random() * 4)]} ج.م بنجاح`,
        type: 'deposit',
        icon: ArrowUpCircle,
        color: 'text-emerald-500 bg-emerald-50'
      },
      {
        message: `تم تحويل مبلغ ${[500, 1200, 3000][Math.floor(Math.random() * 3)]} ج.م للمستخدم ${randomPhone}`,
        type: 'withdraw',
        icon: Wallet,
        color: 'text-blue-500 bg-blue-50'
      },
      {
        message: `فاز ${randomPhone} بمبلغ ${[30, 70, 100, 300][Math.floor(Math.random() * 4)]} ج.م من عجلة الحظ!`,
        type: 'wheel',
        icon: Trophy,
        color: 'text-orange-500 bg-orange-50'
      },
      {
        message: `المستثمر ${randomPhone} قام بتفعيل باقة RCB_A4 الآن ⚡`,
        type: 'product',
        icon: Zap,
        color: 'text-indigo-500 bg-indigo-50'
      }
    ];

    const selected = events[Math.floor(Math.random() * events.length)];
    return { ...selected, id: Date.now() };
  };

  useEffect(() => {
    const triggerNotification = () => {
      const delay = 15000 + Math.random() * 20000; // ظهور إشعار كل 15-35 ثانية
      
      setTimeout(() => {
        const newEvent = generateRandomEvent();
        setNotification(newEvent as NotificationEvent);
        setIsVisible(true);

        // إخفاء الإشعار بعد 5 ثوانٍ
        setTimeout(() => {
          setIsVisible(false);
          triggerNotification();
        }, 5000);
      }, delay);
    };

    triggerNotification();
  }, []);

  if (!notification) return null;

  return (
    <div className={`fixed bottom-28 left-6 right-6 z-[70] transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95 pointer-events-none'}`}>
      <div className="bg-white/90 backdrop-blur-2xl border border-white p-4 rounded-[30px] shadow-[0_15px_40px_rgba(0,0,0,0.1)] flex items-center gap-4 max-w-[400px] mx-auto">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${notification.color}`}>
          <notification.icon size={22} className="animate-pulse" />
        </div>
        <div className="flex-1 text-right">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">نشاط حي</span>
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></div>
          </div>
          <p className="text-[11px] font-black text-gray-800 leading-snug">{notification.message}</p>
        </div>
        <Sparkles size={16} className="text-amber-400 opacity-40" />
      </div>
    </div>
  );
};

export default LiveNotification;
