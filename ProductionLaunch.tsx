
import React, { useState } from 'react';
import { View } from '../types';
import { 
  Rocket, 
  ShieldCheck, 
  Globe, 
  Database, 
  ChevronRight, 
  Terminal, 
  CheckCircle2, 
  Loader2, 
  ExternalLink,
  Cpu,
  CloudLightning,
  Monitor,
  Github,
  Copy,
  Code
} from 'lucide-react';

interface ProductionLaunchProps {
  setView: (view: View) => void;
  dbStatus: string;
}

const ProductionLaunch: React.FC<ProductionLaunchProps> = ({ setView, dbStatus }) => {
  const [activeTab, setActiveTab] = useState<'sim' | 'guide'>('sim');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  const deploymentSteps = [
    "Initializing RCB production environment...",
    "Connecting to Supabase Cloud Cluster...",
    "Optimizing assets for mobile performance...",
    "Injecting security headers & SSL encryption...",
    "Generating dynamic SEO sitemap...",
    "Finalizing deployment to Edge network..."
  ];

  const handleLaunch = () => {
    setIsDeploying(true);
    let step = 0;
    
    const interval = setInterval(() => {
      if (step < deploymentSteps.length) {
        setLogs(prev => [...prev, `[LOG] ${deploymentSteps[step]}`]);
        setDeployStep(step + 1);
        step++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsDeploying(false);
          setIsSuccess(true);
        }, 1000);
      }
    }, 1200);
  };

  const gitCommands = [
    { cmd: "git init", desc: "بدء تهيئة المستودع المحلي" },
    { cmd: "git add .", desc: "تجهيز كافة الملفات للنشر" },
    { cmd: "git commit -m 'Initial RCB Release'", desc: "تأكيد التغييرات بوصف الإصدار" },
    { cmd: "git remote add origin [رابط_مستودع_جيت_هاب]", desc: "ربط المشروع بمستودع GitHub" },
    { cmd: "git push -u origin main", desc: "رفع الأكواد وبدء عملية النشر التلقائي" }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('تم نسخ الأمر بنجاح');
  };

  return (
    <div className="flex flex-col bg-slate-950 min-h-screen text-slate-300 font-['Cairo'] text-right">
      {/* Header */}
      <div className="px-6 py-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-950 z-20 shadow-2xl">
        <button onClick={() => setView(View.ADMIN_DASHBOARD)} className="text-slate-500 bg-slate-900 p-2 rounded-xl border border-slate-800">
          <ChevronRight size={22} />
        </button>
        <div className="flex items-center gap-2">
           <Rocket size={20} className="text-indigo-500" />
           <h1 className="text-lg font-black text-white tracking-tighter uppercase italic">Deployment <span className="text-indigo-500">Hub</span></h1>
        </div>
        <div className="w-10"></div>
      </div>

      {/* Tabs */}
      <div className="px-6 mt-6 flex gap-2">
        <button 
          onClick={() => setActiveTab('sim')}
          className={`flex-1 py-3 rounded-2xl font-black text-xs transition-all border ${activeTab === 'sim' ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20' : 'bg-slate-900 text-slate-500 border-slate-800'}`}
        >
          محاكاة الإطلاق
        </button>
        <button 
          onClick={() => setActiveTab('guide')}
          className={`flex-1 py-3 rounded-2xl font-black text-xs transition-all border ${activeTab === 'guide' ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20' : 'bg-slate-900 text-slate-500 border-slate-800'}`}
        >
          دليل النشر الفعلي
        </button>
      </div>

      <div className="p-6 space-y-8 flex-1 overflow-y-auto">
        {activeTab === 'sim' ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            {/* Simulation View */}
            <div className="bg-slate-900/50 rounded-[40px] p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Cpu size={120} />
              </div>
              <h2 className="text-xl font-black text-white mb-6">جاهزية الإنتاج</h2>
              <div className="space-y-4">
                 {[
                   { label: 'قاعدة البيانات', status: dbStatus === 'connected' ? 'متصل' : 'أوفلاين', icon: Database, ok: dbStatus === 'connected' },
                   { label: 'شهادة الأمان SSL', status: 'نشط', icon: ShieldCheck, ok: true },
                   { label: 'Vercel Edge Network', status: 'جاهز', icon: Globe, ok: true }
                 ].map((item, i) => (
                   <div key={i} className="flex justify-between items-center bg-slate-900 p-4 rounded-2xl border border-slate-800">
                      <div className={`px-3 py-1 rounded-full text-[10px] font-black ${item.ok ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                         {item.status}
                      </div>
                      <div className="flex items-center gap-3">
                         <span className="text-xs font-bold">{item.label}</span>
                         <item.icon size={16} className="text-slate-500" />
                      </div>
                   </div>
                 ))}
              </div>
            </div>

            {!isDeploying && !isSuccess && (
              <div className="text-center space-y-6">
                <p className="text-sm text-slate-500 font-bold px-6 leading-relaxed">
                  انقر لبدء محاكاة عملية تجميع الكود ورفعه للسيرفرات العالمية.
                </p>
                <button 
                  onClick={handleLaunch}
                  className="w-full py-8 bg-indigo-600 text-white rounded-[35px] font-black text-2xl shadow-[0_20px_60px_rgba(79,70,229,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 group"
                >
                  <CloudLightning size={32} className="group-hover:animate-bounce" />
                  إطلاق المحاكاة
                </button>
              </div>
            )}

            {isDeploying && (
              <div className="bg-black rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
                <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800">
                   <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                   </div>
                   <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Build Console</span>
                </div>
                <div className="p-6 h-64 overflow-y-auto font-mono text-xs text-emerald-400 space-y-2">
                   {logs.map((log, i) => (
                     <div key={i} className="animate-in fade-in slide-in-from-right-2">
                        <span className="text-slate-600 mr-2">{'>'}</span> {log}
                     </div>
                   ))}
                   <div className="flex items-center gap-2 mt-4">
                      <Loader2 className="animate-spin" size={14} />
                      <span className="text-white animate-pulse">Running build scripts...</span>
                   </div>
                </div>
                <div className="bg-slate-900 p-2 px-6">
                   <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 transition-all duration-1000" 
                        style={{ width: `${(deployStep / deploymentSteps.length) * 100}%` }}
                      ></div>
                   </div>
                </div>
              </div>
            )}

            {isSuccess && (
              <div className="text-center py-10 space-y-6 animate-in zoom-in">
                 <div className="w-24 h-24 bg-emerald-500 text-white rounded-[40px] flex items-center justify-center mx-auto shadow-2xl transform rotate-12">
                    <CheckCircle2 size={56} />
                 </div>
                 <h3 className="text-3xl font-black text-white italic tracking-tighter">SUCCESSFUL BUILD</h3>
                 <p className="text-slate-500 text-sm font-bold leading-relaxed px-10">
                    تمت محاكاة الإطلاق بنجاح! انتقل لتبويب الدليل لمعرفة كيفية النشر الفعلي.
                 </p>
                 <button 
                  onClick={() => setActiveTab('guide')}
                  className="w-full py-4 bg-white text-slate-950 rounded-2xl font-black text-sm"
                >
                  عرض دليل النشر الفعلي
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            {/* Actual Guide View */}
            <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-[35px] flex items-center gap-4">
               <div className="bg-indigo-600 p-3 rounded-2xl text-white">
                 <Github size={24} />
               </div>
               <div>
                 <h3 className="font-black text-white text-sm">نشر GitHub Pages</h3>
                 <p className="text-[10px] text-indigo-300 font-bold">اتبع هذه الخطوات لرفع موقعك أونلاين</p>
               </div>
            </div>

            <div className="space-y-4">
              {gitCommands.map((item, i) => (
                <div key={i} className="bg-slate-900 p-5 rounded-[25px] border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-[10px] font-black uppercase">{item.desc}</span>
                    <span className="bg-slate-800 text-slate-400 text-[8px] px-2 py-0.5 rounded-md font-mono">Step {i+1}</span>
                  </div>
                  <div className="bg-black p-4 rounded-xl flex items-center justify-between gap-3 border border-slate-800 group">
                    <Code size={14} className="text-indigo-500" />
                    <code className="text-[11px] font-mono text-emerald-400 flex-1 text-left truncate">{item.cmd}</code>
                    <button onClick={() => copyToClipboard(item.cmd)} className="text-slate-500 hover:text-white transition-colors">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-[30px] space-y-3">
              <div className="flex items-center gap-2 text-amber-500">
                <Monitor size={16} />
                <h4 className="text-xs font-black">إعدادات GitHub الأخيرة:</h4>
              </div>
              <ol className="text-[10px] text-amber-200/70 font-bold space-y-2 pr-4 list-decimal">
                <li>اذهب إلى مستودعك على GitHub</li>
                <li>ادخل إلى <span className="text-white">Settings</span> ثم <span className="text-white">Pages</span></li>
                <li>في قسم <span className="text-white">Build and deployment</span> اختر المصدر: <span className="text-indigo-400 font-black">GitHub Actions</span></li>
                <li>سيتم النشر تلقائياً بمجرد عمل Push للكود</li>
              </ol>
            </div>

            <div className="pt-6">
              <button 
                onClick={() => setView(View.ADMIN_DASHBOARD)}
                className="w-full py-5 bg-slate-800 text-white rounded-[25px] font-black text-sm border border-slate-700 active:scale-95 transition-all"
              >
                العودة للوحة الإدارة
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-slate-800 bg-slate-950 flex justify-center items-center gap-4 text-slate-600">
         <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
            <ShieldCheck size={14} /> Global Secure Network
         </div>
      </div>
    </div>
  );
};

export default ProductionLaunch;
