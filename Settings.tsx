
import React from 'react';
import { View } from '../types';
import { 
  ChevronRight, 
  Settings as SettingsIcon, 
  Users, 
  ShieldCheck, 
  GitBranch, 
  Tag, 
  CheckSquare, 
  PlayCircle, 
  Layout, 
  Link as LinkIcon, 
  Plane, 
  Database, 
  Monitor, 
  FileText,
  Lock,
  Key,
  ShieldAlert,
  ChevronDown
} from 'lucide-react';

interface SettingsProps {
  setView: (view: View) => void;
}

const Settings: React.FC<SettingsProps> = ({ setView }) => {
  const sections = [
    {
      title: 'وصول',
      items: [
        { label: 'المتعاونون', icon: Users },
        { label: 'خيارات الإشراف', icon: ShieldCheck, hasArrow: true },
      ]
    },
    {
      title: 'البرمجة والأتمتة',
      items: [
        { label: 'الفروع', icon: GitBranch },
        { label: 'الوسوم', icon: Tag },
        { label: 'قواعد', icon: CheckSquare, hasArrow: true },
        { label: 'الإجراءات', icon: PlayCircle, hasArrow: true },
        { label: 'نماذج', icon: Layout, badge: 'معاينة' },
        { label: 'روابط الويب', icon: LinkIcon },
        { label: 'مساعد الطيار', icon: Plane, hasArrow: true },
        { label: 'البيئات', icon: Database },
        { label: 'مساحات البرمجة', icon: Monitor },
        { label: 'الصفحات', icon: FileText, action: () => setView(View.DEPLOYMENT_PAGES) },
      ]
    },
    {
      title: 'حماية',
      items: [
        { label: 'أمان متقدم', icon: ShieldAlert },
        { label: 'نشر المفاتيح', icon: Key },
        { label: 'الأسرار والمتغيرات', icon: Lock, hasArrow: true },
      ]
    }
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen pb-20 font-['Cairo'] text-right">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100 sticky top-0 bg-white z-10">
        <button onClick={() => setView(View.PROFILE)} className="text-gray-400 p-2">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">الإعدادات</h1>
        <div className="w-10"></div>
      </div>

      {/* Active Tab Highlight (Simulating the blue bar from the screenshot) */}
      <div className="px-4 py-3">
        <div className="bg-gray-50 rounded-lg p-3 border-r-4 border-blue-600 flex items-center gap-3">
          <SettingsIcon size={18} className="text-gray-500" />
          <span className="text-sm font-bold text-gray-700">عام</span>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="px-4 space-y-6 mt-2">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-1">
            <h3 className="text-[11px] font-bold text-gray-400 px-3 py-2 uppercase tracking-wider">
              {section.title}
            </h3>
            <div className="space-y-0.5">
              {section.items.map((item, iIdx) => (
                <button
                  key={iIdx}
                  onClick={item.action || (() => {})}
                  className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className="text-gray-500 group-hover:text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span className="bg-emerald-50 text-emerald-600 text-[10px] px-2 py-0.5 rounded-full border border-emerald-100 font-bold">
                        {item.badge}
                      </span>
                    )}
                    {item.hasArrow && <ChevronDown size={14} className="text-gray-300" />}
                  </div>
                </button>
              ))}
            </div>
            {sIdx !== sections.length - 1 && <div className="h-px bg-gray-100 mx-3 mt-4"></div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
