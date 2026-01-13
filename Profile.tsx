
import React from 'react';
import { User, View } from '../types';
import { 
  ChevronRight, 
  Settings, 
  FileText, 
  Lock, 
  LogOut, 
  ChevronLeft, 
  CreditCard, 
  History, 
  Smartphone, 
  Crown, 
  ShieldCheck,
  ShieldAlert,
  Fingerprint,
  Gem,
  Medal,
  Zap,
  Star
} from 'lucide-react';
import Logo from '../components/Logo';
import { MEMBERSHIP_TIERS } from '../constants';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  setView: (view: View) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout, setView }) => {
  const userTier = [...MEMBERSHIP_TIERS].reverse().find(t => user.balance >= t.minBalance) || MEMBERSHIP_TIERS[0];

  const renderTierIcon = (size = 24) => {
    switch (userTier.icon) {
      case 'Crown': return <Crown size={size} />;
      case 'Gem': return <Gem size={size} />;
      case 'Medal': return <Medal size={size} />;
      case 'Zap': return <Zap size={size} />;
      default: return <Star size={size} />;
    }
  };

  const menuItems = [
    { label: 'سجل العمليات', icon: History, action: () => setView(View.HISTORY), color: 'text-blue-600 bg-blue-50' },
    { label: 'إدارة الحساب البنكي', icon: CreditCard, action: () => setView(View.BANK_ACCOUNT), color: 'text-emerald-600 bg-emerald-50' },
    { label: 'تحميل التطبيق APK / iOS', icon: Smartphone, action: () => setView(View.INSTALL_APP), color: 'text-orange-600 bg-orange-50' },
    { label: 'سياسة الخصوصية', icon: Lock, action: () => setView(View.PRIVACY), color: 'text-violet-600 bg-violet-50' },
    { label: 'شروط الاستخدام', icon: FileText, action: () => setView(View.TERMS), color: 'text-rose-600 bg-rose-50' },
    { label: 'الإعدادات المتقدمة', icon: Settings, action: () => setView(View.SETTINGS), color: 'text-gray-600 bg-gray-50' },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen pb-24 font-['Cairo']">
      {/* Dynamic Membership Header */}
      <div className={`bg-gradient-to-br ${userTier.color} p-10 rounded-b-[60px] text-white flex flex-col items-center shadow-2xl relative overflow-hidden transition-all duration-700`}>
        <div className="absolute right-[-10%] top-[-10%] opacity-10 rotate-12 scale-150">
          <Logo size="large" light />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-[35px] border-4 border-white/30 flex items-center justify-center text-4xl font-black mb-4 shadow-2xl">
            {renderTierIcon(48)}
          </div>
          <h2 className="text-2xl font-black tracking-tight">{user.phoneNumber}</h2>
          <div className="mt-3 bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-[12px] font-black tracking-widest uppercase flex items-center gap-2 border border-white/10 shadow-sm animate-pulse">
            {userTier.name}
          </div>
        </div>
      </div>

      <div className="p-6 -mt-10 space-y-5 relative z-20">
        {/* Tier Benefits Card */}
        <div className="bg-white rounded-[40px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-gray-50 text-right">
           <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">امتيازاتك الحالية</span>
              <ShieldCheck size={18} className="text-emerald-500" />
           </div>
           <div className="grid grid-cols-2 gap-3">
              {userTier.perks.map((perk, i) => (
                <div key={i} className="bg-gray-50 p-3 rounded-2xl flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                   <span className="text-[10px] font-bold text-gray-600">{perk}</span>
                </div>
              ))}
           </div>
        </div>

        {/* Wallet Snapshot & Security */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white rounded-[35px] p-6 shadow-sm border border-gray-50 text-center">
              <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">الرصيد</p>
              <p className="text-xl font-black text-indigo-600">{user.balance.toFixed(0)} EGP</p>
           </div>
           <div className={`rounded-[35px] p-6 shadow-sm border text-center bg-gradient-to-br ${userTier.color} text-white border-none`}>
              <p className="text-[9px] font-black uppercase tracking-widest mb-1 opacity-70">المستوى</p>
              <p className="text-xl font-black italic">{userTier.name.split(' ')[0]}</p>
           </div>
        </div>

        {/* Menu Grid */}
        <div className="bg-white rounded-[45px] overflow-hidden border border-gray-50 shadow-sm">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <button key={i} onClick={item.action} className="w-full p-6 flex items-center justify-between border-b border-gray-50 last:border-0 active:bg-gray-50 transition-all group text-right">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 ${item.color} rounded-[22px] flex items-center justify-center transition-transform group-hover:scale-110 duration-300 shadow-sm`}>
                    <Icon size={24} className="stroke-[2.5px]" />
                  </div>
                  <span className="font-black text-gray-700 text-lg tracking-tight">{item.label}</span>
                </div>
                <ChevronLeft size={20} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
              </button>
            );
          })}
        </div>

        {/* Logout */}
        <button onClick={onLogout} className="w-full py-6 bg-rose-50 text-rose-600 rounded-[30px] flex items-center justify-center gap-3 font-black text-lg shadow-sm active:scale-95 transition-all mt-6 border border-rose-100 group">
          <LogOut size={24} className="group-hover:-translate-x-1 transition-transform" />
          خروج آمن
        </button>
      </div>
    </div>
  );
};

export default Profile;
