
import React from 'react';
import { User, View, Transaction } from '../types';
import { 
  ChevronRight, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  Target,
  Zap
} from 'lucide-react';

interface WalletDetailProps {
  user: User;
  transactions: Transaction[];
  setView: (view: View) => void;
}

const WalletDetail: React.FC<WalletDetailProps> = ({ user, transactions, setView }) => {
  // بيانات تجريبية للرسم البياني (تحاكي نمو الأرباح)
  const chartData = [20, 45, 30, 70, 55, 90, 100];
  const maxVal = Math.max(...chartData);
  const points = chartData.map((val, i) => `${(i * 100) / 6},${100 - (val * 80) / maxVal}`).join(' ');

  const recentEarnings = transactions
    .filter(t => t.type === 'earnings' || t.type === 'referral')
    .slice(0, 4);

  return (
    <div className="flex flex-col bg-[#0f172a] min-h-screen pb-24 font-['Cairo'] text-white">
      {/* Header */}
      <div className="px-6 py-8 flex items-center justify-between">
        <button onClick={() => setView(View.DASHBOARD)} className="bg-slate-800/50 p-3 rounded-2xl border border-slate-700">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-xl font-black tracking-tighter italic uppercase">Wallet <span className="text-blue-500">Analytics</span></h1>
        <div className="w-10"></div>
      </div>

      <div className="px-6 space-y-8">
        {/* Total Balance Card */}
        <div className="relative">
          <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em] mb-2">إجمالي الأصول المتاحة</p>
          <div className="flex items-baseline gap-3">
             <h2 className="text-5xl font-black italic tracking-tighter">{user.balance.toFixed(2)}</h2>
             <span className="text-blue-500 font-bold text-lg">EGP</span>
          </div>
          <div className="flex items-center gap-2 mt-4 text-emerald-400">
            <div className="bg-emerald-500/20 p-1 rounded-full"><TrendingUp size={14} /></div>
            <span className="text-xs font-black">+12.5% منذ الأسبوع الماضي</span>
          </div>
        </div>

        {/* Real-time Growth Chart (SVG) */}
        <div className="bg-slate-800/30 rounded-[40px] p-8 border border-slate-700/50 relative overflow-hidden group">
           <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="font-black text-sm">مؤشر النمو</h3>
                <p className="text-[10px] text-slate-500">آخر 7 أيام من النشاط</p>
              </div>
              <div className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-xl text-[10px] font-black border border-blue-500/20">
                LIVE
              </div>
           </div>

           <div className="h-40 w-full relative">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Area */}
                <polyline
                  points={`0,100 ${points} 100,100`}
                  fill="url(#chartGrad)"
                  className="transition-all duration-1000"
                />
                {/* Line */}
                <polyline
                  points={points}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] transition-all duration-1000"
                />
                {/* Points */}
                {chartData.map((val, i) => (
                  <circle
                    key={i}
                    cx={`${(i * 100) / 6}%`}
                    cy={`${100 - (val * 80) / maxVal}%`}
                    r="4"
                    fill="#3b82f6"
                    className="group-hover:r-6 transition-all"
                  />
                ))}
              </svg>
           </div>
           
           <div className="flex justify-between mt-4 px-1">
              {['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map((day, i) => (
                <span key={i} className="text-[8px] font-black text-slate-600">{day}</span>
              ))}
           </div>
        </div>

        {/* Financial Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-slate-800/30 p-6 rounded-[35px] border border-slate-700/50">
              <div className="bg-amber-500/10 p-2.5 rounded-2xl w-fit text-amber-500 mb-4">
                <Target size={20} />
              </div>
              <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">الربح اليومي المقدر</p>
              <p className="text-xl font-black tracking-tighter">~ {(user.balance * 0.05).toFixed(0)} EGP</p>
           </div>
           <div className="bg-slate-800/30 p-6 rounded-[35px] border border-slate-700/50">
              <div className="bg-emerald-500/10 p-2.5 rounded-2xl w-fit text-emerald-500 mb-4">
                <ShieldCheck size={20} />
              </div>
              <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">نسبة الأمان</p>
              <p className="text-xl font-black tracking-tighter">99.9%</p>
           </div>
        </div>

        {/* Detailed Records */}
        <div className="space-y-4 pb-10">
           <div className="flex justify-between items-center px-2">
              <h3 className="font-black text-sm uppercase tracking-tighter">تدفق الأرباح الأخير</h3>
              <Zap size={16} className="text-blue-500 animate-pulse" />
           </div>

           <div className="space-y-3">
              {recentEarnings.length === 0 ? (
                <div className="text-center py-10 bg-slate-800/20 rounded-[35px] border border-dashed border-slate-700">
                  <p className="text-xs text-slate-500 font-bold">لا يوجد أرباح مسجلة لهذا الأسبوع</p>
                </div>
              ) : (
                recentEarnings.map((tx, i) => (
                  <div key={i} className="bg-slate-800/30 p-5 rounded-[30px] border border-slate-700/50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <div className="bg-blue-500/20 p-3 rounded-2xl text-blue-500">
                         <ArrowUpRight size={18} />
                       </div>
                       <div>
                         <p className="text-xs font-black">{tx.description}</p>
                         <p className="text-[9px] text-slate-500 font-bold">{new Date(tx.date).toLocaleDateString('ar-EG')}</p>
                       </div>
                    </div>
                    <p className="text-emerald-400 font-black text-lg">+{tx.amount}</p>
                  </div>
                ))
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default WalletDetail;
