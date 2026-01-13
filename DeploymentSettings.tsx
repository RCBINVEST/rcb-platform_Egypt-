
import React, { useState } from 'react';
import { View } from '../types';
import { 
  ChevronRight, 
  ExternalLink, 
  Settings, 
  Check, 
  Globe, 
  AlertCircle,
  Code,
  Github,
  CheckCircle2,
  Loader2,
  Rocket
} from 'lucide-react';

interface DeploymentSettingsProps {
  setView: (view: View) => void;
}

const DeploymentSettings: React.FC<DeploymentSettingsProps> = ({ setView }) => {
  const [customDomain, setCustomDomain] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildStep, setBuildStep] = useState('');
  const [isLive, setIsLive] = useState(false);

  const handleSaveDomain = () => {
    if (!customDomain) {
      alert("يرجى إدخال نطاق مخصص أولاً.");
      return;
    }
    
    setIsBuilding(true);
    setIsLive(false);
    setBuildStep('جاري جلب ملفات المصدر...');
    
    setTimeout(() => setBuildStep('جاري بناء بيئة العمل (Jekyll)...'), 1500);
    setTimeout(() => setBuildStep('جاري التحقق من سجلات DNS...'), 3000);
    setTimeout(() => setBuildStep('جاري تشفير الاتصال (SSL)...'), 4500);
    
    setTimeout(() => {
      setIsBuilding(false);
      setIsLive(true);
      setBuildStep('');
    }, 6000);
  };

  return (
    <div className="flex flex-col bg-white min-h-screen pb-20 font-['Cairo'] text-right">
      {/* Header */}
      <div className="px-6 py-6 border-b border-gray-100 sticky top-0 bg-white z-10 flex items-center justify-between">
        <button onClick={() => setView(View.SETTINGS)} className="text-gray-400 p-2">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">صفحات جيت هاب</h1>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-8">
        {/* Success Alert if Live */}
        {isLive && (
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center gap-4 animate-in slide-in-from-top-4">
            <div className="bg-emerald-500 p-2 rounded-xl text-white">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-900">موقعك الآن متاح على الويب!</p>
              <a href={`https://${customDomain}`} target="_blank" className="text-xs text-emerald-600 underline font-mono">https://{customDomain}</a>
            </div>
          </div>
        )}

        {/* Intro */}
        <p className="text-sm text-gray-600 leading-relaxed">
          لاستضافة صفحاتك الشخصية أو صفحات <span className="text-blue-600 underline cursor-pointer">GitHub Pages تم تصميم</span> مؤسستك أو صفحات مشروعك من مستودع GitHub.
        </p>

        {/* Construction and Publication */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">البناء والنشر</h2>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">مصدر</label>
            <div className="relative inline-block w-full">
              <button className="w-full flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-bold text-gray-700">
                <div className="flex items-center gap-2">
                   <Github size={16} />
                   <span>إجراءات GitHub</span>
                </div>
                <ChevronRight size={16} className="rotate-90" />
              </button>
            </div>
          </div>

          {/* Build Simulation UI */}
          {isBuilding && (
            <div className="bg-gray-900 p-6 rounded-2xl border border-slate-700 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400">{buildStep}</span>
                <Loader2 size={16} className="text-emerald-400 animate-spin" />
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 animate-[progress_6s_ease-in-out]"></div>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">LOG: 2026-03-24T12:00:00Z - Building environment...</p>
            </div>
          )}

          <p className="text-xs text-gray-500">
            <span className="text-blue-600 cursor-pointer">أنشئ سير العمل</span> ، أو <span className="text-blue-600 cursor-pointer">تصفح جميع سير العمل</span> استخدم سير عمل مقترح، أو <span className="text-blue-600 cursor-pointer">الخاص بك</span> .
          </p>

          {/* Source Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-xl p-6 space-y-4 bg-white hover:border-blue-300 transition-all cursor-pointer">
              <div className="flex justify-between items-start">
                 <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 shadow-sm">
                   <img src="https://jekyllrb.com/img/logo-2x.png" className="w-6 h-6 grayscale" alt="jekyll" />
                 </div>
                 <div className="text-left">
                   <h4 className="font-bold text-gray-900">صفحات GitHub Jekyll</h4>
                   <p className="text-[10px] text-gray-400">بواسطة GitHub Actions</p>
                 </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                قم بتجميع موقع Jekyll مع تثبيت تبعيات GitHub Pages مسبقاً.
              </p>
              <button className="w-full py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-100">تهيئة</button>
            </div>

            <div className="border border-gray-200 rounded-xl p-6 space-y-4 bg-white hover:border-blue-300 transition-all cursor-pointer">
              <div className="flex justify-between items-start">
                 <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 shadow-sm">
                    <Code className="text-orange-500" size={20} />
                 </div>
                 <div className="text-left">
                   <h4 className="font-bold text-gray-900">ثابت HTML</h4>
                   <p className="text-[10px] text-gray-400">بواسطة GitHub Actions</p>
                 </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                نشر الملفات الثابتة في مستودع بدون عملية بناء.
              </p>
              <button className="w-full py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-100">تهيئة</button>
            </div>
          </div>
        </div>

        {/* Custom Domain Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">نطاق مخصص</h2>
          <p className="text-sm text-gray-600">
            تتيح لك النطاقات المخصصة عرض موقعك من نطاق آخر غير النطاق الافتراضي rcbinvest.github.io. <span className="text-blue-600 cursor-pointer">تعرّف على المزيد حول إعداد النطاقات المخصصة</span>.
          </p>

          <div className="flex gap-2">
            <button 
              onClick={handleSaveDomain}
              disabled={isBuilding}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                customDomain ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-50 border border-gray-200 text-gray-300'
              }`}
            >
              {isBuilding ? 'جاري الحفظ...' : 'يزيل'}
            </button>
            <input 
              type="text" 
              placeholder="example.com"
              className="flex-1 p-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 text-sm font-mono"
              value={customDomain}
              onChange={(e) => setCustomDomain(e.target.value)}
              disabled={isBuilding}
            />
          </div>

          {/* HTTPS Section */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className={`w-6 h-6 border-2 rounded flex items-center justify-center transition-all ${isLive ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200'}`}>
                 {isLive && <Check size={16} className="text-emerald-500" />}
              </div>
              <span className="font-bold text-gray-800">فرض استخدام بروتوكول HTTPS</span>
            </div>
            <p className="text-xs text-gray-500 pr-9">
              — مطلوب لموقعك لأنك تستخدم النطاق الافتراضي (rcbinvest.github.io)
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-10 border-t border-gray-100 flex flex-col items-center space-y-4">
           <div className="flex flex-wrap justify-center gap-4 text-[10px] font-bold text-blue-600">
             <span>اتصال</span>
             <span>المستندات</span>
             <span>مجتمع</span>
           </div>
           <div className="flex items-center gap-2 text-gray-400">
             <span className="text-[10px]">© 2026 GitHub, Inc.</span>
             <Github size={16} />
           </div>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default DeploymentSettings;
