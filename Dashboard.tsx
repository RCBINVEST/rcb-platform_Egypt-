
import React, { useState, useEffect } from 'react';
import { User, View } from '../types';
import { 
  Bell, 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Users, 
  Headset, 
  Star, 
  Gift, 
  LayoutGrid, 
  MessageSquare, 
  Send,
  TrendingUp,
  Sparkles,
  Zap,
  ChevronLeft,
  Crown,
  Gem,
  ShieldCheck,
  Medal
} from 'lucide-react';
import Logo from '../components/Logo';
import { GoogleGenAI } from "@google/genai";
import { MEMBERSHIP_TIERS } from '../constants';

interface DashboardProps {
  user: User;
  setView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setView }) => {
  const [showNotice, setShowNotice] = useState(false);
  const [aiTip, setAiTip] = useState('جاري تحليل السوق...');

  // تحديد مستوى العضوية بناءً على الرصيد
  const userTier = [...MEMBERSHIP_TIERS].reverse().find(t => user.balance >= t.minBalance) || MEMBERSHIP_TIERS[0];

  useEffect(() => {
    const noticeDismissed = sessionStorage.getItem('rcb_notice_dismissed');
    if (!noticeDismissed) {
      setShowNotice(true);
    }
    fetchAITip();
  }, []);

  const fetchAITip = async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `اعطني نصيحة استثمارية قصيرة جداً لمستثمر بمستوى ${userTier.name} في منصة RCB Invest بلهجة مصرية محترفة.`,
      });
      setAiTip(response.text || "استثمر بحكمة وتابع أرباحك يومياً!");
    } catch (e) {
      setAiTip("تذكر: الاستثمار الناجح يبدأ بخطوة مدروسة. أهلاً بك!");
    }
  };

  const handleCloseNotice = () => {
    setShowNotice(false);
    sessionStorage.setItem('rcb_notice_dismissed', 'true');
  };

  const renderTierIcon = () => {
    switch (userTier.icon) {
      case 'Crown': return <Crown size={16} />;
      case 'Gem': return <Gem size={16} />;
      case 'Medal': return <Medal size={16} />;
      case 'Zap': return <Zap size={16} />;
      default: return <Star size={16} />;
    }
  };

  const quickActions = [
    { label: 'إيداع', icon: ArrowUpCircle, view: View.DEPOSIT, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'سحب', icon: ArrowDownCircle, view: View.WITHDRAW, color: 'text-rose-600 bg-rose-50' },
    { label: 'فريقك', icon: Users, view: View.REFERRAL, color: 'text-violet-600 bg-violet-50' },
    { label: 'الدعم', icon: Headset, view: View.CUSTOMER_SERVICE, color: 'text-blue-600 bg-blue-50' },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen pb-20 font-['Cairo']">
      {/* Dynamic Header Based on Tier */}
      <div className={`bg-gradient-to-br ${userTier.color} text-white px-6 pt-10 pb-16 rounded-b-[50px] shadow-2xl relative overflow-hidden transition-all duration-700`}>
        {/* Animated Glitter Effect for High Tiers */}
        {userTier.minBalance >= 5000 && (
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none"></div>
        )}
        
        <div className="absolute right-[-10%] top-[-10%] opacity-10 rotate-12 scale-150">
          <Logo size="large" />
        </div>
        
        <div className="flex justify-between items-center mb-8 relative z-10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-white/20 backdrop-blur-md rounded-xl">
              <Logo size="small" />
            </div>
            <span className="font-black text-xl italic tracking-tighter uppercase">RCB <span className="opacity-60">INVEST</span></span>
          </div>
          <div className="flex gap-2">
            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/10 animate-in fade-in slide-in-from-right-4">
               <span className="text-[10px] font-black uppercase tracking-widest">{userTier.name}</span>
               {renderTierIcon()}
            </div>
          </div>
        </div>

        <button 
          onClick={() => setView(View.WALLET_DETAIL)}
          className="relative z-10 text-right w-full group active:scale-95 transition-transform"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em]">إجمالي الأصول</p>
            <ChevronLeft size={16} className="text-white/40 group-hover:text-white" />
          </div>
          <div className="flex items-baseline gap-3">
            <h2 className="text-5xl font-black italic tracking-tighter drop-shadow-lg">{user.balance.toFixed(2)}</h2>
            <span className="text-white/60 font-bold text-lg">EGP</span>
          </div>
        </button>
      </div>

      {/* Stats Cards with Glass Effect */}
      <div className="px-6 -mt-10 relative z-20">
        <div className="bg-white/80 backdrop-blur-xl rounded-[35px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex justify-between items-center border border-white/50">
          <div className="text-center flex-1">
            <p className="text-gray-400 text-[9px] font-black uppercase mb-1 tracking-widest">أرباح اليوم</p>
            <p className="font-black text-emerald-600 text-xl tracking-tighter">0.00</p>
          </div>
          <div className="w-px h-10 bg-gray-100"></div>
          <div className="text-center flex-1">
            <p className="text-gray-400 text-[9px] font-black uppercase mb-1 tracking-widest">إجمالي الدخل</p>
            <p className="font-black text-indigo-600 text-xl tracking-tighter">{user.totalEarnings.toFixed(2)}</p>
          </div>
          <div className="w-px h-10 bg-gray-100"></div>
          <div className="text-center flex-1">
            <p className="text-gray-400 text-[9px] font-black uppercase mb-1 tracking-widest">متاح للسحب</p>
            <p className="font-black text-rose-600 text-xl tracking-tighter">{user.withdrawableBalance.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* AI Market Insight */}
      <div className="px-6 mt-6">
        <div className="bg-gradient-to-r from-gray-50 to-white border border-gray-100 p-4 rounded-3xl flex items-center gap-4 relative overflow-hidden group shadow-sm">
          <div className={`p-3 rounded-2xl text-white shadow-lg animate-pulse bg-gradient-to-br ${userTier.color}`}>
            <Sparkles size={18} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">تحليل السوق الذكي</span>
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></div>
            </div>
            <p className="text-xs font-bold text-gray-700 leading-relaxed italic">"{aiTip}"</p>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="px-6 mt-6 grid grid-cols-4 gap-4">
        {quickActions.map((action, i) => {
          const Icon = action.icon;
          return (
            <button key={i} onClick={() => setView(action.view)} className="flex flex-col items-center gap-2 group">
              <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center shadow-sm transition-all group-active:scale-90 group-hover:shadow-md border border-white ${action.color}`}>
                <Icon size={26} className="stroke-[2.5px]" />
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-tight">{action.label}</span>
            </button>
          );
        })}
      </div>

      {/* Promotions Section */}
      <div className="px-6 mt-10 grid grid-cols-2 gap-4">
        <div onClick={() => setView(View.TASKS)} className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-[40px] h-36 flex flex-col justify-end text-white shadow-lg active:scale-95 transition-all relative overflow-hidden">
          <Star className="absolute top-4 right-4 text-white/20" size={40} />
          <h3 className="font-black text-xl italic leading-none">المهام اليومية</h3>
          <p className="text-[10px] font-bold text-blue-100 mt-2 opacity-90 uppercase tracking-widest">اربح الآن</p>
        </div>
        <div onClick={() => setView(View.WHEEL)} className={`p-6 rounded-[40px] h-36 flex flex-col justify-end text-white shadow-lg active:scale-95 transition-all relative overflow-hidden bg-gradient-to-br ${userTier.color}`}>
          <Gift className="absolute top-4 right-4 text-white/20" size={40} />
          <h3 className="font-black text-xl italic leading-none">عجلة الحظ</h3>
          <p className="text-[10px] font-bold text-white/70 mt-2 opacity-90 uppercase tracking-widest">جوائز حصرية</p>
        </div>
      </div>

      {/* Notice Modal */}
      {showNotice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[45px] w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in duration-300 border border-gray-100">
            <div className={`bg-gradient-to-br ${userTier.color} p-8 flex flex-col items-center relative text-white`}>
               <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md mb-4 transform -rotate-12 border border-white/20">
                  <MessageSquare size={36} fill="currentColor" />
               </div>
               <h3 className="text-4xl font-black tracking-tighter italic">WELCOME</h3>
               <p className="text-xs font-black uppercase tracking-[0.3em] opacity-80 mt-2">{userTier.name}</p>
            </div>
            
            <div className="p-8 text-right space-y-6">
               <p className="text-gray-500 text-xs font-bold leading-relaxed">
                  أهلاً بك في RCB Invest. لقد تم تصنيف حسابك كـ <span className="text-indigo-600 font-black">{userTier.name}</span> بناءً على نشاطك الاستثماري.
               </p>
               
               <div className="bg-gray-50 p-4 rounded-2xl space-y-3">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">مزايا رتبتك الحالية:</p>
                  {userTier.perks.map((perk, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] font-bold text-gray-700">
                      <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                      <p>{perk}</p>
                    </div>
                  ))}
               </div>

               <button 
                onClick={handleCloseNotice}
                className={`w-full py-5 bg-gradient-to-r ${userTier.color} text-white rounded-[25px] font-black text-lg shadow-xl active:scale-95 transition-all`}
              >
                فلنبدأ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
