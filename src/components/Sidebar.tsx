import React from 'react';
import { TabType } from '../types';
import { 
  Trophy, 
  Home, 
  User, 
  BarChart3, 
  Users, 
  Bell, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  unreadNotificationsCount: number;
}

export default function Sidebar({ activeTab, setActiveTab, unreadNotificationsCount }: SidebarProps) {
  const menuItems = [
    { id: 'home' as TabType, label: 'خانه', icon: Home },
    { id: 'profile' as TabType, label: 'پروفایل', icon: User },
    { id: 'rankings' as TabType, label: 'رتبه‌بندی', icon: BarChart3 },
    { id: 'leagues' as TabType, label: 'لیگ‌ها', icon: Users },
    { id: 'notifications' as TabType, label: 'اعلان‌ها', icon: Bell, badge: unreadNotificationsCount },
  ];

  return (
    <aside className="fixed right-0 top-0 h-screen w-64 flex flex-col z-40 border-l border-outline-var bg-surface-low shadow-lg transition-all duration-300">
      {/* Brand Header */}
      <div className="p-6 flex items-center gap-4 border-b border-outline-var/30">
        <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-on-brand-primary shadow-md hover:rotate-12 transition-transform duration-300">
          <Trophy className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg text-brand-primary leading-tight tracking-tight">لیگ قهرمانان</h1>
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-black">League of Champions</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group relative ${
                    isActive
                      ? 'text-brand-primary font-bold bg-brand-primary/10 border-r-4 border-brand-primary shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-high hover:text-on-surface'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? 'text-brand-primary' : 'text-on-surface-variant'
                    }`} />
                    <span className="font-sans text-sm">{item.label}</span>
                  </div>
                  {item.badge && item.badge > 0 ? (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ring-2 ring-surface-lowest">
                      {item.badge}
                    </span>
                  ) : null}
                  {isActive && (
                    <span className="absolute left-0 w-1.5 h-6 bg-brand-primary rounded-r" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-outline-var/30">
        <button 
          onClick={() => alert('خروج موفقیت‌آمیز بود.')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors duration-300 group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-sans text-sm font-medium">خروج از سیستم</span>
        </button>
      </div>
    </aside>
  );
}
